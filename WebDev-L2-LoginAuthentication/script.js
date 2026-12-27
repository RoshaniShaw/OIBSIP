
// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const dashboard = document.getElementById("dashboard");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

const loginFormElement = document.getElementById("loginFormElement");
const registerFormElement = document.getElementById("registerFormElement");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

const logoutBtn = document.getElementById("logoutBtn");


// ==========================================
// 2. GET SAVED DATA
// ==========================================

let users = JSON.parse(localStorage.getItem("authifyUsers")) || [];

let currentUser = JSON.parse(
    sessionStorage.getItem("authifyCurrentUser")
);


// ==========================================
// 3. SAVE REGISTERED USERS
// ==========================================

function saveUsers() {

    localStorage.setItem(
        "authifyUsers",
        JSON.stringify(users)
    );

}


// ==========================================
// 4. SHOW MESSAGE
// ==========================================

function showMessage(element, message, type) {

    element.textContent = message;
    element.className = "message " + type;

}


// ==========================================
// 5. SWITCH BETWEEN LOGIN AND REGISTER
// ==========================================

showRegister.addEventListener("click", function() {

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    dashboard.classList.add("hidden");

    loginFormElement.reset();
    loginMessage.textContent = "";

});


showLogin.addEventListener("click", function() {

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    dashboard.classList.add("hidden");

    registerFormElement.reset();
    registerMessage.textContent = "";

});


// ==========================================
// 6. REGISTER NEW USER
// ==========================================

registerFormElement.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    if (!name || !email || !password || !confirmPassword) {

        showMessage(
            registerMessage,
            "Please fill in all the fields.",
            "error"
        );

        return;

    }


    if (password.length < 8) {

        showMessage(
            registerMessage,
            "Password must contain at least 8 characters.",
            "error"
        );

        return;

    }


    if (password !== confirmPassword) {

        showMessage(
            registerMessage,
            "Passwords do not match.",
            "error"
        );

        return;

    }


    const existingUser = users.find(user => user.email === email);

    if (existingUser) {

        showMessage(
            registerMessage,
            "An account with this email already exists.",
            "error"
        );

        return;

    }


    const newUser = {

        id: Date.now(),
        name: name,
        email: email,
        password: password

    };


    users.push(newUser);

    saveUsers();

    showMessage(
        registerMessage,
        "Account created successfully! You can now log in.",
        "success"
    );

    registerFormElement.reset();

});


// ==========================================
// 7. LOGIN USER
// ==========================================

loginFormElement.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;


    const user = users.find(function(account) {

        return account.email === email &&
               account.password === password;

    });


    if (!user) {

        showMessage(
            loginMessage,
            "Invalid email or password. Please try again.",
            "error"
        );

        return;

    }


    currentUser = {

        name: user.name,
        email: user.email

    };


    sessionStorage.setItem(
        "authifyCurrentUser",
        JSON.stringify(currentUser)
    );


    showDashboard();

});


// ==========================================
// 8. SHOW USER DASHBOARD
// ==========================================

function showDashboard() {

    loginForm.classList.add("hidden");
    registerForm.classList.add("hidden");

    dashboard.classList.remove("hidden");

    document.getElementById("userName").textContent =
        currentUser.name;

    document.getElementById("userEmail").textContent =
        currentUser.email;

}


// ==========================================
// 9. LOGOUT USER
// ==========================================

logoutBtn.addEventListener("click", function() {

    sessionStorage.removeItem("authifyCurrentUser");

    currentUser = null;

    dashboard.classList.add("hidden");
    registerForm.classList.add("hidden");

    loginForm.classList.remove("hidden");

    loginFormElement.reset();

    loginMessage.textContent = "";

});


// ==========================================
// 10. PASSWORD EYE ICON
// ==========================================

const passwordButtons = document.querySelectorAll(".toggle-password");

passwordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const targetId = button.dataset.target;

        const passwordInput = document.getElementById(targetId);

        const eyeOpen = button.querySelector(".eye-open");

        const eyeClosed = button.querySelector(".eye-closed");


        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            eyeOpen.classList.add("hidden");
            eyeClosed.classList.remove("hidden");

            button.setAttribute("aria-label", "Hide password");

        } else {

            passwordInput.type = "password";

            eyeClosed.classList.add("hidden");
            eyeOpen.classList.remove("hidden");

            button.setAttribute("aria-label", "Show password");

        }

    });

});


// ==========================================
// 11. RESTORE EXISTING SESSION
// ==========================================

if (currentUser) {

    showDashboard();

} else {

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    dashboard.classList.add("hidden");

}
