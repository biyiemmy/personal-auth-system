const signupTab = document.getElementById("signup-tab");
const loginTab = document.getElementById("login-tab");

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

const authDescription = document.getElementById("auth-description");
const authFooterText = document.getElementById("auth-footer-text");
const footerToggle = document.getElementById("footer-toggle");

const message = document.getElementById("message");

// Switch Authentication Forms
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

// Tab Event Listeners
signupTab.addEventListener("click", showSignup);
loginTab.addEventListener("click", showLogin);

// Footer Navigation
footerToggle.addEventListener("click", () => {
    if (loginForm.classList.contains("hidden")) {
        showLogin();
    } else {
        showSignup();
    }
});

// Display Messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}

// Signup Form Validation
signupForm.addEventListener("submit", (event) => {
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

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "error");
        return;
    }

    showMessage("Signup form validated successfully!", "success");
    signupForm.reset();
});

// Login Form Validation
loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
        showMessage("Please enter your email and password.", "error");
        return;
    }

    showMessage("Login form validated successfully!", "success");
    loginForm.reset();
});
