# Se parfaire en JavaScript : notes de musique en Ajax

Projet de formation **Développeur web et web mobile**. La page convertit une note de musique en notation classique (do, ré, mi…) en notation américaine (C, D, E…). Le navigateur et le serveur PHP communiquent en **Ajax**, sans recharger la page.

## Technologies

- HTML, CSS
- JavaScript (non intrusif, `fetch`, DOM)
- PHP (tableaux, boucle `foreach`, `$_POST`)

## Contenu

| Dossier | Ce qu'il fait |
|---|---|
| `demande-1/` | JavaScript crée le formulaire. Au choix d'une note, il envoie la note en Ajax (POST) au fichier PHP indiqué dans l'attribut `action` du formulaire. `php/notation.php` renvoie le message, que JavaScript affiche. |
| `demande-2/` | Le formulaire est généré par `php/formulaire.php` (tableau + `foreach`). Le bouton **Notation** le charge en Ajax et l'insère dans la page ; le bouton **Fermer** le cache. S'il est déjà chargé, il est simplement réaffiché, sans nouvelle requête. |

## Lancer le projet

Il faut PHP (par exemple avec XAMPP sous Windows). Depuis le dossier du projet :

```
php -S localhost:8000
```

Sous Windows avec XAMPP :

```
C:\xampp\php\php.exe -S localhost:8000
```

Puis ouvrir dans le navigateur :

- http://localhost:8000/demande-1/
- http://localhost:8000/demande-2/

Live Server ne suffit pas : il n'exécute pas le PHP.
