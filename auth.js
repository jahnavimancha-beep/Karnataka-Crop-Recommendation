// ==========================================
// GREEN GUIDE - AUTHENTICATION JAVASCRIPT
// DUMMY LOGIN AND REGISTRATION
// ==========================================


// ==========================================
// SHOW LOGIN PAGE
// ==========================================

function showLogin() {

    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");

    document.getElementById("formTitle").innerHTML = t("welcomeBack");

    document.getElementById("formSubtitle").innerHTML = t("loginSubtitle");
}


// ==========================================
// SHOW REGISTER PAGE
// ==========================================

function showRegister() {

    document.getElementById("registerForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");

    document.getElementById("formTitle").innerHTML = t("createAccount");

    document.getElementById("formSubtitle").innerHTML = t("registerSubtitle");
}


// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

function togglePassword(id, element) {

    const password = document.getElementById(id);

    if (password.type === "password") {

        password.type = "text";
        element.innerText = t("hide");

    } else {

        password.type = "password";
        element.innerText = t("show");

    }

}


// ==========================================
// PHONE NUMBER INPUT
// ==========================================

["loginPhone", "registerPhone"].forEach(id => {

    document.getElementById(id).addEventListener("input", function() {

        this.value = this.value.replace(/\D/g, "").slice(0, 10);

    });

});


// ==========================================
// INDIAN MOBILE NUMBER VALIDATION
// ==========================================

function validIndianNumber(number) {

    return /^[6-9][0-9]{9}$/.test(number);

}


// ==========================================
// DUMMY LOGIN
// ==========================================

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const phone = document.getElementById("loginPhone").value.trim();

    const password = document.getElementById("loginPassword").value;

    const phoneError = document.getElementById("loginPhoneError");

    phoneError.innerText = "";

    if (!validIndianNumber(phone)) {

        phoneError.innerText = t("invalidMobile");
        return;

    }

    if (password.length < 6) {

        alert(
            getLanguage() === "kn"
            ? "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು."
            : "Password must contain at least 6 characters."
        );

        return;

    }

    // DUMMY LOGIN - NO BACKEND

    alert(t("loginSuccess"));

    // Go to location preference page

    window.location.href = "location.html";

});


// ==========================================
// DUMMY REGISTRATION
// ==========================================

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const phone = document.getElementById("registerPhone").value.trim();

    const password = document.getElementById("registerPassword").value;

    const confirm = document.getElementById("confirmPassword").value;

    const phoneError = document.getElementById("registerPhoneError");

    const passwordError = document.getElementById("registerPasswordError");

    phoneError.innerText = "";

    passwordError.innerText = "";

    if (name.length === 0) {

        alert(t("enterRequiredFields"));
        return;

    }

    if (!validIndianNumber(phone)) {

        phoneError.innerText = t("invalidMobile");
        return;

    }

    if (password.length < 6) {

        passwordError.innerText =
            getLanguage() === "kn"
            ? "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು."
            : "Password must contain at least 6 characters.";

        return;

    }

    if (password !== confirm) {

        passwordError.innerText = t("passwordMismatch");
        return;

    }

    // DUMMY REGISTRATION - NO DATABASE

    alert(t("registrationSuccess"));

    document.getElementById("registerForm").reset();

    showLogin();

});