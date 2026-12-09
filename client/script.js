const API_BASE_URL = "http://127.0.0.1:8000";

let accessToken = null;


// DOM ELEMENTS
const authCard = document.getElementById("auth-card");
const dashboard = document.getElementById("dashboard");

const signupTab = document.getElementById("signup-tab");
const loginTab = document.getElementById("login-tab");

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

const authDescription = document.getElementById("auth-description");
const authFooterText = document.getElementById("auth-footer-text");
const footerToggle = document.getElementById("footer-toggle");

const message = document.getElementById("message");
const logoutButton = document.getElementById("logout-button");


// MESSAGES
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}

async function getErrorMessage(response) {
    const data = await response.json().catch(() => ({}));

    if (Array.isArray(data.detail)) {
        return data.detail.map(error => error.msg).join(", ");
    }

    return data.detail || "Something went wrong. Please try again.";
}


// SWITCH FORMS
function showSignup() {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    authDescription.textContent = "Create an account to get started.";
    authFooterText.firstChild.textContent = "Already have an account? ";
    footerToggle.textContent = "Login";

    clearMessage();
}

function showLogin() {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    authDescription.textContent = "Welcome back! Please login to continue.";
    authFooterText.firstChild.textContent = "Don't have an account? ";
    footerToggle.textContent = "Sign Up";

    clearMessage();
}

signupTab.addEventListener("click", showSignup);
loginTab.addEventListener("click", showLogin);

footerToggle.addEventListener("click", () => {
    if (loginForm.classList.contains("hidden")) {
        showLogin();
    } else {
        showSignup();
    }
});


// SHOW DASHBOARD
function showDashboard(user) {
    authCard.classList.add("hidden");
    dashboard.classList.remove("hidden");

    document.getElementById("dashboard-name").textContent = user.full_name;
    document.getElementById("dashboard-email").textContent = user.email;
    document.getElementById("dashboard-id").textContent = user.id;
    document.getElementById("dashboard-status").textContent =
        user.is_active ? "Active" : "Inactive";
}


// SIGNUP
signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (!fullName || !email || !password || !confirmPassword) {
        showMessage("Please complete all fields.", "error");
        return;
    }

    if (password.length < 8) {
        showMessage("Password must contain at least 8 characters.", "error");
        return;
    }

    if (new TextEncoder().encode(password).length > 72) {
        showMessage("Password cannot exceed 72 bytes.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "error");
        return;
    }

    try {
        showMessage("Creating your account...", "success");

        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                full_name: fullName,
                email: email,
                password: password
            })
        });

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const data = await response.json();

        signupForm.reset();
        showLogin();

        document.getElementById("login-email").value = data.email;

        showMessage(
            "Account created successfully! You can now log in.",
            "success"
        );

    } catch (error) {
        showMessage(error.message, "error");
    }
});


// LOGIN
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
        showMessage("Please enter your email and password.", "error");
        return;
    }

    try {
        showMessage("Logging you in...", "success");

        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const data = await response.json();
        accessToken = data.access_token;

        // Fetch the authenticated user's profile
        const profileResponse = await fetch(`${API_BASE_URL}/auth/me`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${accessToken}`
            }
        });

        if (!profileResponse.ok) {
            throw new Error(await getErrorMessage(profileResponse));
        }

        const user = await profileResponse.json();

        loginForm.reset();
        showDashboard(user);

        console.log("Authenticated user:", user);

    } catch (error) {
        accessToken = null;
        showMessage(error.message, "error");
    }
});


// LOGOUT
logoutButton.addEventListener("click", () => {
    accessToken = null;

    dashboard.classList.add("hidden");
    authCard.classList.remove("hidden");

    loginForm.reset();
    showLogin();

    showMessage("You have logged out successfully.", "success");
});
