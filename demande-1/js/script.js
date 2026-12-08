// Liste des notes en notation classique (sert à générer les options du menu)
const notes = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];

// On attend que la page soit entièrement chargée avant de construire le contenu
window.addEventListener('load', function () {

    // 1. Création du formulaire
    const formulaire = document.createElement('form');
    formulaire.action = 'php/notation.php';  // adresse du fichier PHP qui fera la conversion
    formulaire.method = 'post';

    // 2. Création de l'étiquette du menu déroulant
    const etiquette = document.createElement('label');
    etiquette.setAttribute('for', 'choix-note');
    etiquette.textContent = 'Choisissez une note (notation classique) : ';

    // 3. Création du menu déroulant
    const menu = document.createElement('select');
    menu.id = 'choix-note';
    menu.name = 'note';

    // 4. Option vide par défaut (aucun choix)
    const optionVide = document.createElement('option');
    optionVide.value = '';
    optionVide.textContent = '-- Choisir une note --';
    menu.appendChild(optionVide);

    // 5. Une option par note, générée avec une boucle forEach sur le tableau
    notes.forEach(function (note) {
        const option = document.createElement('option');
        option.value = note;
        option.textContent = note;
        menu.appendChild(option);
    }); // fin de la boucle

    // 6. Paragraphe qui affichera le résultat
    const message = document.createElement('p');
    message.id = 'resultat';

    // 7. On range les éléments les uns dans les autres
    formulaire.appendChild(etiquette);
    formulaire.appendChild(menu);
    document.body.appendChild(formulaire);
    document.body.appendChild(message);

    // 8. On écoute la modification du menu déroulant
    menu.addEventListener('change', function () {

        // Option vide choisie : on efface le message, pas besoin d'appeler le serveur
        if (menu.value === '') {
            message.textContent = '';
            return;
        }

        // Requête Ajax : on envoie la note au fichier PHP indiqué dans l'attribut action
        fetch(formulaire.action, {
            method: 'POST',
            body: new FormData(formulaire)   // contient note=valeur du select
        })
            .then(function (reponse) {
                return reponse.text();       // on lit la réponse du serveur comme du texte
            })
            .then(function (texte) {
                message.textContent = texte; // on affiche le message renvoyé par PHP
            })
            .catch(function () {
                message.textContent = 'Erreur : impossible de contacter le serveur.';
            });
    }); // fin de l'écoute du change

}); // fin du load
