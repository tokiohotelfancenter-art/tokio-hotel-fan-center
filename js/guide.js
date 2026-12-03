/* ==========================================================
   MODE D'EMPLOI — explique pas à pas comment utiliser le Fan Center.
   S'ouvre avec le menu « Aide » (ordinateur), le menu « démarrer »,
   et il est proposé automatiquement à la toute première visite.
   Pour changer un texte, modifie la bonne langue ci-dessous.
   ========================================================== */
(function () {
  'use strict';
  const lang = (window.I18N && window.I18N.lang) || 'fr';
  const $ = (s, r) => (r || document).querySelector(s);

  // chaque étape : icône, onglet à ouvrir (facultatif), titre, texte (une ligne par point)
  const STEPS = [
    { ico: '👋', tab: 'accueil' },
    { ico: '👤', account: true },
    { ico: '♫', tab: 'lecteur' },
    { ico: '▣', tab: 'galerie' },
    { ico: '✦', tab: 'actu' },
    { ico: '⭕', tab: 'actu' },
    { ico: '🔔', tab: 'actu' },
    { ico: '💜', tab: 'actu' },
    { ico: '✉', tab: 'chat' },
    { ico: '🎮', tab: 'jeu' },
    { ico: '🎨' },
    { ico: '📱' }
  ];

  const TXT = {
    fr: {
      title: '📖 Mode d\'emploi', menu: '📖 Mode d\'emploi',
      prev: '◀ Précédent', next: 'Suivant ▶', done: 'J\'ai compris !', go: 'Aller voir', step: 'Étape {n} sur {t}',
      welcomeQ: 'Première fois ici ? 👋', welcomeYes: '📖 Voir le mode d\'emploi', welcomeNo: 'Non merci',
      steps: [
        ['Bienvenue dans le Fan Center !', 'Le site ressemble à un vieil ordinateur des années 2000.\nLes rubriques (Accueil, Lecteur, Galerie, Fil d\'actu, Chat, Jeu…) sont dans les onglets : à gauche sur ordinateur, en haut sur téléphone (fais glisser pour toutes les voir).\nLe bouton « démarrer » en bas ouvre aussi toutes les rubriques.'],
        ['Créer ton compte', 'Pour poster, aimer, commenter et chatter, il faut un compte.\nOuvre « 👤 Mon compte » (menu Fichier ou bouton démarrer), choisis un pseudo et un mot de passe.\nSur ton téléphone ou un autre appareil, reconnecte-toi avec le même pseudo et le même mot de passe : tu retrouves tout.'],
        ['Écouter la musique', 'Dans « Lecteur », choisis une chanson ou un clip et appuie sur ▶.\nLa musique continue quand tu changes de rubrique.'],
        ['Galerie et Archive', 'La « Galerie » montre les photos du groupe : touche une photo pour l\'agrandir.\nL\'« Archive » contient les épisodes Tokio Hotel TV et les vidéos story : ouvre un dossier puis choisis une vidéo.'],
        ['Poster dans le Fil d\'actu', 'Écris ton message dans la case en haut du fil puis appuie sur « ✎ Poster ».\nTu peux ajouter une photo, un GIF ou une vidéo (édit) avec le bouton image.\n♡ pour aimer, la bulle pour répondre (on peut aussi répondre à une réponse), les flèches pour republier.\nLes « ⋯ » sur un post permettent de le mettre en story ou de copier son lien.'],
        ['Les stories', 'En haut du fil, touche « ＋ » pour créer une story (texte sur un fond coloré).\nTouche le rond d\'un ami pour voir ses stories ; touche à droite ou à gauche de l\'écran pour avancer ou revenir.\nSur ton profil, « À la une » garde tes stories préférées pour toujours.'],
        ['La cloche d\'activité', 'La cloche 🔔 en haut du fil te montre quand quelqu\'un t\'a répondu, mentionné (@tonpseudo) ou republié.\nUn petit chiffre rouge apparaît quand il y a du nouveau.'],
        ['Profils et amis', 'Touche le pseudo ou la photo de quelqu\'un pour ouvrir son profil.\nDe là, tu peux l\'ajouter en ami, voir ses posts, ses amis et ses stories « À la une ».\nSur ton propre profil, tu peux changer ta photo, ta bio et ta bannière.'],
        ['Chatter avec tes amis', 'Dans « Chat », choisis un ami puis écris ton message.\nTouche le 🎤 pour enregistrer un message vocal, puis touche-le encore pour l\'envoyer.\nQuand un ami t\'écrit, une petite notification « Nouveau message ! » apparaît.'],
        ['Jouer à TH Rock Stage', 'Dans « Jeu », choisis une chanson, un musicien et un mode, puis « Jouer ».\nAppuie sur les flèches quand elles arrivent sur les cases : touches ← ↓ ↑ → du clavier, ou les boutons sur l\'écran du téléphone.\nFlèche longue = garde la touche appuyée. ⏸ met en pause.\nTu peux aussi défier un ami en duel en ligne.'],
        ['Personnaliser le site', 'Menu « Affichage » : mode sombre ou clair, changer le fond, couper le bruit de souris.\nMenu « Skins » : change les couleurs du site.\nMenu « Langues » : français, anglais, allemand ou espagnol.\nSur téléphone, ces réglages sont aussi dans le bouton « démarrer ».'],
        ['Sur téléphone', 'Le site s\'affiche à la verticale ; tourne ton téléphone pour le voir à l\'horizontale.\nPour bloquer la verticale, glisse du haut de l\'écran vers le bas et touche le petit cadenas 🔒.\nTu peux revoir ce mode d\'emploi à tout moment avec « 📖 Mode d\'emploi ».']
      ]
    },
    en: {
      title: '📖 How to use', menu: '📖 How to use',
      prev: '◀ Back', next: 'Next ▶', done: 'Got it!', go: 'Show me', step: 'Step {n} of {t}',
      welcomeQ: 'First time here? 👋', welcomeYes: '📖 See how it works', welcomeNo: 'No thanks',
      steps: [
        ['Welcome to the Fan Center!', 'The site looks like an old 2000s computer.\nThe sections (Home, Player, Gallery, Feed, Chat, Game…) are in the tabs: on the left on a computer, at the top on a phone (swipe to see them all).\nThe "start" button at the bottom also opens every section.'],
        ['Create your account', 'You need an account to post, like, comment and chat.\nOpen "👤 My account" (File menu or start button) and pick a username and a password.\nOn your phone or another device, log in with the same username and password: everything is there.'],
        ['Listen to music', 'In "Player", pick a song or a video and press ▶.\nThe music keeps playing when you switch sections.'],
        ['Gallery and Archive', 'The "Gallery" shows photos of the band: tap a photo to enlarge it.\nThe "Archive" holds the Tokio Hotel TV episodes and story videos: open a folder, then pick a video.'],
        ['Post in the Feed', 'Write your message in the box at the top of the feed, then press "✎ Post".\nAdd a photo, GIF or video (edit) with the image button.\n♡ to like, the bubble to reply (you can reply to replies too), the arrows to repost.\nThe "⋯" on a post lets you add it to your story or copy its link.'],
        ['Stories', 'At the top of the feed, tap "＋" to create a story (text on a colored background).\nTap a friend\'s circle to see their stories; tap the right or left side of the screen to go forward or back.\nOn your profile, "Highlights" keeps your favorite stories forever.'],
        ['The activity bell', 'The 🔔 bell at the top of the feed shows when someone replied to you, mentioned you (@yourname) or reposted you.\nA small red number appears when there is something new.'],
        ['Profiles and friends', 'Tap someone\'s name or picture to open their profile.\nFrom there, add them as a friend and see their posts, friends and highlights.\nOn your own profile, you can change your picture, bio and banner.'],
        ['Chat with friends', 'In "Chat", pick a friend and type your message.\nTap the 🎤 to record a voice message, then tap it again to send it.\nWhen a friend writes to you, a small "New message!" notification pops up.'],
        ['Play TH Rock Stage', 'In "Game", pick a song, a band member and a mode, then "Play".\nPress the arrows when they reach the boxes: ← ↓ ↑ → keys, or the on-screen buttons on a phone.\nLong arrow = keep the key pressed. ⏸ pauses.\nYou can also challenge a friend to an online duel.'],
        ['Customize the site', '"View" menu: dark or light mode, change the background, turn off the mouse click sound.\n"Skins" menu: change the site colors.\n"Languages" menu: French, English, German or Spanish.\nOn a phone, these settings are also in the "start" button.'],
        ['On a phone', 'The site shows in portrait; turn your phone to see it in landscape.\nTo keep it in portrait, swipe down from the top of the screen and tap the little lock 🔒.\nYou can open this guide again anytime with "📖 How to use".']
      ]
    },
    de: {
      title: '📖 Anleitung', menu: '📖 Anleitung',
      prev: '◀ Zurück', next: 'Weiter ▶', done: 'Verstanden!', go: 'Ansehen', step: 'Schritt {n} von {t}',
      welcomeQ: 'Zum ersten Mal hier? 👋', welcomeYes: '📖 Anleitung ansehen', welcomeNo: 'Nein danke',
      steps: [
        ['Willkommen im Fan Center!', 'Die Seite sieht aus wie ein alter Computer aus den 2000ern.\nDie Bereiche (Start, Player, Galerie, Feed, Chat, Spiel…) sind in den Tabs: links am Computer, oben am Handy (wischen, um alle zu sehen).\nDer „Start“-Knopf unten öffnet auch alle Bereiche.'],
        ['Konto erstellen', 'Zum Posten, Liken, Kommentieren und Chatten brauchst du ein Konto.\nÖffne „👤 Mein Konto“ (Menü Datei oder Start-Knopf) und wähle einen Namen und ein Passwort.\nAm Handy oder einem anderen Gerät meldest du dich mit demselben Namen und Passwort an: alles ist da.'],
        ['Musik hören', 'Wähle im „Player“ einen Song oder ein Video und drücke ▶.\nDie Musik läuft weiter, wenn du den Bereich wechselst.'],
        ['Galerie und Archiv', 'Die „Galerie“ zeigt Fotos der Band: tippe ein Foto an, um es zu vergrößern.\nIm „Archiv“ sind die Tokio Hotel TV Folgen und Story-Videos: öffne einen Ordner und wähle ein Video.'],
        ['Im Feed posten', 'Schreib deine Nachricht oben in das Feld und drücke „✎ Posten“.\nMit dem Bild-Knopf fügst du ein Foto, GIF oder Video (Edit) hinzu.\n♡ zum Liken, die Sprechblase zum Antworten (auch auf Antworten), die Pfeile zum Reposten.\nMit „⋯“ an einem Post kannst du ihn in deine Story stellen oder den Link kopieren.'],
        ['Stories', 'Tippe oben im Feed auf „＋“, um eine Story zu erstellen (Text auf farbigem Hintergrund).\nTippe auf den Kreis eines Freundes, um seine Stories zu sehen; tippe rechts oder links, um vor oder zurück zu gehen.\nAuf deinem Profil bewahrt „Highlights“ deine Lieblings-Stories für immer auf.'],
        ['Die Aktivitäts-Glocke', 'Die 🔔 oben im Feed zeigt, wenn dir jemand geantwortet, dich erwähnt (@deinname) oder dich repostet hat.\nEine kleine rote Zahl erscheint bei Neuigkeiten.'],
        ['Profile und Freunde', 'Tippe auf den Namen oder das Bild von jemandem, um das Profil zu öffnen.\nDort kannst du die Person als Freund hinzufügen und ihre Posts, Freunde und Highlights sehen.\nAuf deinem eigenen Profil änderst du Bild, Bio und Banner.'],
        ['Mit Freunden chatten', 'Wähle im „Chat“ einen Freund und schreib deine Nachricht.\nTippe auf das 🎤, um eine Sprachnachricht aufzunehmen, und noch einmal, um sie zu senden.\nWenn dir ein Freund schreibt, erscheint „Neue Nachricht!“.'],
        ['TH Rock Stage spielen', 'Wähle im „Spiel“ einen Song, ein Bandmitglied und einen Modus, dann „Spielen“.\nDrücke die Pfeile, wenn sie die Felder erreichen: Tasten ← ↓ ↑ → oder die Knöpfe auf dem Handy-Bildschirm.\nLanger Pfeil = Taste gedrückt halten. ⏸ pausiert.\nDu kannst auch einen Freund zum Online-Duell herausfordern.'],
        ['Seite anpassen', 'Menü „Ansicht“: dunkler oder heller Modus, Hintergrund ändern, Mausklick-Geräusch aus.\nMenü „Skins“: Farben der Seite ändern.\nMenü „Sprachen“: Französisch, Englisch, Deutsch oder Spanisch.\nAm Handy sind diese Einstellungen auch im „Start“-Knopf.'],
        ['Am Handy', 'Die Seite wird hochkant angezeigt; dreh dein Handy für das Querformat.\nUm hochkant zu bleiben, wisch vom oberen Rand nach unten und tippe auf das kleine Schloss 🔒.\nDiese Anleitung findest du jederzeit unter „📖 Anleitung“.']
      ]
    },
    es: {
      title: '📖 Cómo se usa', menu: '📖 Cómo se usa',
      prev: '◀ Anterior', next: 'Siguiente ▶', done: '¡Entendido!', go: 'Ver', step: 'Paso {n} de {t}',
      welcomeQ: '¿Primera vez aquí? 👋', welcomeYes: '📖 Ver cómo se usa', welcomeNo: 'No, gracias',
      steps: [
        ['¡Bienvenido/a al Fan Center!', 'El sitio parece un viejo ordenador de los años 2000.\nLas secciones (Inicio, Reproductor, Galería, Noticias, Chat, Juego…) están en las pestañas: a la izquierda en el ordenador, arriba en el móvil (desliza para verlas todas).\nEl botón «inicio» de abajo también abre todas las secciones.'],
        ['Crear tu cuenta', 'Para publicar, dar like, comentar y chatear necesitas una cuenta.\nAbre «👤 Mi cuenta» (menú Archivo o botón inicio) y elige un nombre y una contraseña.\nEn tu móvil u otro aparato, entra con el mismo nombre y contraseña: lo encontrarás todo.'],
        ['Escuchar música', 'En «Reproductor», elige una canción o un vídeo y pulsa ▶.\nLa música sigue sonando cuando cambias de sección.'],
        ['Galería y Archivo', 'La «Galería» muestra fotos del grupo: toca una foto para ampliarla.\nEl «Archivo» tiene los episodios de Tokio Hotel TV y los vídeos story: abre una carpeta y elige un vídeo.'],
        ['Publicar en Noticias', 'Escribe tu mensaje en la caja de arriba y pulsa «✎ Publicar».\nAñade una foto, un GIF o un vídeo (edit) con el botón de imagen.\n♡ para dar like, el bocadillo para responder (también a las respuestas), las flechas para republicar.\nLos «⋯» de un post permiten ponerlo en tu story o copiar su enlace.'],
        ['Las stories', 'Arriba en Noticias, toca «＋» para crear una story (texto sobre un fondo de color).\nToca el círculo de un amigo para ver sus stories; toca a la derecha o a la izquierda para avanzar o volver.\nEn tu perfil, «Destacadas» guarda tus stories favoritas para siempre.'],
        ['La campana de actividad', 'La 🔔 arriba en Noticias te muestra cuando alguien te respondió, te mencionó (@tunombre) o te republicó.\nAparece un numerito rojo cuando hay algo nuevo.'],
        ['Perfiles y amigos', 'Toca el nombre o la foto de alguien para abrir su perfil.\nDesde ahí puedes añadirle como amigo y ver sus posts, amigos y destacadas.\nEn tu propio perfil puedes cambiar tu foto, tu bio y tu banner.'],
        ['Chatear con tus amigos', 'En «Chat», elige un amigo y escribe tu mensaje.\nToca el 🎤 para grabar un mensaje de voz y tócalo otra vez para enviarlo.\nCuando un amigo te escribe, aparece «¡Nuevo mensaje!».'],
        ['Jugar a TH Rock Stage', 'En «Juego», elige una canción, un músico y un modo, y luego «Jugar».\nPulsa las flechas cuando lleguen a las casillas: teclas ← ↓ ↑ → o los botones de la pantalla del móvil.\nFlecha larga = mantén la tecla pulsada. ⏸ pausa.\nTambién puedes retar a un amigo a un duelo en línea.'],
        ['Personalizar el sitio', 'Menú «Ver»: modo oscuro o claro, cambiar el fondo, quitar el ruido del ratón.\nMenú «Skins»: cambia los colores del sitio.\nMenú «Idiomas»: francés, inglés, alemán o español.\nEn el móvil, estos ajustes también están en el botón «inicio».'],
        ['En el móvil', 'El sitio se ve en vertical; gira tu móvil para verlo en horizontal.\nPara dejarlo en vertical, desliza desde arriba hacia abajo y toca el candadito 🔒.\nPuedes volver a ver esta guía cuando quieras con «📖 Cómo se usa».']
      ]
    }
  };
  const L = TXT[lang] || TXT.fr;
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

  let idx = 0;
  const dlg = () => $('#guideDlg');

  function render() {
    const d = dlg(); if (!d) return;
    const s = STEPS[idx], txt = L.steps[idx];
    $('#guideIco', d).textContent = s.ico;
    $('#guideStepTitle', d).textContent = txt[0];
    const list = $('#guideText', d);
    list.innerHTML = '';
    txt[1].split('\n').forEach((line) => { const li = document.createElement('li'); li.textContent = line; list.appendChild(li); });
    $('#guideCount', d).textContent = fill(L.step, { n: idx + 1, t: STEPS.length });
    const dots = $('#guideDots', d);
    dots.innerHTML = '';
    STEPS.forEach((x, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'guide-dot' + (i === idx ? ' on' : '');
      b.setAttribute('aria-label', fill(L.step, { n: i + 1, t: STEPS.length }));
      b.addEventListener('click', () => { idx = i; render(); });
      dots.appendChild(b);
    });
    $('#guidePrev', d).disabled = idx === 0;
    $('#guideNext', d).textContent = idx === STEPS.length - 1 ? L.done : L.next;
    const go = $('#guideGo', d);
    go.hidden = !(s.tab || s.account);
    go.textContent = L.go;
  }

  function open(at) {
    const d = dlg(); if (!d) return;
    idx = at || 0;
    render();
    d.classList.remove('closing');
    d.hidden = false;
    $('#guideNext', d).focus();
    seen();
  }
  function close() { const d = dlg(); if (d) d.hidden = true; }
  function seen() { try { localStorage.setItem('thfc-guide-seen', '1'); } catch (e) { /* rien */ } }
  function wasSeen() { try { return localStorage.getItem('thfc-guide-seen') === '1'; } catch (e) { return true; } }
  window.thfcGuide = open;

  function init() {
    const d = dlg(); if (!d) return;
    $('#guideTitle', d).textContent = L.title;
    $('#guidePrev', d).textContent = L.prev;
    document.querySelectorAll('[data-action="guide"]').forEach((b) => { b.textContent = L.menu; });

    document.addEventListener('click', (e) => { if (e.target.closest('[data-action="guide"]')) open(0); });
    $('#guidePrev', d).addEventListener('click', () => { if (idx > 0) { idx--; render(); } });
    $('#guideNext', d).addEventListener('click', () => { if (idx < STEPS.length - 1) { idx++; render(); } else close(); });
    $('#guideGo', d).addEventListener('click', () => {
      const s = STEPS[idx];
      close();
      if (s.account) { const b = document.querySelector('#miAccount'); if (b) b.click(); return; }
      const tab = document.querySelector('#tab-' + s.tab);
      if (tab) tab.click();
    });
    // glisser à gauche / à droite sur téléphone
    let x0 = null;
    const card = $('.guide-card', d);
    card.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    card.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (dx < -50 && idx < STEPS.length - 1) { idx++; render(); }
      else if (dx > 50 && idx > 0) { idx--; render(); }
    });
    d.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && idx < STEPS.length - 1) { idx++; render(); }
      if (e.key === 'ArrowLeft' && idx > 0) { idx--; render(); }
    });

    // lien direct vers le mode d'emploi : …/?guide=1 (ou ?guide=5 pour l'étape 5)
    const g = new URLSearchParams(location.search).get('guide');
    if (g) { setTimeout(() => open(Math.min(STEPS.length, Math.max(1, parseInt(g, 10) || 1)) - 1), 300); return; }

    // première visite : petite bulle qui propose le mode d'emploi
    if (!wasSeen()) {
      setTimeout(() => {
        if (wasSeen() || document.querySelector('.lightbox:not([hidden])')) return;
        const box = document.createElement('div');
        box.className = 'guide-welcome';
        box.setAttribute('role', 'dialog');
        const p = document.createElement('p'); p.textContent = L.welcomeQ;
        const yes = document.createElement('button'); yes.className = 'btn btn-accent'; yes.textContent = L.welcomeYes;
        const no = document.createElement('button'); no.className = 'btn'; no.textContent = L.welcomeNo;
        yes.addEventListener('click', () => { box.remove(); open(0); });
        no.addEventListener('click', () => { box.remove(); seen(); });
        box.append(p, yes, no);
        document.body.appendChild(box);
      }, 1500);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
