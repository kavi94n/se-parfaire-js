<?php
// Tableau associatif : note classique => note américaine
$correspondances = [
    'do'  => 'C',
    'ré'  => 'D',
    'mi'  => 'E',
    'fa'  => 'F',
    'sol' => 'G',
    'la'  => 'A',
    'si'  => 'B',
];

// On récupère la note envoyée par JavaScript (méthode POST, champ "note")
$note = $_POST['note'] ?? '';

// La note existe-t-elle dans le tableau ?
if (array_key_exists($note, $correspondances)) {
    echo 'La notation américaine pour la note ' . htmlspecialchars($note)
        . ' est ' . $correspondances[$note];
} else {
    echo 'Note inconnue.';
}
