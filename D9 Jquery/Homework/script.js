// ===== QEYDİYYAT SƏHİFƏSİ =====
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const repassword = document.getElementById("repassword").value;
        const age = document.getElementById("age").value;

        if (name === "" || email === "" || password === "" || repassword === "" || age === "") {
            alert("Zəhmət olmasa, bütün xanaları doldurun!");
            return;
        }

        if (password.length < 6) {
            alert("Şifrə ən azı 6 simvol olmalıdır!");
            return;
        }

        if (password !== repassword) {
            alert("Şifrələr eyni deyil!");
            return;
        }

        if (age < 18) {
        alert("Qeydiyyat üçün yaşınız ən azı 18 olmalıdır!");
        return;
        }

        if (age > 120) {
        alert("Düzgün yaş daxil edin!");
        return;
        }   

        const user = {
            name: name,
            email: email,
            password: password,
            age: age
        };
        localStorage.setItem("user", JSON.stringify(user));

        alert("Qeydiyyat uğurla tamamlandı!");
        window.location.href = "login.html";
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (savedUser === null) {
            alert("Əvvəlcə qeydiyyatdan keçin!");
            return;
        }

        if (email === savedUser.email && password === savedUser.password) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "profile.html"; }
         else {
            alert("Email və ya şifrə səhvdir!");
        }
    });
}


const showPass = document.getElementById("showPass");

if (showPass) {
    showPass.addEventListener("change", function () {
        const passwordInput = document.getElementById("password");

        if (showPass.checked) {
            passwordInput.type = "text";
        } else {
            passwordInput.type = "password";
        }
    });
}

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const user = JSON.parse(localStorage.getItem("user"));

    if (isLoggedIn !== "true" || user === null) {
        window.location.href = "login.html";
    } else {
        document.getElementById("welcomeText").textContent = "Xoş gəldin, " + user.name + "!";
        document.getElementById("userName").textContent = user.name;
        document.getElementById("userEmail").textContent = user.email;
        document.getElementById("userAge").textContent = user.age;
    }

    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "login.html";
    });
}