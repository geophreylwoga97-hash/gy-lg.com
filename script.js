//Select HTML element
const loginForm = document.getElementById("loginForm")
const registerForm = document.getElementById("registerForm")
const dashboard = document.getElementByid("dashboard")

// Switch to Registration
document.getElementById("showRegister").onclick = function(e) {
    e.preventDefault();

    loginForm.Classlist.add("hidden");
    registerForm.classList.remove("hidden");
    message.textContent = "";
};

// Switch to Login
document.getElementById("showLogin").onclick = function(e) {
    e.preventDefault();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    message.textContent ="";

};


// Registration
document.getElementById("register").onsubmit = function(e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("phone").value.trim();

    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const terms = document.getElementById("terms").checked;

    if (password.length < 8) {
        alert("Password must have at least 8 characters");
        return;
    };

    if (password !== confirmPassword) {
        alert ("Passwords do not match");
        return;

    if (!term) {
        alert("Please accept Terms and Condition");
        return;
    };


    // Demo only: Do not stote real ppasswords in browser storage.
    const demoUser = {
        name: name,
        email: emai,
        phone: phone
    };

    sessionStorage.setltem("demoUser", JSON.stringify(demoUser));

    alert("Account created successfully! Please login.");

    this.reset();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    };
}

// Login
document.getElementById("login").onsubmit = function(e){
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

//Demo login: registration details are not securely authenticated.
const user =  JSON.prse(sessionStorage.gentltem("demoUser")||"null");


if (!user || email !==user.email){
    alert("Account not found. Please create account first.");
    return;
}

// This are fronted demonsttration, not real password authentication.
// A real website must verify credentials through a secure backend.
alert("Fronted demo only. Connect backend authentication to verify password.");

dashboard.classList.remove("hidden");
loginForm.ClassList.add("hidden");
document.getElementById("welcomeMessage").textContent = "Welcome," + user.name;
};

// Logout
document.getElementById("logout").onclick = function(){
    dashboard.classList.add("hidden");
    loginForm.classList.remove("hidden");

    document.getElementById("login").reset();
    message.textContent = "You have logged out.";

};

// Forgot Password
document.getElementById("forgotLink").onclick = function(e) {
    e.preventDefault();
    alert("Password reset requires a backend or authentication service.");

};