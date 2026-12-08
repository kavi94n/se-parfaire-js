// On attend que la page soit entièrement chargée
window.addEventListener('load', function () {

    // 1. Éléments déjà présents dans la page
    const boutonNotation = document.getElementById('bouton-notation');
    const message = document.getElementById('resultat');

    // 2. Création du bouton « Fermer », caché au départ
    const boutonFermer = document.createElement('button');
    boutonFermer.type = 'button';
    boutonFermer.id = 'bouton-fermer';
    boutonFermer.textContent = 'Fermer';
    boutonFermer.style.display = 'none';
    boutonNotation.after(boutonFermer);

    // 3. Affiche le formulaire : cache « Notation », montre « Fermer »
    function afficherFormulaire(formulaire) {
        formulaire.style.display = 'block';
        boutonNotation.style.display = 'none';
        boutonFermer.style.display = 'inline-block';
    }

    // 4. Écoute du menu déroulant : envoie la note à notation.php (comme la demande 1)
    function ecouterLeMenu(formulaire) {
        const menu = formulaire.querySelector('select');

        menu.addEventListener('change', function () {
            if (menu.value === '') {
                message.textContent = '';
                return;
            }
            fetch(formulaire.action, {
                method: 'POST',
                body: new FormData(formulaire)
            })
                .then(function (reponse) {
                    return reponse.text();
                })
                .then(function (texte) {
                    message.textContent = texte;
                })
                .catch(function () {
                    message.textContent = 'Erreur : impossible de contacter le serveur.';
                });
        });
    }

    // 5. Clic sur « Notation »
    boutonNotation.addEventListener('click', function () {

        // Le formulaire est-il déjà dans la page ?
        const formulaireExistant = document.getElementById('formulaire-notes');

        if (formulaireExistant) {
            // Oui : on le réaffiche simplement, sans rappeler le serveur
            afficherFormulaire(formulaireExistant);
        } else {
            // Non : on demande le HTML du formulaire au serveur (requête Ajax)
            fetch('php/formulaire.php')
                .then(function (reponse) {
                    return reponse.text();
                })
                .then(function (html) {
                    // On insère le HTML reçu dans le body, juste avant le message
                    message.insertAdjacentHTML('beforebegin', html);

                    const nouveauFormulaire = document.getElementById('formulaire-notes');
                    ecouterLeMenu(nouveauFormulaire);
                    afficherFormulaire(nouveauFormulaire);
                })
                .catch(function () {
                    message.textContent = 'Erreur : impossible de charger le formulaire.';
                });
        }
    });

    // 6. Clic sur « Fermer » : cache le formulaire, réaffiche « Notation »
    boutonFermer.addEventListener('click', function () {
        const formulaire = document.getElementById('formulaire-notes');
        formulaire.style.display = 'none';
        formulaire.reset();               // remet le menu sur « -- Choisir une note -- »
        boutonFermer.style.display = 'none';
        boutonNotation.style.display = 'inline-block';
        message.textContent = '';
    });

}); // fin du load
