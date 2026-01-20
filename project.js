// Generate Strong Password
function generatePassword() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!";
    let password = "";
    for (let i = 0; i < 8; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    return password;
}

// Registration
function register() {
    let username = document.getElementById("regUsername").value;

    if (username === "") {
        alert("Please enter username");
        return;
    }

    let password = generatePassword();
    document.getElementById("regPassword").value = password;

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Registered Successfully!\nYour Password: " + password);
}

// Login
function login() {
    let loginUser = document.getElementById("loginUsername").value;
    let loginPass = document.getElementById("loginPassword").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (loginUser === storedUser && loginPass === storedPass) {
        document.getElementById("message").innerText = "Login Successful!";
        document.getElementById("logoutBtn").style.display = "block";
    } else {
        document.getElementById("message").innerText = "Invalid Credentials!";
        document.getElementById("message").style.color = "red";
    }
}

// Logout
function logout() {
    document.getElementById("message").innerText = "Logged Out Successfully!";
    document.getElementById("logoutBtn").style.display = "none";
}
