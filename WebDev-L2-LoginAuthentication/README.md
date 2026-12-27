
# Login Authentication System – Authify

## Project Overview

Authify is a front-end Login Authentication System developed as part of the Oasis Infobyte Web Development & Designing Internship (Level 2).

The application allows users to register an account, log in using their credentials, view a personalised dashboard and log out.

It demonstrates basic authentication workflows, form validation and browser-based data storage.

## Features

- User registration with name, email and password.
- Login using registered email and password.
- Password confirmation during registration.
- Password visibility toggle using eye and eye-off icons.
- Form validation for required fields.
- Duplicate email detection.
- Personalised dashboard after successful login.
- Logout functionality.
- Session restoration using Session Storage.
- User data persistence using Local Storage.
- Responsive user interface.

## Technologies Used

- HTML5 – Structure of the authentication interface.
- CSS3 – Styling, layout and responsive design.
- JavaScript – Form handling, validation and authentication logic.
- Local Storage – Stores demonstration user account data.
- Session Storage – Maintains the current login session.

## Project Structure

```text
WebDev-L2-LoginAuthentication/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## How to Run

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Select Create Account to register a new user.
5. Enter your registration details.
6. Return to the Login page and sign in using the registered credentials.
7. Explore the dashboard and test the logout functionality.

## Learning Outcomes

- Understanding HTML forms and input fields.
- Implementing JavaScript form validation.
- Working with DOM manipulation.
- Handling user events.
- Using Local Storage and Session Storage.
- Implementing basic registration and login workflows.
- Creating responsive authentication interfaces.

## Security Note

This project is a front-end demonstration of an authentication workflow. User passwords are stored in browser Local Storage without hashing. It is not suitable for production use or real user accounts.

A production authentication system should use a secure backend, password hashing and appropriate session management.

## Internship Details

**Organisation:** Oasis Infobyte

**Domain:** Web Development & Design

**Level:** Level 2 – Intermediate

**Project:** Login Authentication System
