# Personal Authentication System

A full-stack personal authentication system featuring an integrated signup and login interface built with **HTML, CSS, JavaScript, FastAPI, and MySQL**. It implements secure password hashing with bcrypt and JWT-based authentication to manage user access and protected profile information.

## Features

- **User Registration:** Create an account with full name, email address, and password.
- **User Login:** Authenticate users using their registered email and password.
- **Password Hashing:** Secure password storage using bcrypt.
- **JWT Authentication:** Generate JSON Web Tokens upon successful login.
- **Protected Routes:** Restrict access to authenticated user information.
- **User Dashboard:** Display authenticated user details, including name, email, account ID, and account status.
- **Logout:** Clear the active authentication token and return to the login interface.
- **Input Validation:** Validate user inputs and handle authentication errors.
- **Database Integration:** Store user information in MySQL using SQLAlchemy.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI
- SQLAlchemy
- bcrypt
- python-jose

### Database
- MySQL

### Tools
- Git and GitHub
- Visual Studio Code
- Swagger UI

## Project Structure

```text
personal-auth-system/
│
├── client/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   ├── routers/
│   │   ├── __init__.py
│   │   └── auth.py
│   │
│   ├── .env
│   ├── auth.py
│   ├── create_tables.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
└── .gitignore
```

## Screenshots

### 1. Signup Interface

Displays the user registration form with fields for full name, email address, password, and password confirmation.

![Signup Interface](screenshots/01-signup-page.png)

### 2. Login Interface

Displays the login form where registered users enter their email address and password.

![Login Interface](screenshots/02-login-page.png)

### 3. Successful Login

Displays the success message after valid login credentials have been verified.

![Successful Login](screenshots/04-login-success.png)


## Installation and Setup

### Prerequisites

Ensure you have the following installed:

- Python 3.10+
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/biyiemmy/personal-auth-system.git

cd personal-auth-system
```

### 2. Create a MySQL Database

Open MySQL and execute:

```sql
CREATE DATABASE personal_auth_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

### 3. Set Up the Backend Environment

Navigate into the server directory:

```bash
cd server
```

Create and activate a virtual environment:

```bash
python3 -m venv .venv

source .venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/personal_auth_db
SECRET_KEY=YOUR_SECRET_KEY
```

Replace `YOUR_PASSWORD` with your MySQL password and generate a strong, random secret key for JWT signing.

Never commit your `.env` file or expose your secret key.

### 5. Create Database Tables

Run:

```bash
python create_tables.py
```

### 6. Start the FastAPI Server

```bash
uvicorn main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

### 7. Launch the Frontend

Open the project in Visual Studio Code.

Use the Live Server extension to launch:

```text
client/index.html
```

The frontend communicates with the FastAPI backend running on port `8000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate an existing user |
| GET | `/auth/me` | Retrieve the authenticated user's profile |
| GET | `/` | API welcome message |

### Authentication Flow

1. A user submits registration details through the frontend.
2. The backend validates the submitted information.
3. The password is hashed using bcrypt.
4. The user account is stored in MySQL.
5. During login, the backend verifies the submitted credentials.
6. A JWT access token is generated after successful authentication.
7. The frontend sends the token as a Bearer token when accessing protected endpoints.
8. The backend validates the token and returns the authenticated user's information.

## Security Considerations

- Passwords are stored as bcrypt hashes rather than plain text.
- JWTs are signed using a server-side secret key.
- Protected endpoints require valid Bearer tokens.
- Duplicate email registrations are rejected.
- Password length is validated before hashing.
- Environment variables are excluded from version control.

**Note:** The current implementation keeps the JWT in frontend memory. Production deployment would benefit from additional session-management protections, HTTPS, and secure token storage.

## Future Improvements

- Password reset functionality.
- Email verification.
- User profile management.
- Refresh token implementation.
- Role-based access control.
- Secure production session management.
- Account deactivation and deletion.

## Author

**Emmanuel Adebiyi**

- GitHub: [@biyiemmy](https://github.com/biyiemmy)

## License

This project is available under the MIT License.