
function validateForm() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let valid = true;

    // Username validation
    let usernamePattern = /^[A-Za-z][A-Za-z0-9_]{7,}$/;

    if (!usernamePattern.test(username)) {
        document.getElementById("usernameError").innerHTML =
            "Username must start with a letter and be at least 8 characters long.";
        valid = false;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Please enter a valid email address.";
        valid = false;
    }

    // Password validation
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$!%*?&])[A-Za-z0-9@#$!%*?&]{8,}$/;

    if (!passwordPattern.test(password)) {
        document.getElementById("passwordError").innerHTML =
            "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.";
        valid = false;
    }

    // Final result
    if (valid) {
        document.getElementById("result").innerHTML =
            "Form submitted successfully!";
    }

    return false;
}
