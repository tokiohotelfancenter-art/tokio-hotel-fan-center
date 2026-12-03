# Tokio Hotel Fan Center 2007

Site de fan non officiel au look « bureau 2007 », développé à partir de la maquette Claude Design.

## Lancer le site

Le mieux (fil d'actu partagé, vidéos lues dans le site, visualiseur qui réagit à la musique) :

```sh
cd ~/Desktop/thalien_2000s
node server.js
```

puis ouvre http://localhost:8000 (arrêter : Ctrl + C dans le Terminal).

Tu peux aussi double-cliquer sur `index.html`, mais le fil d'actu reste alors en « mode local »
(les posts ne sont visibles que sur cet ordinateur) et les vidéos s'ouvrent sur YouTube.

## Fil d'actu

- Les posts sont enregistrés par le serveur dans `data/posts.json` (créé tout seul).
- Pour que d'autres fans y participent, le site doit être hébergé avec `server.js`
  sur un hébergeur qui accepte Node (Render, Railway, Fly.io, un VPS…).
- Abonnés, amis, chat privé entre amis et favoris sont gardés dans `data/social.json`.
- Les images et GIF des posts vont dans `data/uploads/`. Chaque image reste invisible pour les autres
  tant qu'un modérateur ne l'a pas validée.

## Modération

- Au lancement, le Terminal affiche une **clé de modération** (gardée dans `data/admin.key`,
  ou choisie avec `ADMIN_KEY=ma-cle node server.js`). Ne la donne qu'aux modérateurs.
- Sur le site : menu **? > 🛡 Modération**, colle la clé : tu vois les nouvelles images et les posts signalés,
  avec « Valider / garder », « Retirer l'image » ou « Supprimer ».
- Quand un fan signale un post, le système le revérifie tout de suite : insultes graves, haine,
  menaces ou spam de liens → supprimé automatiquement. Sinon, à 3 signalements le post est masqué
  en attendant ta décision. La liste des mots interdits est en haut de `server.js` (`BANNED`).

- Pour poster, liker et chatter, chaque fan crée un compte avec un pseudo et un mot de passe
  (gardés chiffrés dans `data/accounts.json`).

## Remplir le contenu

Tout se règle dans **`js/config.js`** :

| Réglage | Où mettre les fichiers |
|---|---|
| `photoFond` — photo plein écran | `assets/` |
| `logos` — images au-dessus du titre | `assets/` |
| `news` — bandeau défilant | — |
| `concert` — date (`"2007-05-12T20:00"`), ville, salle → compte à rebours | — |
| `pistes` — titres + MP3 | `assets/musique/` |
| `galerie` — photos + légendes | `assets/galerie/` |
| `skin` — skin par défaut | — |

## Fonctionnalités

- Fenêtre réductible / agrandissable / fermable, barre des tâches, menu démarrer, horloge
- Menus : Fichier, Édition, Affichage (plein écran), Skins (4 couleurs, mémorisé), ?
- Onglets avec liens directs (`#accueil`, `#lecteur`, `#livre-dor`, `#galerie`) et navigation au clavier
- Lecteur audio : playlist, lecture/pause, précédent/suivant, barre de progression cliquable, volume, visualiseur
- Livre d'or enregistré dans le navigateur
- Galerie avec agrandissement (flèches ← → et Échap)
- Adapté au mobile

## Limites à connaître

- Le **livre d'or** et le **compteur de visites** sont stockés dans le navigateur de chaque visiteur :
  chacun ne voit que ses propres messages. Pour un livre d'or partagé entre tous les fans,
  il faut un petit serveur ou un service (Supabase, Firebase…).
- Sans fichier MP3, le lecteur tourne en « mode démo » (visualiseur sans son).

## Ce qui n'est pas dans ce dépôt

Pour des raisons de droits d'auteur et de vie privée, ce dépôt ne contient **pas** :
les musiques MP3 (`assets/musique/`), les données du site (`data/` : comptes, posts, messages),
les photos privées et les photos du groupe qui ne sont pas sous licence libre.
Les photos de `assets/galerie/commons/` viennent de Wikimedia Commons (licences libres,
auteur et licence affichés dans la galerie).
