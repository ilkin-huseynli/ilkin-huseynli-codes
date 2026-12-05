// ==========================================
// ADMIN HESABI
// ==========================================
// Admin bu email ve parolla daxil olur.
// Email MUTLEQ kicik herflerle yazilmalidir.
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin1234";

// ==========================================
// GIRIS (SIGN IN) SISTEMI
// ==========================================
// Istifadeciler brauzerin yaddasinda saxlanir.
// "users"       = qeydiyyatdan kecmis butun istifadecilerin siyahisi
// "currentUser" = hazirda daxil olmus istifadeci


// ===== 1. YADDAS FUNKSIYALARI =====

// Butun istifadecileri oxuyur
function getUsers() {
  const saved = localStorage.getItem("users");

  if (saved === null) {
    return [];
  }

  return JSON.parse(saved);
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Daxil olmus istifadecini qaytarir. Daxil olmayibsa null qaytarir.
function getCurrentUser() {
  const saved = localStorage.getItem("currentUser");

  if (saved === null) {
    return null;
  }

  return JSON.parse(saved);
}

// Daxil olubsa true, olmayibsa false
function isLoggedIn() {
  return getCurrentUser() !== null;
}

// Daxil olmus istifadeci admindirse true, deyilse false
function isAdmin() {
  const user = getCurrentUser();

  if (user === null) {
    return false;
  }

  return user.email === ADMIN_EMAIL;
}

// Admin sehifelerinin yuxarisinda cagirilir.
// Admin deyilse, ana sehifeye gonderir ve false qaytarir.
function requireAdmin() {
  if (isAdmin()) {
    return true;
  }

  window.location.href = "index.html";
  return false;
}


// ===== 2. MODALIN HTML-INI SEHIFEYE ELAVE EDIRIK =====
// Modal her sehifede lazim oldugu ucun onu burada yaradiriq.

const modalHTML = `
  <div class="modal-overlay" id="auth-modal" onclick="clickOverlay(event)">
    <div class="modal-box">

      <button class="modal-close" onclick="closeAuthModal()">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <h2 id="auth-title">Sign in</h2>
      <p class="modal-msg" id="auth-message"></p>

      <div class="field" id="auth-name-field">
        <label>Name</label>
        <input type="text" id="auth-name" placeholder="Your name">
      </div>

      <div class="field">
        <label>Email</label>
        <input type="email" id="auth-email" placeholder="you@example.com">
      </div>

      <div class="field">
        <label>Password</label>
        <input type="password" id="auth-password" placeholder="At least 4 characters">
      </div>

      <p class="modal-error" id="auth-error"></p>

      <button class="modal-submit" id="auth-submit" onclick="submitAuth()">Sign in</button>

      <p class="modal-switch">
        <span id="switch-text">Don't have an account?</span>
        <a href="#" id="switch-link" onclick="switchAuthMode(); return false;">Create one</a>
      </p>

    </div>
  </div>
`;

// Modali body-nin sonuna elave edirik
document.body.insertAdjacentHTML("beforeend", modalHTML);


// ===== 3. MODALI ACMAQ VE BAGLAMAQ =====

// "signin" = giris rejimi, "register" = qeydiyyat rejimi
let authMode = "signin";

// Rejimi deyisir: basliq, duyme yazisi ve ad xanasi uygunlasir
function setAuthMode(mode) {
  authMode = mode;

  document.getElementById("auth-error").innerHTML = "";

  if (mode === "signin") {
    document.getElementById("auth-title").innerHTML = "Sign in";
    document.getElementById("auth-submit").innerHTML = "Sign in";
    document.getElementById("auth-name-field").style.display = "none";
    document.getElementById("switch-text").innerHTML = "Don't have an account?";
    document.getElementById("switch-link").innerHTML = "Create one";
  } else {
    document.getElementById("auth-title").innerHTML = "Create account";
    document.getElementById("auth-submit").innerHTML = "Create account";
    document.getElementById("auth-name-field").style.display = "block";
    document.getElementById("switch-text").innerHTML = "Already have an account?";
    document.getElementById("switch-link").innerHTML = "Sign in";
  }
}

// "Create one" / "Sign in" linkine basanda rejimi deyisir
function switchAuthMode() {
  if (authMode === "signin") {
    setAuthMode("register");
  } else {
    setAuthMode("signin");
  }
}

// Modali acir. message: yuxarida gorunecek mesaj (bos ola biler)
function openAuthModal(message) {
  // Inputlari temizleyirik
  document.getElementById("auth-name").value = "";
  document.getElementById("auth-email").value = "";
  document.getElementById("auth-password").value = "";

  setAuthMode("signin");
  document.getElementById("auth-message").innerHTML = message;

  // "open" sinfi modali gorunen edir, arxa fon blurlanir
  document.getElementById("auth-modal").classList.add("open");

  // Modal acikken sehife asagi-yuxari surusmesin
  document.body.style.overflow = "hidden";
}

function closeAuthModal() {
  document.getElementById("auth-modal").classList.remove("open");
  document.body.style.overflow = "";
}

// Modalin kenarindaki blurlu fona basanda baglansin
function clickOverlay(event) {
  // event.target = basilan yer. Yalniz fonun ozune basilibsa baglayiriq.
  if (event.target.id === "auth-modal") {
    closeAuthModal();
  }
}

// Klaviatura: Escape = bagla, Enter = gonder
document.addEventListener("keydown", function (event) {
  const modal = document.getElementById("auth-modal");

  // Modal aciq deyilse hec ne etme
  if (modal.classList.contains("open") === false) {
    return;
  }

  if (event.key === "Escape") {
    closeAuthModal();
  }

  if (event.key === "Enter") {
    submitAuth();
  }
});


// ===== 4. GIRIS VE QEYDIYYAT =====

// "Sign in" / "Create account" duymesine basanda isleyir
function submitAuth() {
  const name = document.getElementById("auth-name").value.trim();
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;
  const error = document.getElementById("auth-error");

  // --- Ortaq yoxlamalar ---
  if (email.includes("@") === false) {
    error.innerHTML = "Please enter a valid email.";
    return;
  }

  if (password.length < 4) {
    error.innerHTML = "Password must be at least 4 characters.";
    return;
  }

  const users = getUsers();

  if (authMode === "register") {
    // --- QEYDIYYAT ---
    if (name === "") {
      error.innerHTML = "Please enter your name.";
      return;
    }

    // Admin emaili ile hesab yaratmaq olmaz
    if (email === ADMIN_EMAIL) {
      error.innerHTML = "This email is reserved.";
      return;
    }

    // Bu email artiq istifade olunubmu?
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        error.innerHTML = "This email is already registered.";
        return;
      }
    }

    // Yeni istifadeci yaradib siyahiya elave edirik
    const newUser = { name: name, email: email, password: password };
    users.push(newUser);
    saveUsers(users);

    // Qeydiyyatdan sonra avtomatik daxil edirik
    loginUser(newUser);

  } else {
    // --- GIRIS ---

    // Admin hesabidirmi?
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      loginUser({ name: "Admin", email: ADMIN_EMAIL });
      return;
    }

    // Email ve parol eyni olan istifadecini axtariq
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        loginUser(users[i]);
        return;
      }
    }

    // Dongu bitdi, tapilmadi
    error.innerHTML = "Wrong email or password.";
  }
}

