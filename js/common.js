
// ADMIN PASSWORD SHOW / HIDE

const passwordInput = document.getElementById("adminPassword");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Show";
        }

    });
}


// ADMIN LOGIN FORM VALIDATION

const adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {

    adminLoginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("adminEmail").value.trim();
        const password = document.getElementById("adminPassword").value.trim();

        if (email === "" || password === "") {
            alert("Please enter email and password.");
            return;
        }

        alert("Login form validation successful. Backend authentication will be connected later.");

    });

}


// FORGOT PASSWORD

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        alert("Please contact the system administrator to reset your password.");

    });

}
