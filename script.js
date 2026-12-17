const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const agreeCheckbox = document.getElementById("agree");
const clearBtn = document.getElementById("clearBtn");
const successMessage = document.getElementById("successMessage");


function validateName() {
    const value = nameInput.value.trim();
    const error = document.getElementById("nameError");

    if (value.length < 2) {
        nameInput.classList.add("invalid");
        nameInput.classList.remove("valid");
        error.textContent = "Ім'я повинно містити мінімум 2 символи";
        return false;
}

    nameInput.classList.add("valid");
    nameInput.classList.remove("invalid");
    error.textContent = "";
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const error = document.getElementById("emailError");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");
        error.textContent = "Введіть коректний email";
        return false;
    }

    emailInput.classList.add("valid");
    emailInput.classList.remove("invalid");
    error.textContent = "";
    return true;
}

function validatePassword() {
    const value = passwordInput.value;
    const error = document.getElementById("passwordError");

    if (value.length < 6) {
        passwordInput.classList.add("invalid");
        passwordInput.classList.remove("valid");
        error.textContent = "Пароль повинен містити мінімум 6 символів";
        return false;
    }

    passwordInput.classList.add("valid");
    passwordInput.classList.remove("invalid");
    error.textContent = "";
    return true;
}

function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    const error = document.getElementById("confirmPasswordError");

    if (value !== passwordInput.value || value === "") {
        confirmPasswordInput.classList.add("invalid");
        confirmPasswordInput.classList.remove("valid");
        error.textContent = "Паролі не співпадають";
        return false;
    }

    confirmPasswordInput.classList.add("valid");
    confirmPasswordInput.classList.remove("invalid");
    error.textContent = "";
    return true;
}

function validateAgree() {
    const error = document.getElementById("agreeError");

    if (!agreeCheckbox.checked) {
        error.textContent = "Необхідно погодитись з умовами";
        return false;
    }

    error.textContent = "";
    return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
confirmPasswordInput.addEventListener("blur", validateConfirmPassword);

form.addEventListener("submit", function(event) {
    event.preventDefault(); // блокуємо надсилання

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isAgreeValid = validateAgree();

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && isAgreeValid) {
        successMessage.classList.remove("hidden");
    } else {
        successMessage.classList.add("hidden");
    }
});

clearBtn.addEventListener("click", function() {
    form.reset();

    const inputs = form.querySelectorAll("input");
    inputs.forEach(input => {
        input.classList.remove("valid", "invalid");
    });

    const errors = form.querySelectorAll(".error");
    errors.forEach(error => {
        error.textContent = "";
    });

    successMessage.classList.add("hidden");
});