// Istifadeciyi daxil edir
function loginUser(user) {
  // Parolu "currentUser"-de saxlamiriq, yalniz ad ve email
  const current = { name: user.name, email: user.email };
  localStorage.setItem("currentUser", JSON.stringify(current));

  closeAuthModal();
  updateAuthButton();
}

// Hesabdan cixir
function logout() {
  localStorage.removeItem("currentUser");
  updateAuthButton();

  // Cixandan sonra ana sehifeye qayidiriq
  // (admin sehifesinde qalmasin deye)
  window.location.href = "index.html";
}


// ===== 5. NAVBARDAKI DUYMELERI YENILEMEK =====

function updateAuthButton() {

  // Admin daxil olubsa, body-ye "is-admin" sinfi veririk.
  // CSS bu sinife baxib admin duymelerini gosterir.
  if (isAdmin()) {
    document.body.classList.add("is-admin");
  } else {
    document.body.classList.remove("is-admin");
  }

  const authBtn = document.getElementById("auth-btn");
  const logoutBtn = document.getElementById("logout-btn");

  // Bu sehifede duymeler yoxdursa, hec ne etme
  if (authBtn === null) {
    return;
  }

  const user = getCurrentUser();

  if (user === null) {
    // Daxil olmayib: "Sign in" gorunur, "Sign out" gizlidir
    authBtn.innerHTML = '<i class="fa-solid fa-user"></i> Sign in';
    logoutBtn.style.display = "none";
  } else {
    // Daxil olub: adi gosteririk, "Sign out" gorunur
    authBtn.innerHTML = '<i class="fa-solid fa-user"></i> ' + user.name;
    logoutBtn.style.display = "block";
  }
}

// Sehife acilanda duymeleri bir defe yenileyirik
updateAuthButton();