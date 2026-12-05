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
            alert("Xoş gəldin, " + savedUser.name + "!");
        } else {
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