// Access Variables
const submitbtn = document.getElementById('submit-btn');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');

//Accessing Icons beside Inputs
const nameIcon = nameError.previousElementSibling;
const emailIcon = emailError.previousElementSibling;
const passIcon = passError.previousElementSibling;

submitbtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (validateName() && validateEmail() && validatePass()) {
        alert("Form Submitted Successfully");
    }
});

// NAME VALIDATION
function validateName() {
    let name = document.getElementById("name").value.trim();

    if (name.length === 0) {
        nameError.innerHTML = "Name is required";
        nameIcon.className = "fa-solid fa-xmark";
        return false;
    }

    let regex = /^[A-Za-z]{2,}\s[A-Za-z]{2,}$/;
    if (!name.match(regex)) {
        nameError.innerHTML = "Enter full name (first & last)";
        nameIcon.className = "fa-solid fa-xmark";
        return false;
    }

    nameError.innerHTML = "";
    nameIcon.className = "fa-solid fa-check";
    return true;
}

// EMAIL VALIDATION
function validateEmail() {
    let email = document.getElementById("email").value.trim();

    if (email.length === 0) {
        emailError.innerHTML = "Email is required";
        emailIcon.className = "fa-solid fa-xmark";
        return false;
    }

    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.match(regex)) {
        emailError.innerHTML = "Enter valid email";
        emailIcon.className = "fa-solid fa-xmark";
        return false;
    }

    emailError.innerHTML = "";
    emailIcon.className = "fa-solid fa-check";
    return true;
}

// PASSWORD VALIDATION
function validatePass() {
    let pass = document.getElementById("password").value.trim();

    if (pass.length === 0) {
        passError.innerHTML = "Password is required";
        passIcon.className = "fa-solid fa-xmark";
        return false;
    }

    let regex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!pass.match(regex)) {
        passError.innerHTML = "Min 6 chars, 1 uppercase & number";
        passIcon.className = "fa-solid fa-xmark";
        return false;
    }

    passError.innerHTML = "";
    passIcon.className = "fa-solid fa-check";
    return true;
}
