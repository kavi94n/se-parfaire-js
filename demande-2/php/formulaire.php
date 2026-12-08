<?php
// Liste des notes en notation classique
$notes = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];
?>
<form id="formulaire-notes" action="php/notation.php" method="post">
    <label for="choix-note">Choisissez une note (notation classique) : </label>
    <select id="choix-note" name="note">
        <option value="">-- Choisir une note --</option>
        <?php foreach ($notes as $note) : ?>
            <option value="<?= $note ?>"><?= $note ?></option>
        <?php endforeach; ?>
    </select>
</form>
