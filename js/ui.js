// Haetaan lomakkeen elementit
export function getFormElements() {
    return {
        form: document.getElementById("kyselylomake"),
        name: document.getElementById("nimi"),
        email: document.getElementById("email"),
        age: document.getElementById("ika"),
        dropdown: document.getElementById("pudotus")
    };
};

// Luodaan viestielementti tarvittaessa
function getMessageElement() {
    let messageElement = document.getElementById("viesti");

    if (!messageElement) {
        messageElement = document.createElement("div");
        messageElement.id = "viesti";
        messageElement.setAttribute("role", "status");
        messageElement.setAttribute("aria-live", "polite");

        document.getElementById("kyselylomake").after(messageElement);
    }

    return messageElement;
};

// Näytetään viesti lomakkeen alla
export function showMessage(message, isError = false) {
    const messageElement = getMessageElement();

    messageElement.textContent = Array.isArray(message)
        ? message.join("\n")
        : message;

    if (isError) {
        messageElement.classList.add("virheteksti");
    } else {
        messageElement.classList.add("onnistumisteksti");
    }
};

// Tyhjennetään viesti
export function clearMessage() {
    const messageElement = document.getElementById("viesti");

    if (messageElement) {
        messageElement.textContent = "";
        messageElement.classList.remove("virheteksti");
        messageElement.classList.remove("onnistumisteksti");
    }
};
