function verifier(champ, message) {
    document.querySelector(`#err-${champ.id}`).textContent = message;

    champ.setAttribute("aria-invalid", message ? "true" : "false");

    return message === "";
}


// Formulaire d'inscription
const formulaireInscription = document.querySelector("#inscription");

if (formulaireInscription) {
    formulaireInscription.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = document.querySelector("#nom");
        const email = document.querySelector("#email");
        const password = document.querySelector("#password");
        const confirmation = document.querySelector("#confirm-password");

        let valide = true;

        // Vérification du nom
        if (!verifier(nom, nom.value.trim().length >= 2 ? "" :
            "Le nom doit contenir au moins 2 caractères")) {
            valide = false;
        }

        // Vérification de l'e-mail
        const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!verifier(email, emailValide.test(email.value.trim()) ? "" :
            "Adresse e-mail invalide")) {
            valide = false;
        }

        // Vérification du mot de passe
        const passwordValide = /^(?=.*\d).{8,}$/;

        if (!verifier(password, passwordValide.test(password.value) ? "" :
            "8 caractères minimum, dont un chiffre")) {
            valide = false;
        }

        // Vérification de la confirmation
        if (!verifier(confirmation,
            confirmation.value === password.value && confirmation.value !== "" ? "" :
            "Les mots de passe ne correspondent pas")) {
            valide = false;
        }

        // Redirection si tout est correct
        if (valide) {
            window.location.href = "dashboard.html";
        }
    });
}


// Formulaire de connexion
const formulaireConnexion = document.querySelector("#connexion");

if (formulaireConnexion) {
    formulaireConnexion.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.querySelector("#email");
        const password = document.querySelector("#password");

        let valide = true;

        const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordValide = /^(?=.*\d).{8,}$/;

        if (!verifier(email, emailValide.test(email.value.trim()) ? "" :
            "Adresse e-mail invalide")) {
            valide = false;
        }

        if (!verifier(password, passwordValide.test(password.value) ? "" :
            "8 caractères minimum, dont un chiffre")) {
            valide = false;
        }

        if (valide) {
            window.location.href = "dashboard.html";
        }
    });
}