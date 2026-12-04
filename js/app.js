import {
    clearMessage,
    getFormElements,
    showMessage,
} from './ui.js';

// Haetaan lomakkeen elementit
const fields = getFormElements();
const form = fields.form;

// Tarkistetaan sähköpostiosoitteen muoto
function emailIsValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Tarkistetaan sähköpostiosoite
function validateEmail() {
    fields.email.setCustomValidity("");

    const email = fields.email.value.trim();

    if (email === "") {
        fields.email.setCustomValidity("Anna sähköpostiosoitteesi.");
    } else if (fields.email.validity.typeMismatch || !emailIsValid(email)) {
        fields.email.setCustomValidity("Anna oikea sähköpostiosoitteesi.");
    }

    return fields.email.checkValidity();
}

// Tarkistetaan nimi
function validateName() {
    fields.name.setCustomValidity("");

    const name = fields.name.value.trim();

    if (name === "") {
        fields.name.setCustomValidity("Anna nimesi.");
    } else if (name.length < fields.name.minLength) {
        fields.name.setCustomValidity(
            `Nimen täytyy sisältää vähintään ${fields.name.minLength} merkkiä.`
        );
    }

    return fields.name.checkValidity();
}

// Tarkistetaan ikä
function validateAge() {
    fields.age.setCustomValidity("");

    if (fields.age.validity.badInput) {
        fields.age.setCustomValidity("Anna kelvollinen numero.");
    } else if (fields.age.value === "") {
        fields.age.setCustomValidity("Anna ikäsi.");
    } else if (fields.age.validity.rangeUnderflow) {
        fields.age.setCustomValidity(
            `Iän täytyy olla vähintään ${fields.age.min}.`
        );
    } else if (fields.age.validity.rangeOverflow) {
        fields.age.setCustomValidity(
            `Iän täytyy olla enintään ${fields.age.max}.`
        );
    }

    return fields.age.checkValidity();
}

// Tarkistetaan koko lomake
function validateForm() {
    validateName();
    validateEmail();
    validateAge();

    const errors = [];

    Object.values(fields).forEach(field => {
        if (field && field.willValidate && !field.checkValidity()) {
            field.classList.add("invalid");
            errors.push(field.validationMessage);
        }
    });

    if (errors.length > 0) {
        return errors;
    }

    return true;
}

// Käsitellään lomakkeen lähetys
function handleSubmit(event) {
    event.preventDefault();

    clearMessage();
    Object.values(fields).forEach(field => {
        field.classList.remove("invalid");
    });


    const validationResult = validateForm();

    if (validationResult !== true) {
        showMessage(validationResult, true);
        return;
    }

    const formData = new FormData(form);

    const submittedData = [...formData.entries()];

    showMessage("Lomake lähetetty onnistuneesti!");

    // Tyhjennetään lomake
    form.reset();
}

form.addEventListener("submit", handleSubmit);

fields.name.addEventListener("input", () => {
    validateName();

    if (fields.name.checkValidity()) {
        fields.name.classList.remove("invalid");
    }
});

fields.email.addEventListener("input", () => {
    validateEmail();

    if (fields.email.checkValidity()) {
        fields.email.classList.remove("invalid");
    }
});

fields.age.addEventListener("input", () => {
    validateAge();

    fields.age.classList.toggle(
        "invalid",
        !fields.age.checkValidity()
    );
});