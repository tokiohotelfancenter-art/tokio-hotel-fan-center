/* ==========================================================
   LANGUES DU FAN CENTER
   Chaque texte du site existe en : français, anglais, allemand, espagnol.
   Pour corriger une traduction, modifie la bonne colonne ci-dessous.
   ========================================================== */
(function () {
  'use strict';

  const LANGS = {
    fr: { name: 'Français', flag: '🇫🇷', locale: 'fr-FR' },
    en: { name: 'English', flag: '🇬🇧', locale: 'en-GB' },
    de: { name: 'Deutsch', flag: '🇩🇪', locale: 'de-DE' },
    es: { name: 'Español', flag: '🇪🇸', locale: 'es-ES' }
  };

  //   clé : [français, anglais, allemand, espagnol]
  const T = {
    // fenêtre et menus
    winTitle: ['Tokio Hotel Fan Center v2.0 — édition 2007', 'Tokio Hotel Fan Center v2.0 — 2007 edition', 'Tokio Hotel Fan Center v2.0 — Ausgabe 2007', 'Tokio Hotel Fan Center v2.0 — edición 2007'],
    minimize: ['Réduire', 'Minimize', 'Minimieren', 'Minimizar'],
    maximize: ['Agrandir', 'Maximize', 'Maximieren', 'Maximizar'],
    restore: ['Restaurer', 'Restore', 'Wiederherstellen', 'Restaurar'],
    close: ['Fermer', 'Close', 'Schließen', 'Cerrar'],
    menuFile: ['Fichier', 'File', 'Datei', 'Archivo'],
    menuEdit: ['Édition', 'Edit', 'Bearbeiten', 'Edición'],
    menuView: ['Affichage', 'View', 'Ansicht', 'Ver'],
    menuSkins: ['Skins', 'Skins', 'Skins', 'Skins'],
    menuLang: ['Langues', 'Languages', 'Sprachen', 'Idiomas'],
    miHome: ['Accueil', 'Home', 'Startseite', 'Inicio'],
    miCloseWin: ['Fermer la fenêtre', 'Close window', 'Fenster schließen', 'Cerrar la ventana'],
    miClearGb: ["Vider mon livre d'or", 'Clear my guestbook', 'Mein Gästebuch leeren', 'Vaciar mi libro de visitas'],
    miMax: ['Agrandir / restaurer', 'Maximize / restore', 'Maximieren / wiederherstellen', 'Maximizar / restaurar'],
    miFull: ['Plein écran', 'Full screen', 'Vollbild', 'Pantalla completa'],
    miAbout: ['À propos…', 'About…', 'Über…', 'Acerca de…'],
    start: ['démarrer', 'start', 'Start', 'inicio'],
    about: ['À propos', 'About', 'Über', 'Acerca de'],

    // onglets
    tabHome: ['Accueil', 'Home', 'Startseite', 'Inicio'],
    tabPlayer: ['Lecteur', 'Player', 'Player', 'Reproductor'],
    tabGuestbook: ["Livre d'or", 'Guestbook', 'Gästebuch', 'Libro de visitas'],
    tabGallery: ['Galerie', 'Gallery', 'Galerie', 'Galería'],
    tabArchive: ['Archive', 'Archive', 'Archiv', 'Archivo'],
    tabFeed: ["Fil d'actu", 'News feed', 'Newsfeed', 'Noticias'],
    sections: ['Sections', 'Sections', 'Bereiche', 'Secciones'],

    // barre latérale, barre d'état
    bgTitle: ['Changer le fond', 'Change background', 'Hintergrund ändern', 'Cambiar el fondo'],
    bgMenu: ['🖼 Changer le fond…', '🖼 Change background…', '🖼 Hintergrund ändern…', '🖼 Cambiar el fondo…'],
    bgInfo: ['Choisis le fond de ton Fan Center. Il ne change que pour toi, sur cet appareil.', 'Pick your Fan Center background. It only changes for you, on this device.', 'Wähle deinen Hintergrund. Er ändert sich nur für dich, auf diesem Gerät.', 'Elige el fondo de tu Fan Center. Solo cambia para ti, en este dispositivo.'],
    bgDefault: ['Fond d’origine', 'Original', 'Original', 'Original'],
    bgNone: ['Fond uni', 'Plain', 'Einfarbig', 'Liso'],
    bgMine: ['＋ Ma photo', '＋ My photo', '＋ Mein Foto', '＋ Mi foto'],
    bgSaved: ['✔ Nouveau fond enregistré !', '✔ New background saved!', '✔ Neuer Hintergrund gespeichert!', '✔ ¡Nuevo fondo guardado!'],
    bgTooBig: ['Cette photo est trop lourde pour être gardée ici, essaie une autre.', 'This photo is too heavy to keep here, try another.', 'Dieses Foto ist zu groß, versuch ein anderes.', 'Esta foto pesa demasiado, prueba otra.'],
    yourVisits: ['Visites du site', 'Site visits', 'Besuche der Seite', 'Visitas del sitio'],
    statsVisitors: ['Visiteurs', 'Visitors', 'Besucher', 'Visitantes'],
    statsToday: ['Aujourd’hui', 'Today', 'Heute', 'Hoy'],
    visitorNo: ['Visiteur n°', 'Visitor no.', 'Besucher Nr.', 'Visitante n.º'],
    ready: ['Prêt', 'Ready', 'Bereit', 'Listo'],
    skin: ['Skin :', 'Skin:', 'Skin:', 'Skin:'],
    optimized: ['Optimisé pour 1024×768', 'Best viewed at 1024×768', 'Optimiert für 1024×768', 'Optimizado para 1024×768'],
    groupPhoto: ['Photo du groupe', 'Band photo', 'Bandfoto', 'Foto del grupo'],

    // accueil
    nextConcert: ['PROCHAIN CONCERT', 'NEXT SHOW', 'NÄCHSTES KONZERT', 'PRÓXIMO CONCIERTO'],
    countdown: ['COMPTE À REBOURS', 'COUNTDOWN', 'COUNTDOWN', 'CUENTA ATRÁS'],
    launchPlayer: ['▶ Lancer le lecteur', '▶ Open the player', '▶ Player starten', '▶ Abrir el reproductor'],
    unitD: ['j', 'd', 'T', 'd'],
    unitH: ['h', 'h', 'Std', 'h'],
    unitMin: ['min', 'min', 'Min', 'min'],
    unitS: ['s', 's', 'Sek', 's'],
    bigNight: ['C’est le grand soir !', "It's the big night!", 'Heute ist der große Abend!', '¡Es la gran noche!'],
    date: ['[DATE]', '[DATE]', '[DATUM]', '[FECHA]'],
    city: ['[VILLE]', '[CITY]', '[STADT]', '[CIUDAD]'],
    venue: ['[SALLE]', '[VENUE]', '[HALLE]', '[SALA]'],

    // lecteur
    track: ['PISTE', 'TRACK', 'TITEL', 'PISTA'],
    trackWord: ['Piste', 'Track', 'Titel', 'Pista'],
    trackPlaceholder: ['[TITRE DE LA PISTE {n}]', '[TRACK {n} TITLE]', '[TITEL {n}]', '[TÍTULO DE LA PISTA {n}]'],
    playing: ['► LECTURE', '► PLAYING', '► LÄUFT', '► SONANDO'],
    paused: ['❚❚ PAUSE', '❚❚ PAUSED', '❚❚ PAUSE', '❚❚ PAUSA'],
    play: ['Lecture', 'Play', 'Abspielen', 'Reproducir'],
    pause: ['Pause', 'Pause', 'Pause', 'Pausa'],
    prevTrack: ['Piste précédente', 'Previous track', 'Vorheriger Titel', 'Pista anterior'],
    nextTrack: ['Piste suivante', 'Next track', 'Nächster Titel', 'Pista siguiente'],
    position: ['Position dans la piste', 'Position in the track', 'Position im Titel', 'Posición en la pista'],
    volume: ['Volume', 'Volume', 'Lautstärke', 'Volumen'],
    playlist: ['Playlist', 'Playlist', 'Playlist', 'Lista'],
    plSearch: ['🔍 Rechercher une musique…', '🔍 Search a song…', '🔍 Song suchen…', '🔍 Buscar una canción…'],
    plSearchLabel: ['Rechercher une musique', 'Search a song', 'Song suchen', 'Buscar una canción'],
    plEmpty: ['Aucune musique trouvée', 'No song found', 'Kein Song gefunden', 'Ninguna canción encontrada'],
    videos: ['Vidéos', 'Videos', 'Videos', 'Vídeos'],
    nowPlaying: ['Lecture : {t}', 'Playing: {t}', 'Läuft: {t}', 'Sonando: {t}'],
    demoNote: ['Mode démo : ajoute un fichier MP3 à cette piste dans js/config.js pour entendre la musique.', 'Demo mode: add an MP3 file to this track in js/config.js to hear the music.', 'Demo-Modus: Füge diesem Titel in js/config.js eine MP3-Datei hinzu, um die Musik zu hören.', 'Modo demo: añade un archivo MP3 a esta pista en js/config.js para oír la música.'],
    cantPlay: ['Impossible de lire « {f} ». Vérifie le chemin du fichier. Lecture en mode démo.', 'Cannot play “{f}”. Check the file path. Playing in demo mode.', '„{f}“ kann nicht abgespielt werden. Prüfe den Dateipfad. Demo-Modus.', 'No se puede reproducir «{f}». Comprueba la ruta del archivo. Modo demo.'],
    notFound: ['Fichier introuvable : « {f} ». Lecture en mode démo.', 'File not found: “{f}”. Playing in demo mode.', 'Datei nicht gefunden: „{f}“. Demo-Modus.', 'Archivo no encontrado: «{f}». Modo demo.'],

    // vidéos
    videoN: ['Vidéo {n}', 'Video {n}', 'Video {n}', 'Vídeo {n}'],
    videoPh: ['[VIDÉO {n}]', '[VIDEO {n}]', '[VIDEO {n}]', '[VÍDEO {n}]'],
    watch: ['Regarder {t}', 'Watch {t}', '{t} ansehen', 'Ver {t}'],
    theVideo: ['la vidéo {n}', 'video {n}', 'Video {n}', 'el vídeo {n}'],
    pasteLink: ['Colle ici un lien YouTube', 'Paste a YouTube link here', 'YouTube-Link hier einfügen', 'Pega aquí un enlace de YouTube'],
    locked: ['Lien verrouillé', 'Locked link', 'Gesperrter Link', 'Enlace bloqueado'],
    videoAdded: ['Vidéo {n} ajoutée', 'Video {n} added', 'Video {n} hinzugefügt', 'Vídeo {n} añadido'],
    badLink: ['Lien YouTube non reconnu (vidéo {n})', 'YouTube link not recognised (video {n})', 'YouTube-Link nicht erkannt (Video {n})', 'Enlace de YouTube no reconocido (vídeo {n})'],
    page: ['Page {a} / {b}', 'Page {a} / {b}', 'Seite {a} / {b}', 'Página {a} / {b}'],
    prevPage: ['Page précédente', 'Previous page', 'Vorherige Seite', 'Página anterior'],
    nextPage: ['Page suivante', 'Next page', 'Nächste Seite', 'Página siguiente'],

    // livre d'or
    nickname: ['Pseudo', 'Nickname', 'Spitzname', 'Apodo'],
    yourMessage: ['Ton message', 'Your message', 'Deine Nachricht', 'Tu mensaje'],
    sign: ['✎ Signer', '✎ Sign', '✎ Eintragen', '✎ Firmar'],
    gbEmpty: ["Sois le premier fan à signer le livre d'or !", 'Be the first fan to sign the guestbook!', 'Sei der erste Fan im Gästebuch!', '¡Sé el primer fan en firmar el libro de visitas!'],
    gbWrite: ['Écris un message avant de signer.', 'Write a message before signing.', 'Schreib eine Nachricht, bevor du einträgst.', 'Escribe un mensaje antes de firmar.'],
    gbThanks: ['Merci, ton message est signé !', 'Thanks, your message is signed!', 'Danke, deine Nachricht ist eingetragen!', '¡Gracias, tu mensaje está firmado!'],
    gbAdded: ["Message ajouté au livre d'or", 'Message added to the guestbook', 'Nachricht zum Gästebuch hinzugefügt', 'Mensaje añadido al libro de visitas'],
    gbCleared: ["Livre d'or vidé", 'Guestbook cleared', 'Gästebuch geleert', 'Libro de visitas vaciado'],
    gbAlreadyEmpty: ["Ton livre d'or est déjà vide", 'Your guestbook is already empty', 'Dein Gästebuch ist schon leer', 'Tu libro de visitas ya está vacío'],
    gbConfirm: ["Effacer tous les messages du livre d'or enregistrés sur cet appareil ?", 'Delete all guestbook messages saved on this device?', 'Alle auf diesem Gerät gespeicherten Gästebuch-Nachrichten löschen?', '¿Borrar todos los mensajes del libro de visitas guardados en este dispositivo?'],
    verified: ['Compte vérifié', 'Verified account', 'Verifiziertes Konto', 'Cuenta verificada'],
    creatorOf: ['Créatrice de cette application', 'Creator of this app', 'Erstellerin dieser App', 'Creadora de esta app'],
    creatorClaim: ['Je suis la créatrice (badge vérifié)', 'I am the creator (verified badge)', 'Ich bin die Erstellerin (Verifiziert-Abzeichen)', 'Soy la creadora (insignia verificada)'],
    creatorUnclaim: ['Retirer mon badge de créatrice', 'Remove my creator badge', 'Mein Erstellerin-Abzeichen entfernen', 'Quitar mi insignia de creadora'],
    creatorOn: ['Badge vérifié ajouté sur ton profil ✓', 'Verified badge added to your profile ✓', 'Verifiziert-Abzeichen zu deinem Profil hinzugefügt ✓', 'Insignia verificada añadida a tu perfil ✓'],
    creatorOff: ['Badge de créatrice retiré', 'Creator badge removed', 'Erstellerin-Abzeichen entfernt', 'Insignia de creadora quitada'],
    block: ['Bloquer', 'Block', 'Blockieren', 'Bloquear'],
    unblock: ['Débloquer', 'Unblock', 'Entsperren', 'Desbloquear'],
    blockConfirm: ['Bloquer {a} ? Vous ne verrez plus vos posts, et l’amitié, l’abonnement et le chat seront supprimés.', 'Block {a}? You will no longer see each other’s posts, and friendship, follows and chat will be removed.', '{a} blockieren? Ihr seht eure Posts nicht mehr, Freundschaft, Abo und Chat werden entfernt.', '¿Bloquear a {a}? Dejaréis de ver vuestras publicaciones y se quitarán la amistad, el seguimiento y el chat.'],
    blockedMsg: ['{a} est bloqué·e', '{a} is blocked', '{a} ist blockiert', '{a} está bloqueado/a'],
    unblocked: ['Fan débloqué·e', 'User unblocked', 'Fan entsperrt', 'Fan desbloqueado/a'],
    eraseBtn: ['Supprimer toutes mes données', 'Delete all my data', 'Alle meine Daten löschen', 'Borrar todos mis datos'],
    eraseConfirm: ['Supprimer définitivement ton profil, tes posts, tes messages, tes amis et tes j’aime ? C’est irréversible.', 'Permanently delete your profile, posts, messages, friends and likes? This cannot be undone.', 'Profil, Posts, Nachrichten, Freunde und Likes endgültig löschen? Das kann nicht rückgängig gemacht werden.', '¿Borrar para siempre tu perfil, publicaciones, mensajes, amigos y me gusta? No se puede deshacer.'],
    erased: ['Toutes tes données ont été supprimées', 'All your data has been deleted', 'Alle deine Daten wurden gelöscht', 'Todos tus datos han sido borrados'],
    terms: ['Conditions d’utilisation', 'Terms of use', 'Nutzungsbedingungen', 'Condiciones de uso'],
    privacy: ['Confidentialité', 'Privacy', 'Datenschutz', 'Privacidad'],
    contactLbl: ['Contact', 'Contact', 'Kontakt', 'Contacto'],
    unofficial: ['Site de fan non officiel, sans lien avec le groupe ni son label.', 'Unofficial fan site, not affiliated with the band or its label.', 'Inoffizielle Fanseite, nicht mit der Band oder ihrem Label verbunden.', 'Sitio de fans no oficial, sin relación con el grupo ni su sello.'],
    termsTitle: ['Règles de la communauté', 'Community rules', 'Community-Regeln', 'Normas de la comunidad'],
    termsIntro: ['Avant de poster ou de discuter, tu dois accepter les règles :', 'Before posting or chatting, you must accept the rules:', 'Bevor du postest oder chattest, musst du die Regeln akzeptieren:', 'Antes de publicar o chatear, debes aceptar las normas:'],
    termsR1: ['Aucun contenu violent, sexuel, haineux, de harcèlement ou dangereux (sang, suicide, +18…).', 'No violent, sexual, hateful, harassing or dangerous content (blood, suicide, 18+…).', 'Keine gewalttätigen, sexuellen, hasserfüllten, belästigenden oder gefährlichen Inhalte (Blut, Suizid, 18+…).', 'Nada de contenido violento, sexual, de odio, acoso o peligroso (sangre, suicidio, +18…).'],
    termsR2: ['Aucune tolérance : les contenus signalés sont vérifiés et supprimés, et leurs auteurs peuvent être bannis.', 'Zero tolerance: reported content is reviewed and removed, and its authors may be banned.', 'Null Toleranz: Gemeldete Inhalte werden geprüft und entfernt, ihre Urheber können gesperrt werden.', 'Tolerancia cero: el contenido denunciado se revisa y elimina, y sus autores pueden ser expulsados.'],
    termsR3: ['Tu peux signaler un post (⚑) et bloquer n’importe quel fan depuis son profil.', 'You can report a post (⚑) and block any user from their profile.', 'Du kannst Posts melden (⚑) und jeden Fan über sein Profil blockieren.', 'Puedes denunciar una publicación (⚑) y bloquear a cualquier fan desde su perfil.'],
    termsRead: ['Lire les conditions d’utilisation', 'Read the terms of use', 'Nutzungsbedingungen lesen', 'Leer las condiciones de uso'],
    termsAccept: ['J’accepte', 'I accept', 'Ich akzeptiere', 'Acepto'],
    termsRefuse: ['Refuser', 'Decline', 'Ablehnen', 'Rechazar'],
    ytUnavailable: ['Ce clip n’est pas disponible sur YouTube pour le moment.', 'This clip is not available on YouTube right now.', 'Dieser Clip ist auf YouTube gerade nicht verfügbar.', 'Este videoclip no está disponible en YouTube ahora mismo.'],
    loginTitle: ['Mon compte sur mes autres appareils', 'My account on my other devices', 'Mein Konto auf anderen Geräten', 'Mi cuenta en otros dispositivos'],
    loginInfo: ['Ton code de connexion te permet de retrouver ton profil (posts, amis, badge…) sur ton téléphone, ta tablette ou un autre ordinateur. Ne le donne à personne : c’est ton mot de passe.', 'Your login code lets you get your profile back (posts, friends, badge…) on your phone, tablet or another computer. Never share it: it is your password.', 'Mit deinem Anmeldecode findest du dein Profil (Posts, Freunde, Abzeichen…) auf Handy, Tablet oder einem anderen Computer wieder. Gib ihn niemandem: Er ist dein Passwort.', 'Tu código de acceso te permite recuperar tu perfil (publicaciones, amigos, insignia…) en tu móvil, tableta u otro ordenador. No se lo des a nadie: es tu contraseña.'],
    loginShow: ['Afficher', 'Show', 'Anzeigen', 'Mostrar'],
    loginHide: ['Cacher', 'Hide', 'Verbergen', 'Ocultar'],
    loginCopy: ['Copier', 'Copy', 'Kopieren', 'Copiar'],
    loginCopied: ['Code copié — colle-le sur ton autre appareil', 'Code copied — paste it on your other device', 'Code kopiert – füge ihn auf deinem anderen Gerät ein', 'Código copiado: pégalo en tu otro dispositivo'],
    loginInputLabel: ['Déjà un compte ? Colle ici le code de ton autre appareil :', 'Already have an account? Paste the code from your other device:', 'Schon ein Konto? Füge hier den Code deines anderen Geräts ein:', '¿Ya tienes cuenta? Pega aquí el código de tu otro dispositivo:'],
    loginGo: ['Me connecter', 'Log in', 'Anmelden', 'Iniciar sesión'],
    loginOk: ['✔ Connecté·e au compte {n} ! La page se recharge…', '✔ Logged in as {n}! Reloading…', '✔ Angemeldet als {n}! Seite lädt neu…', '✔ ¡Conectado/a como {n}! Recargando…'],
    loginStoreFail: ['Ton navigateur bloque l’enregistrement (navigation privée ?). Ouvre le site dans un onglet normal.', 'Your browser blocks saving (private mode?). Open the site in a normal tab.', 'Dein Browser blockiert das Speichern (privater Modus?). Öffne die Seite in einem normalen Tab.', 'Tu navegador bloquea el guardado (¿modo privado?). Abre el sitio en una pestaña normal.'],
    loginNet: ['Impossible de joindre le serveur ({e}). Vérifie que ton PC est allumé et sur le même Wi-Fi.', 'Cannot reach the server ({e}). Check that your PC is on and on the same Wi-Fi.', 'Server nicht erreichbar ({e}). Ist dein PC an und im selben WLAN?', 'No se puede conectar al servidor ({e}). Comprueba que tu PC esté encendido y en el mismo Wi-Fi.'],
    // compte : identifiant + mot de passe
    authTitle: ['Mon compte', 'My account', 'Mein Konto', 'Mi cuenta'],
    authMenu: ['👤 Mon compte', '👤 My account', '👤 Mein Konto', '👤 Mi cuenta'],
    authProfBtn: ['🔐 Mon compte : identifiant et mot de passe', '🔐 My account: username and password', '🔐 Mein Konto: Benutzername und Passwort', '🔐 Mi cuenta: usuario y contraseña'],
    authLoginBtn: ['Se connecter', 'Log in', 'Anmelden', 'Iniciar sesión'],
    authTabLogin: ['Se connecter', 'Log in', 'Anmelden', 'Iniciar sesión'],
    authTabRegister: ['S’inscrire', 'Sign up', 'Registrieren', 'Registrarse'],
    authTabPassword: ['Mot de passe', 'Password', 'Passwort', 'Contraseña'],
    authUser: ['Pseudo', 'Username', 'Benutzername', 'Usuario'],
    authPass: ['Mot de passe', 'Password', 'Passwort', 'Contraseña'],
    authPass2: ['Confirme le mot de passe', 'Confirm password', 'Passwort bestätigen', 'Confirma la contraseña'],
    authOld: ['Mot de passe actuel', 'Current password', 'Aktuelles Passwort', 'Contraseña actual'],
    authNew: ['Nouveau mot de passe', 'New password', 'Neues Passwort', 'Nueva contraseña'],
    authLoginInfo: ['Déjà inscrit·e ? Mets ton pseudo et ton mot de passe pour retrouver tes posts, likes, amis et messages.', 'Already have an account? Log in to get your posts, likes, friends and messages on this device.', 'Schon ein Konto? Melde dich an, um deine Posts, Likes, Freunde und Nachrichten auf diesem Gerät zu sehen.', '¿Ya tienes cuenta? Inicia sesión para recuperar tus posts, likes, amigos y mensajes en este dispositivo.'],
    authRegInfo: ['Choisis ton pseudo et un mot de passe. Tout ce que tu postes, likes et écris est gardé sur ton compte : tu le retrouves à chaque connexion, sur n’importe quel appareil. Si tu as déjà posté ici, tu gardes tout.', 'Choose a username and a password. Everything you post, like and write stays on your account: you’ll find it every time you log in, on any device. If you already posted here, you keep everything.', 'Wähle einen Namen und ein Passwort. Alles, was du postest, likest und schreibst, bleibt in deinem Konto – auf jedem Gerät. Wenn du hier schon gepostet hast, bleibt alles erhalten.', 'Elige un usuario y una contraseña. Todo lo que publiques, des like y escribas se guarda en tu cuenta: lo encontrarás cada vez que entres, en cualquier dispositivo. Si ya publicaste aquí, lo conservas todo.'],
    authRegInfoOld: ['Choisis un identifiant et un mot de passe pour ton compte actuel : tu gardes tout (posts, likes, amis, messages) et tu pourras te reconnecter depuis n’importe quel téléphone, tablette ou ordinateur.', 'Choose a username and password for your current account: you keep everything (posts, likes, friends, messages) and can log in from any phone, tablet or computer.', 'Wähle Benutzername und Passwort für dein aktuelles Konto: alles bleibt erhalten und du kannst dich von jedem Gerät aus anmelden.', 'Elige usuario y contraseña para tu cuenta actual: conservas todo y podrás entrar desde cualquier móvil, tableta u ordenador.'],
    authUserRule: ['Pseudo : 3 à 20 caractères (lettres, chiffres, . _ -), sans espace.', 'Username: 3 to 20 characters (letters, numbers, . _ -), no spaces.', 'Benutzername: 3 bis 20 Zeichen (Buchstaben, Zahlen, . _ -), ohne Leerzeichen.', 'Usuario: de 3 a 20 caracteres (letras, números, . _ -), sin espacios.'],
    authPassRule: ['Mot de passe : au moins 6 caractères. N’utilise pas le même que pour tes autres sites.', 'Password: at least 6 characters. Don’t reuse a password from other sites.', 'Passwort: mindestens 6 Zeichen. Nicht dasselbe wie auf anderen Seiten verwenden.', 'Contraseña: al menos 6 caracteres. No uses la misma que en otros sitios.'],
    authLoginGo: ['Se connecter', 'Log in', 'Anmelden', 'Entrar'],
    authRegGo: ['M’inscrire', 'Sign up', 'Registrieren', 'Registrarme'],
    authNeeded: ['Inscris-toi (pseudo + mot de passe) pour poster, liker et chatter.', 'Sign up (username + password) to post, like and chat.', 'Registriere dich (Name + Passwort), um zu posten, zu liken und zu chatten.', 'Regístrate (usuario + contraseña) para publicar, dar like y chatear.'],
    authPassGo: ['Changer mon mot de passe', 'Change my password', 'Passwort ändern', 'Cambiar mi contraseña'],
    authLogout: ['Se déconnecter', 'Log out', 'Abmelden', 'Cerrar sesión'],
    authAs: ['✔ Connecté·e en tant que @{u}. Tu peux te reconnecter partout avec ton identifiant et ton mot de passe.', '✔ Logged in as @{u}. You can log in anywhere with your username and password.', '✔ Angemeldet als @{u}. Du kannst dich überall mit Benutzername und Passwort anmelden.', '✔ Conectado/a como @{u}. Puedes entrar desde cualquier lugar con tu usuario y contraseña.'],
    authNone: ['Inscris-toi avec ton pseudo pour poster, liker et chatter. Déjà inscrit·e ? Clique sur « Se connecter ».', '⚠ Your account has no username or password yet: if you change device or clear your browser, you may lose it.', '⚠ Dein Konto hat noch keinen Benutzernamen und kein Passwort: bei Gerätewechsel oder gelöschtem Browser kann es verloren gehen.', '⚠ Tu cuenta aún no tiene usuario ni contraseña: si cambias de dispositivo o borras el navegador, podrías perderla.'],
    authFill: ['Remplis l’identifiant et le mot de passe.', 'Enter your username and password.', 'Gib Benutzername und Passwort ein.', 'Escribe tu usuario y contraseña.'],
    authMismatch: ['Les deux mots de passe ne sont pas identiques.', 'The passwords don’t match.', 'Die Passwörter stimmen nicht überein.', 'Las contraseñas no coinciden.'],
    authBadLogin: ['Pseudo ou mot de passe incorrect.', 'Wrong username or password.', 'Benutzername oder Passwort falsch.', 'Usuario o contraseña incorrectos.'],
    authTooMany: ['Trop d’essais. Réessaie dans 15 minutes.', 'Too many attempts. Try again in 15 minutes.', 'Zu viele Versuche. Versuch es in 15 Minuten erneut.', 'Demasiados intentos. Inténtalo en 15 minutos.'],
    authTaken: ['Ce pseudo est déjà pris, choisis-en un autre.', 'This username is taken, choose another one.', 'Dieser Benutzername ist vergeben.', 'Ese usuario ya existe, elige otro.'],
    authBadOld: ['Le mot de passe actuel est incorrect.', 'Current password is wrong.', 'Das aktuelle Passwort ist falsch.', 'La contraseña actual es incorrecta.'],
    authAlready: ['Ton compte a déjà un identifiant.', 'Your account already has a username.', 'Dein Konto hat schon einen Benutzernamen.', 'Tu cuenta ya tiene usuario.'],
    authNoAccount: ['Crée d’abord tes identifiants.', 'Create your login first.', 'Erstelle zuerst deine Zugangsdaten.', 'Primero crea tus datos de acceso.'],
    authCreated: ['✔ Bienvenue @{u} ! Tu es inscrit·e. Retiens bien ton mot de passe pour te reconnecter.', '✔ Done! Your username is @{u}. Remember your password.', '✔ Fertig! Dein Benutzername ist @{u}. Merk dir dein Passwort.', '✔ ¡Listo! Tu usuario es @{u}. Recuerda tu contraseña.'],
    authPassChanged: ['✔ Mot de passe changé.', '✔ Password changed.', '✔ Passwort geändert.', '✔ Contraseña cambiada.'],
    authLogoutConfirm: ['Se déconnecter de @{u} sur cet appareil ? Tu pourras revenir avec ton identifiant et ton mot de passe.', 'Log out of @{u} on this device? You can come back with your username and password.', 'Von @{u} auf diesem Gerät abmelden? Du kannst dich mit Benutzername und Passwort wieder anmelden.', '¿Cerrar sesión de @{u} en este dispositivo? Podrás volver con tu usuario y contraseña.'],
    loginBad: ['Ce code n’est pas valide.', 'This code is not valid.', 'Dieser Code ist ungültig.', 'Este código no es válido.'],
    loginSame: ['Tu es déjà connecté·e avec ce code.', 'You are already logged in with this code.', 'Du bist mit diesem Code schon angemeldet.', 'Ya has iniciado sesión con este código.'],
    loginUnknown: ['Aucun compte trouvé avec ce code.', 'No account found with this code.', 'Kein Konto mit diesem Code gefunden.', 'No se encontró ninguna cuenta con este código.'],
    loginConfirm: ['Te connecter à ce compte ? Le profil actuel de cet appareil ne sera plus utilisé ici.', 'Log in to this account? This device’s current profile will no longer be used here.', 'Mit diesem Konto anmelden? Das aktuelle Profil dieses Geräts wird hier nicht mehr verwendet.', '¿Iniciar sesión con esta cuenta? El perfil actual de este dispositivo dejará de usarse aquí.'],
    concertEdit: ['modifier', 'edit', 'ändern', 'editar'],
    concertTitle: ['Mon prochain concert', 'My next concert', 'Mein nächstes Konzert', 'Mi próximo concierto'],
    concertDateLbl: ['Date et heure', 'Date and time', 'Datum und Uhrzeit', 'Fecha y hora'],
    concertCityLbl: ['Ville', 'City', 'Stadt', 'Ciudad'],
    concertHallLbl: ['Salle', 'Venue', 'Halle', 'Sala'],
    concertPrivate: ['🔒 Visible seulement par toi, sur cet appareil.', '🔒 Only visible to you, on this device.', '🔒 Nur für dich sichtbar, auf diesem Gerät.', '🔒 Solo visible para ti, en este dispositivo.'],
    concertSave: ['Enregistrer', 'Save', 'Speichern', 'Guardar'],
    concertClear: ['Effacer', 'Clear', 'Löschen', 'Borrar'],
    concertSaved: ['Concert enregistré — le compte à rebours est lancé !', 'Concert saved — the countdown has started!', 'Konzert gespeichert – der Countdown läuft!', 'Concierto guardado: ¡la cuenta atrás ha empezado!'],
    modOpenLocalhost: ['Ouvre le site par http://localhost:8000 (pas en double-cliquant sur le fichier) pour utiliser la modération.', 'Open the site via http://localhost:8000 (not by double-clicking the file) to use moderation.', 'Öffne die Seite über http://localhost:8000 (nicht per Doppelklick auf die Datei), um die Moderation zu nutzen.', 'Abre el sitio con http://localhost:8000 (no con doble clic en el archivo) para usar la moderación.'],
    modNoServer: ['Le serveur ne répond pas. Relance-le, puis réessaie.', 'The server is not responding. Restart it, then try again.', 'Der Server antwortet nicht. Starte ihn neu und versuche es erneut.', 'El servidor no responde. Reinícialo y vuelve a intentarlo.'],
    gbDelete: ['Retirer ma signature', 'Remove my signature', 'Meinen Eintrag entfernen', 'Quitar mi firma'],
    gbDeleteConfirm: ['Retirer ce message du livre d’or ?', 'Remove this message from the guestbook?', 'Diese Nachricht aus dem Gästebuch entfernen?', '¿Quitar este mensaje del libro de visitas?'],
    gbDeleted: ['Signature retirée du livre d’or', 'Signature removed from the guestbook', 'Eintrag aus dem Gästebuch entfernt', 'Firma quitada del libro de visitas'],
    anon: ['Fan anonyme', 'Anonymous fan', 'Anonymer Fan', 'Fan anónimo'],

    // galerie
    photo: ['Photo', 'Photo', 'Foto', 'Foto'],
    photoPh: ['[PHOTO {n}]', '[PHOTO {n}]', '[FOTO {n}]', '[FOTO {n}]'],
    photoN: ['Photo {n}', 'Photo {n}', 'Foto {n}', 'Foto {n}'],
    enlarge: ['Agrandir : {t}', 'Enlarge: {t}', 'Vergrößern: {t}', 'Ampliar: {t}'],
    prevPhoto: ['Photo précédente', 'Previous photo', 'Vorheriges Foto', 'Foto anterior'],
    nextPhoto: ['Photo suivante', 'Next photo', 'Nächstes Foto', 'Foto siguiente'],

    // fil d'actu
    myPhoto: ['Ma photo de profil', 'My profile picture', 'Mein Profilbild', 'Mi foto de perfil'],
    changePhoto: ['🖼 Changer la photo de profil', '🖼 Change profile picture', '🖼 Profilbild ändern', '🖼 Cambiar la foto de perfil'],
    removePhoto: ['✕ Retirer la photo', '✕ Remove picture', '✕ Bild entfernen', '✕ Quitar la foto'],
    seeMyProfile: ['👤 Voir mon profil', '👤 View my profile', '👤 Mein Profil ansehen', '👤 Ver mi perfil'],
    yourNick: ['Ton pseudo', 'Your nickname', 'Dein Spitzname', 'Tu apodo'],
    yourPost: ['Ton post', 'Your post', 'Dein Post', 'Tu publicación'],
    composePh: ['Quoi de neuf ? Une pensée, une note… Identifie un fan avec @pseudo', "What's new? A thought, a note… Tag a fan with @nickname", 'Was gibt’s Neues? Ein Gedanke, eine Notiz… Markiere einen Fan mit @name', '¿Qué hay de nuevo? Una idea, una nota… Etiqueta a un fan con @apodo'],
    postBtn: ['✎ Poster', '✎ Post', '✎ Posten', '✎ Publicar'],
    feedEmpty: ['Aucun post pour l’instant. Écris le premier !', 'No posts yet. Write the first one!', 'Noch keine Posts. Schreib den ersten!', 'Aún no hay publicaciones. ¡Escribe la primera!'],
    reposted: ['⟲ {a} a reposté', '⟲ {a} reposted', '⟲ {a} hat geteilt', '⟲ {a} lo ha compartido'],
    taggedYou: ['★ Tu es identifié·e dans ce post', "★ You're tagged in this post", '★ Du wurdest in diesem Post markiert', '★ Te han etiquetado en esta publicación'],
    justNow: ["à l'instant", 'just now', 'gerade eben', 'ahora mismo'],
    minAgo: ['il y a {n} min', '{n} min ago', 'vor {n} Min', 'hace {n} min'],
    hAgo: ['il y a {n} h', '{n} h ago', 'vor {n} Std', 'hace {n} h'],
    like: ['Aimer', 'Like', 'Gefällt mir', 'Me gusta'],
    unlike: ['Ne plus aimer', 'Unlike', 'Gefällt mir nicht mehr', 'Ya no me gusta'],
    dislike: ['Je n’aime pas', 'Dislike', 'Gefällt mir nicht', 'No me gusta'],
    undislike: ['Retirer mon « je n’aime pas »', 'Remove dislike', '„Gefällt mir nicht“ entfernen', 'Quitar mi «no me gusta»'],
    repost: ['Reposter', 'Repost', 'Teilen', 'Compartir'],
    unrepost: ['Annuler le repost', 'Undo repost', 'Teilen rückgängig', 'Deshacer compartir'],
    share: ['Partager', 'Share', 'Weiterleiten', 'Enviar'],
    deleteMine: ['Supprimer mon post', 'Delete my post', 'Meinen Post löschen', 'Borrar mi publicación'],
    deleteConfirm: ['Supprimer ce post ?', 'Delete this post?', 'Diesen Post löschen?', '¿Borrar esta publicación?'],
    deleted: ['Post supprimé', 'Post deleted', 'Post gelöscht', 'Publicación borrada'],
    repostDone: ['Republié ! Visible sur ton profil', 'Reposted! It shows on your profile', 'Geteilt! Sichtbar in deinem Profil', '¡Compartido! Aparece en tu perfil'],
    repostUndone: ['Repost annulé', 'Repost undone', 'Teilen rückgängig gemacht', 'Compartir deshecho'],
    loadFail: ['Impossible de charger le fil : {e}', 'Could not load the feed: {e}', 'Feed konnte nicht geladen werden: {e}', 'No se pudo cargar el feed: {e}'],
    shareText: ['{a} sur le Fan Center : « {t} »', '{a} on the Fan Center: “{t}”', '{a} im Fan Center: „{t}“', '{a} en el Fan Center: «{t}»'],
    linkCopied: ['Lien du post copié !', 'Post link copied!', 'Link zum Post kopiert!', '¡Enlace copiado!'],
    linkCopiedHint: ['Lien du post copié, colle-le où tu veux.', 'Post link copied, paste it wherever you like.', 'Link kopiert, füge ihn ein, wo du willst.', 'Enlace copiado, pégalo donde quieras.'],
    copyLink: ['Copie ce lien pour partager le post :', 'Copy this link to share the post:', 'Kopiere diesen Link, um den Post zu teilen:', 'Copia este enlace para compartir la publicación:'],
    writeFirst: ['Écris quelque chose avant de poster.', 'Write something before posting.', 'Schreib etwas, bevor du postest.', 'Escribe algo antes de publicar.'],
    pickNick: ['Choisis un pseudo pour que les autres sachent qui poste.', 'Pick a nickname so others know who is posting.', 'Wähle einen Spitznamen, damit andere wissen, wer postet.', 'Elige un apodo para que los demás sepan quién publica.'],
    posted: ['Posté !', 'Posted!', 'Gepostet!', '¡Publicado!'],
    postedStatus: ["Post publié sur le fil d'actu", 'Post published on the news feed', 'Post im Newsfeed veröffentlicht', 'Publicación añadida a las noticias'],
    feedShared: ['● Fil partagé : tous les fans connectés voient tes posts.', '● Shared feed: every connected fan sees your posts.', '● Geteilter Feed: Alle verbundenen Fans sehen deine Posts.', '● Feed compartido: todos los fans conectados ven tus publicaciones.'],
    feedLocal: ['○ Mode local : tes posts restent sur cet ordinateur. Lance « node server.js » pour un fil partagé.', '○ Local mode: your posts stay on this computer. Run “node server.js” for a shared feed.', '○ Lokaler Modus: Deine Posts bleiben auf diesem Computer. Starte „node server.js“ für einen geteilten Feed.', '○ Modo local: tus publicaciones se quedan en este ordenador. Ejecuta «node server.js» para un feed compartido.'],
    viewProfile: ['Voir le profil de {a}', "View {a}'s profile", 'Profil von {a} ansehen', 'Ver el perfil de {a}'],
    pickImage: ['Choisis une image (JPG, PNG…).', 'Pick an image (JPG, PNG…).', 'Wähle ein Bild (JPG, PNG…).', 'Elige una imagen (JPG, PNG…).'],
    unreadable: ["Cette image n'est pas lisible par le navigateur (essaie une photo en JPG ou PNG).", "The browser can't read this image (try a JPG or PNG photo).", 'Der Browser kann dieses Bild nicht lesen (versuch ein JPG- oder PNG-Foto).', 'El navegador no puede leer esta imagen (prueba con una foto JPG o PNG).'],
    photoChanged: ['Photo de profil changée !', 'Profile picture changed!', 'Profilbild geändert!', '¡Foto de perfil cambiada!'],
    photoRemoved: ['Photo retirée', 'Picture removed', 'Bild entfernt', 'Foto quitada'],
    profileSaveFail: ["Impossible d'enregistrer le profil dans ce navigateur.", "Couldn't save the profile in this browser.", 'Profil konnte in diesem Browser nicht gespeichert werden.', 'No se pudo guardar el perfil en este navegador.'],

    newPost: ['Nouveau post', 'New post', 'Neuer Post', 'Nueva publicación'],
    sortRecent: ['🕒 Récents', '🕒 Latest', '🕒 Neueste', '🕒 Recientes'],
    sortTop: ['🔥 Tendances', '🔥 Trending', '🔥 Trends', '🔥 Tendencias'],
    sortLabel: ['Tri', 'Sort', 'Sortierung', 'Orden'],
    hot: ['🔥 En vogue', '🔥 Trending', '🔥 Angesagt', '🔥 Popular'],
    likesReceived: ['{n} ♥ reçus', '{n} ♥ received', '{n} ♥ erhalten', '{n} ♥ recibidos'],
    repostMenuRepost: ['⟲ Republier', '⟲ Repost', '⟲ Teilen', '⟲ Compartir'],
    repostMenuUndo: ['⟲ Annuler le repost', '⟲ Undo repost', '⟲ Teilen rückgängig', '⟲ Deshacer compartir'],
    repostMenuQuote: ['✎ Citer avec un commentaire', '✎ Quote with a comment', '✎ Mit Kommentar zitieren', '✎ Citar con un comentario'],
    quoting: ['Tu cites {a} :', 'Quoting {a}:', 'Du zitierst {a}:', 'Citas a {a}:'],
    cancelQuote: ['Annuler la citation', 'Cancel quote', 'Zitat abbrechen', 'Cancelar la cita'],
    quotePh: ['Ajoute ton commentaire…', 'Add your comment…', 'Füge deinen Kommentar hinzu…', 'Añade tu comentario…'],
    quoteGone: ['Ce post a été supprimé.', 'This post was deleted.', 'Dieser Post wurde gelöscht.', 'Esta publicación fue borrada.'],
    inReplyTo: ['↳ En réponse à {a}', '↳ Replying to {a}', '↳ Antwort an {a}', '↳ En respuesta a {a}'],
    repostsTitle: ['Republications', 'Reposts', 'Geteilte Posts', 'Publicaciones compartidas'],
    noReposts: ['Aucune republication pour le moment.', 'No reposts yet.', 'Noch nichts geteilt.', 'Aún no ha compartido nada.'],
    nReposts: ['{n} republication(s)', '{n} repost(s)', '{n} geteilt', '{n} compartida(s)'],
    miDark: ['🌙 Mode sombre', '🌙 Dark mode', '🌙 Dunkler Modus', '🌙 Modo oscuro'],
    miLight: ['☀ Mode clair', '☀ Light mode', '☀ Heller Modus', '☀ Modo claro'],
    tabChat: ['Chat', 'Chat', 'Chat', 'Chat'],
    // jeu de rythme
    tabGame: ['Jeu', 'Game', 'Spiel', 'Juego'],
    gameIntro: ['Monte sur scène avec le groupe ! Choisis ton rôle, ta chanson, puis appuie sur les flèches au bon moment.', 'Get on stage with the band! Pick your role and a song, then hit the arrows on time.', 'Geh mit der Band auf die Bühne! Wähle deine Rolle und einen Song und triff die Pfeile im Takt.', '¡Sube al escenario con la banda! Elige tu papel y una canción, y pulsa las flechas a tiempo.'],
    gamePick: ['Ton rôle', 'Your role', 'Deine Rolle', 'Tu papel'],
    gameSong: ['Chanson', 'Song', 'Song', 'Canción'],
    gameDiff: ['Difficulté', 'Difficulty', 'Schwierigkeit', 'Dificultad'],
    gameEasy: ['Facile', 'Easy', 'Leicht', 'Fácil'],
    gameNormal: ['Normal', 'Normal', 'Normal', 'Normal'],
    gameHard: ['Difficile', 'Hard', 'Schwer', 'Difícil'],
    gamePlay: ['▶ Jouer', '▶ Play', '▶ Spielen', '▶ Jugar'],
    gameRoleVoice: ['Chant', 'Vocals', 'Gesang', 'Voz'],
    gameRoleGuitar: ['Guitare', 'Guitar', 'Gitarre', 'Guitarra'],
    gameRoleBass: ['Basse', 'Bass', 'Bass', 'Bajo'],
    gameRoleDrums: ['Batterie', 'Drums', 'Schlagzeug', 'Batería'],
    gameKeys: ['Clavier : ← ↓ ↑ → (ou D F J K) · Échap = pause · Sur téléphone : touche les boutons sous la scène', 'Keyboard: ← ↓ ↑ → (or D F J K) · Esc = pause · On a phone: tap the buttons under the stage', 'Tastatur: ← ↓ ↑ → (oder D F J K) · Esc = Pause · Am Handy: tippe auf die Knöpfe unter der Bühne', 'Teclado: ← ↓ ↑ → (o D F J K) · Esc = pausa · En el móvil: toca los botones bajo el escenario'],
    gameNote: ['Jeu de fan non officiel · musiques originales composées pour le Fan Center', 'Unofficial fan game · original music made for the Fan Center', 'Inoffizielles Fan-Spiel · eigene Musik für das Fan Center', 'Juego de fans no oficial · música original creada para el Fan Center'],
    gameYou: ['TOI', 'YOU', 'DU', 'TÚ'],
    gamePerfect: ['PARFAIT !', 'PERFECT!', 'PERFEKT!', '¡PERFECTO!'],
    gameGreat: ['SUPER !', 'GREAT!', 'SUPER!', '¡GENIAL!'],
    gameGood: ['BIEN', 'GOOD', 'GUT', 'BIEN'],
    gameMiss: ['RATÉ', 'MISS', 'DANEBEN', 'FALLO'],
    gameGo: ['GO !', 'GO!', 'LOS!', '¡YA!'],
    gameCrowd: ['PUBLIC', 'CROWD', 'PUBLIKUM', 'PÚBLICO'],
    gameScore: ['Score', 'Score', 'Punkte', 'Puntos'],
    gameBest: ['Record', 'Best', 'Rekord', 'Récord'],
    gameAcc: ['Précision', 'Accuracy', 'Genauigkeit', 'Precisión'],
    gameMaxCombo: ['Meilleur combo', 'Best combo', 'Beste Combo', 'Mejor combo'],
    gameWin: ['Concert réussi !', 'Great show!', 'Tolles Konzert!', '¡Concierto genial!'],
    gameFail: ['Le public est parti…', 'The crowd left…', 'Das Publikum ist gegangen…', 'El público se fue…'],
    gameNewBest: ['★ Nouveau record ! ★', '★ New best! ★', '★ Neuer Rekord! ★', '★ ¡Nuevo récord! ★'],
    gameLoading: ['⏳ Le jeu écoute la chanson…', '⏳ Listening to the song…', '⏳ Das Spiel hört sich den Song an…', '⏳ El juego escucha la canción…'],
    gameRealTag: ['🎤 vraie chanson · ton ordi', '🎤 real song · your computer', '🎤 echter Song · dein Computer', '🎤 canción real · tu ordenador'],
    gameMp3Missing: ['Le fichier MP3 de cette chanson est introuvable sur ton ordinateur.', 'This song’s MP3 file was not found on your computer.', 'Die MP3-Datei dieses Songs wurde nicht gefunden.', 'No se encontró el MP3 de esta canción.'],
    gameMode: ['Mode', 'Mode', 'Modus', 'Modo'],
    gameModeClassic: ['Classique', 'Classic', 'Klassisch', 'Clásico'],
    gameModeClassicInfo: ['les flèches descendent', 'arrows fall down', 'Pfeile fallen', 'las flechas bajan'],
    gameModeDuel: ['Duel ⚔', 'Duel ⚔', 'Duell ⚔', 'Duelo ⚔'],
    gameModeDuelInfo: ['contre un membre, chacun son tour', 'vs a band member, taking turns', 'gegen ein Bandmitglied, abwechselnd', 'contra un miembro, por turnos'],
    gameRival: ['RIVAL', 'RIVAL', 'RIVALE', 'RIVAL'],
    gameYourTurn: ['À TOI !', 'YOUR TURN!', 'DU BIST DRAN!', '¡TU TURNO!'],
    gameRivalTurn: ['AU RIVAL', 'RIVAL’S TURN', 'RIVALE IST DRAN', 'TURNO DEL RIVAL'],
    gameHeld: ['TENU !', 'HELD!', 'GEHALTEN!', '¡AGUANTADO!'],
    gameDropped: ['LÂCHÉ…', 'LET GO…', 'LOSGELASSEN…', 'SOLTADO…'],
    gameChallenge: ['Défier un ami en ligne', 'Challenge a friend online', 'Freund online herausfordern', 'Retar a un amigo en línea'],
    gameChallengeWho: ['Qui veux-tu défier sur « {s} » ?', 'Who do you want to challenge on “{s}”?', 'Wen willst du bei „{s}“ herausfordern?', '¿A quién retas en «{s}»?'],
    gameWaiting: ['En attente de {a}…', 'Waiting for {a}…', 'Warte auf {a}…', 'Esperando a {a}…'],
    gameDeclined: ['{a} n’a pas accepté le duel.', '{a} didn’t accept the duel.', '{a} hat das Duell nicht angenommen.', '{a} no aceptó el duelo.'],
    gameInvited: ['{a} te défie !', '{a} challenges you!', '{a} fordert dich heraus!', '¡{a} te reta!'],
    gameAccept: ['Accepter', 'Accept', 'Annehmen', 'Aceptar'],
    gameRefuse: ['Refuser', 'Decline', 'Ablehnen', 'Rechazar'],
    gameOnlineNoMp3: ['Pour un duel en ligne, choisis une chanson du jeu (les vraies chansons MP3 ne marchent que sur ton ordi).', 'For an online duel, pick a game song (real MP3 songs only work on your computer).', 'Für ein Online-Duell wähle einen Spiel-Song (MP3s gehen nur auf deinem Computer).', 'Para un duelo en línea, elige una canción del juego (los MP3 solo van en tu ordenador).'],
    gameOnlineNoFriends: ['Ajoute d’abord des amis (Fil d’actu > leur profil > Ajouter en ami).', 'Add friends first (Feed > their profile > Add friend).', 'Füge zuerst Freunde hinzu.', 'Primero añade amigos.'],
    gameOnlineNeedServer: ['Le duel en ligne a besoin du serveur.', 'Online duels need the server.', 'Online-Duelle brauchen den Server.', 'Los duelos en línea necesitan el servidor.'],
    gameVsStart: ['⚔ Duel contre {a} — début dans {n} s', '⚔ Duel vs {a} — starts in {n} s', '⚔ Duell gegen {a} — Start in {n} s', '⚔ Duelo contra {a} — empieza en {n} s'],
    gameVsWait: ['En attente du score de {a}…', 'Waiting for {a}’s score…', 'Warte auf {a}s Punkte…', 'Esperando la puntuación de {a}…'],
    gameVsWin: ['Tu as battu {a} !', 'You beat {a}!', 'Du hast {a} besiegt!', '¡Le ganaste a {a}!'],
    gameVsLose: ['{a} a gagné cette fois…', '{a} won this time…', '{a} hat diesmal gewonnen…', '{a} ganó esta vez…'],
    gameVsTie: ['Égalité !', 'It’s a tie!', 'Unentschieden!', '¡Empate!'],
    gameStop: ['■ Arrêter', '■ Stop', '■ Beenden', '■ Parar'],
    gamePaused: ['Pause', 'Paused', 'Pause', 'Pausa'],
    gameResume: ['▶ Reprendre', '▶ Resume', '▶ Weiter', '▶ Seguir'],
    gameRetry: ['↻ Rejouer', '↻ Play again', '↻ Nochmal', '↻ Otra vez'],
    gameMenu: ['☰ Changer de rôle / chanson', '☰ Change role / song', '☰ Rolle / Song ändern', '☰ Cambiar papel / canción'],
    gameNoAudio: ['Ton navigateur ne peut pas jouer le son du jeu.', 'Your browser cannot play the game sound.', 'Dein Browser kann den Spielton nicht abspielen.', 'Tu navegador no puede reproducir el sonido del juego.'],
    chatReq: ["Demandes d'ami", 'Friend requests', 'Freundschaftsanfragen', 'Solicitudes de amistad'],
    chatFriends: ['Amis', 'Friends', 'Freunde', 'Amigos'],
    chatNoReq: ['Aucune demande.', 'No requests.', 'Keine Anfragen.', 'Ninguna solicitud.'],
    chatNoFriends: ["Pas encore d'amis.", 'No friends yet.', 'Noch keine Freunde.', 'Aún no tienes amigos.'],
    chatEmptyTitle: ['Ajoute des amis pour pouvoir discuter !', 'Add friends to start chatting!', 'Füge Freunde hinzu, um zu chatten!', '¡Añade amigos para poder chatear!'],
    chatEmptyText: ["Va dans le Fil d'actu, clique sur le profil d'un fan puis sur « Ajouter en ami ». Dès qu'il accepte, vous pourrez discuter ici.", "Go to the News feed, open a fan's profile and click “Add friend”. As soon as they accept, you can chat here.", 'Geh in den Newsfeed, öffne das Profil eines Fans und klicke auf „Als Freund hinzufügen“. Sobald er annimmt, könnt ihr hier chatten.', 'Ve a Noticias, abre el perfil de un fan y pulsa «Añadir como amigo». En cuanto acepte, podréis chatear aquí.'],
    chatPick: ['Choisis un ami pour discuter', 'Pick a friend to chat with', 'Wähle einen Freund zum Chatten', 'Elige un amigo para chatear'],
    chatPickText: ['Tes conversations sont privées : seuls toi et ton ami les voyez.', 'Your conversations are private: only you and your friend can see them.', 'Deine Unterhaltungen sind privat: Nur du und dein Freund seht sie.', 'Tus conversaciones son privadas: solo tú y tu amigo las veis.'],
    chatPh: ['Écris un message…', 'Write a message…', 'Schreib eine Nachricht…', 'Escribe un mensaje…'],
    chatSend: ['Envoyer', 'Send', 'Senden', 'Enviar'],
    chatBack: ['← Retour', '← Back', '← Zurück', '← Volver'],
    newMsg: ['Nouveau message !', 'New message!', 'Neue Nachricht!', '¡Nuevo mensaje!'],
    newMsgFrom: ['de {a}', 'from {a}', 'von {a}', 'de {a}'],
    micBtn: ['Message vocal', 'Voice message', 'Sprachnachricht', 'Mensaje de voz'],
    micSend: ['Envoyer le vocal', 'Send voice message', 'Sprachnachricht senden', 'Enviar mensaje de voz'],
    micRec: ['Enregistrement… ➤ pour envoyer', 'Recording… ➤ to send', 'Aufnahme… ➤ zum Senden', 'Grabando… ➤ para enviar'],
    micCancel: ['Annuler', 'Cancel', 'Abbrechen', 'Cancelar'],
    micNeedsHttps: ['Le micro ne marche que sur une adresse sécurisée (https://…). Ce sera le cas quand le site sera en ligne. Sur ton ordinateur, ça marche avec http://localhost:8000.', 'The microphone only works on a secure address (https://…). It will once the site is online. On your computer it works at http://localhost:8000.', 'Das Mikrofon funktioniert nur mit einer sicheren Adresse (https://…). Das klappt, sobald die Seite online ist. Am Computer geht es mit http://localhost:8000.', 'El micrófono solo funciona en una dirección segura (https://…). Funcionará cuando el sitio esté en línea. En tu ordenador funciona con http://localhost:8000.'],
    micUnsupported: ['Ton navigateur ne peut pas enregistrer de vocal.', 'Your browser cannot record voice messages.', 'Dein Browser kann keine Sprachnachrichten aufnehmen.', 'Tu navegador no puede grabar mensajes de voz.'],
    micDenied: ['Accès au micro refusé. Autorise le micro pour ce site dans les réglages du navigateur.', 'Microphone access denied. Allow the microphone for this site in your browser settings.', 'Mikrofonzugriff verweigert. Erlaube das Mikrofon in den Browsereinstellungen.', 'Acceso al micrófono denegado. Permite el micrófono en los ajustes del navegador.'],
    micShort: ['Vocal trop court : garde le micro au moins une seconde.', 'Too short: record for at least a second.', 'Zu kurz: nimm mindestens eine Sekunde auf.', 'Demasiado corto: graba al menos un segundo.'],
    micTooLong: ['Vocal trop long.', 'Voice message too long.', 'Sprachnachricht zu lang.', 'Mensaje de voz demasiado largo.'],
    voiceFail: ['Impossible de lire ce vocal.', 'Cannot play this voice message.', 'Sprachnachricht kann nicht abgespielt werden.', 'No se puede reproducir este mensaje de voz.'],
    voiceMsg: ['🎤 Message vocal', '🎤 Voice message', '🎤 Sprachnachricht', '🎤 Mensaje de voz'],
    miClicksOn: ['🔊 Bruit de souris : activé', '🔊 Click sound: on', '🔊 Klickgeräusch: an', '🔊 Sonido de clic: activado'],
    miClicksOff: ['🔇 Bruit de souris : coupé', '🔇 Click sound: off', '🔇 Klickgeräusch: aus', '🔇 Sonido de clic: desactivado'],
    clicksOnMsg: ['Bruit de souris activé', 'Click sound on', 'Klickgeräusch an', 'Sonido de clic activado'],
    clicksOffMsg: ['Bruit de souris coupé', 'Click sound off', 'Klickgeräusch aus', 'Sonido de clic desactivado'],
    chatSay: ['Dis bonjour à {a} 👋', 'Say hi to {a} 👋', 'Sag Hallo zu {a} 👋', 'Saluda a {a} 👋'],
    accept: ['Accepter', 'Accept', 'Annehmen', 'Aceptar'],
    decline: ['Refuser', 'Decline', 'Ablehnen', 'Rechazar'],
    follow: ["S'abonner", 'Follow', 'Folgen', 'Seguir'],
    following: ['Abonné ✓', 'Following ✓', 'Folge ich ✓', 'Siguiendo ✓'],
    addFriend: ['Ajouter en ami', 'Add friend', 'Als Freund hinzufügen', 'Añadir como amigo'],
    reqSent: ['Demande envoyée ✓ (annuler)', 'Request sent ✓ (cancel)', 'Anfrage gesendet ✓ (abbrechen)', 'Solicitud enviada ✓ (cancelar)'],
    acceptReq: ['Accepter la demande', 'Accept request', 'Anfrage annehmen', 'Aceptar solicitud'],
    bannerChange: ['🖼 Changer la bannière', '🖼 Change banner', '🖼 Banner ändern', '🖼 Cambiar el banner'],
    bannerSaved: ['Nouvelle bannière enregistrée !', 'New banner saved!', 'Neues Banner gespeichert!', '¡Nuevo banner guardado!'],
    bannerRemoved: ['Bannière retirée.', 'Banner removed.', 'Banner entfernt.', 'Banner eliminado.'],
    moreActs: ['Plus d’options', 'More options', 'Mehr Optionen', 'Más opciones'],
    toStory: ['Mettre en story', 'Add to my story', 'In meine Story', 'Añadir a mi historia'],
    storyShared: ['Post ajouté à ta story !', 'Post added to your story!', 'Post zu deiner Story hinzugefügt!', '¡Post añadido a tu historia!'],
    storyPosted: ['Ta story est publiée !', 'Your story is posted!', 'Deine Story ist online!', '¡Tu historia está publicada!'],
    myStory: ['Ma story', 'My story', 'Meine Story', 'Mi historia'],
    addStory: ['Ta story', 'Your story', 'Deine Story', 'Tu historia'],
    storyNewTitle: ['Nouvelle story', 'New story', 'Neue Story', 'Nueva historia'],
    storyNewPh: ['Écris ta story…', 'Write your story…', 'Schreib deine Story…', 'Escribe tu historia…'],
    storyNewMedia: ['📷 Photo / vidéo', '📷 Photo / video', '📷 Foto / Video', '📷 Foto / vídeo'],
    storyNewGo: ['Publier ma story', 'Post my story', 'Story posten', 'Publicar mi historia'],
    storyNewNote: ['Ta story reste 24 h en haut du fil. Les photos et vidéos sont vérifiées par la modération avant d’être visibles par tous.', 'Your story stays 24 h at the top of the feed. Photos and videos are checked by moderation before everyone can see them.', 'Deine Story bleibt 24 Std. oben im Feed. Fotos und Videos werden vorher geprüft.', 'Tu historia queda 24 h arriba del muro. Las fotos y vídeos se revisan antes de que todos los vean.'],
    activityTitle: ['🔔 Activité', '🔔 Activity', '🔔 Aktivität', '🔔 Actividad'],
    noActivity: ['Rien pour l’instant. Quand quelqu’un te répond, te mentionne avec @ton pseudo, cite ou republie ton post, tu le verras ici.', 'Nothing yet. When someone replies, mentions you with @yourname, quotes or reposts your post, you’ll see it here.', 'Noch nichts. Antworten, Erwähnungen (@Name), Zitate und Reposts erscheinen hier.', 'Nada aún. Cuando alguien te responda, te mencione con @tunombre, cite o republique tu post, lo verás aquí.'],
    act_replyComment: ['a répondu à ton commentaire', 'replied to your comment', 'hat auf deinen Kommentar geantwortet', 'respondió a tu comentario'],
    answer: ['Répondre', 'Reply', 'Antworten', 'Responder'],
    act_reply: ['a répondu à ton post', 'replied to your post', 'hat auf deinen Post geantwortet', 'respondió a tu post'],
    act_mention: ['t’a mentionné·e', 'mentioned you', 'hat dich erwähnt', 'te mencionó'],
    act_quote: ['a cité ton post', 'quoted your post', 'hat deinen Post zitiert', 'citó tu post'],
    act_repost: ['a republié ton post', 'reposted your post', 'hat deinen Post geteilt', 'republicó tu post'],
    act_story: ['a mis ton post en story', 'shared your post to their story', 'hat deinen Post in die Story gestellt', 'compartió tu post en su historia'],
    copyLinkMenu: ['Copier le lien', 'Copy link', 'Link kopieren', 'Copiar enlace'],
    ban: ['⛔ Bannir', '⛔ Ban', '⛔ Sperren', '⛔ Expulsar'],
    unban: ['✓ Débannir', '✓ Unban', '✓ Entsperren', '✓ Readmitir'],
    banConfirm: ['Bannir {a} ? Ses posts disparaîtront pour tout le monde et ce compte ne pourra plus poster, commenter, chatter ni se connecter. Écris la raison (facultatif) :', 'Ban {a}? Their posts will disappear for everyone and they can no longer post, comment, chat or log in. Reason (optional):', '{a} sperren? Die Posts verschwinden für alle und das Konto kann nichts mehr schreiben oder sich anmelden. Grund (optional):', '¿Expulsar a {a}? Sus posts desaparecerán para todos y no podrá publicar, comentar, chatear ni entrar. Motivo (opcional):'],
    unbanConfirm: ['Débannir {a} ? Ses posts redeviendront visibles.', 'Unban {a}? Their posts will be visible again.', '{a} entsperren? Die Posts werden wieder sichtbar.', '¿Readmitir a {a}? Sus posts volverán a verse.'],
    bannedDone: ['{a} est banni·e.', '{a} has been banned.', '{a} wurde gesperrt.', '{a} ha sido expulsado/a.'],
    unbanned: ['{a} n’est plus banni·e.', '{a} is no longer banned.', '{a} ist nicht mehr gesperrt.', '{a} ya no está expulsado/a.'],
    bannedMsg: ['Ce compte a été banni par la créatrice du Fan Center pour non-respect des règles. Pour contester, écris à l’adresse de contact (menu ? > À propos).', 'This account was banned by the Fan Center creator for breaking the rules. To appeal, write to the contact address (menu ? > About).', 'Dieses Konto wurde wegen Regelverstößen gesperrt. Einspruch über die Kontaktadresse (Menü ? > Über).', 'Esta cuenta fue expulsada por no respetar las normas. Para reclamar, escribe al contacto (menú ? > Acerca de).'],
    noBans: ['Personne n’est banni.', 'Nobody is banned.', 'Niemand ist gesperrt.', 'Nadie está expulsado.'],
    modBansTitle: ['⛔ Comptes bannis', '⛔ Banned accounts', '⛔ Gesperrte Konten', '⛔ Cuentas expulsadas'],
    hlTitle: ['À la une', 'Highlights', 'Highlights', 'Destacadas'],
    hlNew: ['Nouveau', 'New', 'Neu', 'Nueva'],
    hlNewTitle: ['Nouvelle story à la une', 'New highlight', 'Neues Highlight', 'Nueva historia destacada'],
    hlNewName: ['Nom', 'Name', 'Name', 'Nombre'],
    hlNewInfo: ['Choisis les stories à garder sur ton profil :', 'Pick the stories to keep on your profile:', 'Wähle die Storys für dein Profil:', 'Elige las historias para tu perfil:'],
    hlNewGo: ['Ajouter à la une', 'Add to highlights', 'Zu Highlights hinzufügen', 'Añadir a destacadas'],
    hlNoStories: ['Tu n’as pas encore posté de story. Poste-en une depuis le Fil d’actu (bulle « Ta story »).', 'You haven’t posted a story yet. Post one from the Feed (“Your story” bubble).', 'Du hast noch keine Story gepostet.', 'Aún no has publicado ninguna historia.'],
    hlPickOne: ['Choisis au moins une story.', 'Pick at least one story.', 'Wähle mindestens eine Story.', 'Elige al menos una historia.'],
    hlSaved: ['Ajouté à la une sur ton profil !', 'Added to your profile highlights!', 'Zu deinen Highlights hinzugefügt!', '¡Añadido a destacadas!'],
    hlDelete: ['Retirer de la une', 'Remove highlight', 'Highlight entfernen', 'Quitar destacada'],
    hlDeleteConfirm: ['Retirer « {a} » de ton profil ? (les stories restent dans tes archives)', 'Remove “{a}” from your profile? (stories stay in your archive)', '„{a}“ entfernen? (Storys bleiben im Archiv)', '¿Quitar «{a}»? (las historias quedan en tu archivo)'],
    friendRemoved: ['{a} ne fait plus partie de tes amis.', '{a} is no longer your friend.', '{a} ist nicht mehr dein Freund.', '{a} ya no es tu amigo/a.'],
    unfriend: ['✕ Supprimer cet ami', '✕ Remove this friend', '✕ Freund entfernen', '✕ Eliminar a este amigo'],
    friendChip: ['✓ Ami', '✓ Friend', '✓ Freund', '✓ Amigo/a'],
    memberSince: ['Membre depuis le {d}', 'Member since {d}', 'Mitglied seit {d}', 'Miembro desde el {d}'],
    badgesTitle: ['Badges', 'Badges', 'Abzeichen', 'Insignias'],
    friendsTitle: ['Amis', 'Friends', 'Freunde', 'Amigos'],
    noFriendsYet: ['Pas encore d’amis.', 'No friends yet.', 'Noch keine Freunde.', 'Aún no tiene amigos.'],
    ptabPosts: ['▦ Posts', '▦ Posts', '▦ Posts', '▦ Posts'],
    ptabReposts: ['⟲ Republications', '⟲ Reposts', '⟲ Reposts', '⟲ Republicaciones'],
    ptabFavs: ['★ Favoris', '★ Favorites', '★ Favoriten', '★ Favoritos'],
    bdgCreator: ['Créatrice de l’app', 'App creator', 'App-Erfinderin', 'Creadora de la app'],
    bdgFirstPost: ['Premier post', 'First post', 'Erster Post', 'Primer post'],
    bdg10Posts: ['10 posts', '10 posts', '10 Posts', '10 posts'],
    bdg50Posts: ['50 posts', '50 posts', '50 Posts', '50 posts'],
    bdg10Likes: ['10 j’aime', '10 likes', '10 Likes', '10 likes'],
    bdg100Likes: ['100 j’aime', '100 likes', '100 Likes', '100 likes'],
    bdgFirstFriend: ['Premier ami', 'First friend', 'Erster Freund', 'Primer amigo'],
    bdg10Friends: ['10 amis', '10 friends', '10 Freunde', '10 amigos'],
    bdg10Followers: ['10 abonnés', '10 followers', '10 Follower', '10 seguidores'],
    bdg100Followers: ['100 abonnés', '100 followers', '100 Follower', '100 seguidores'],
    removeFriend: ['Enlever des amis', 'Remove friend', 'Freund entfernen', 'Quitar de amigos'],
    removeConfirm: ['Enlever {a} de tes amis ?', 'Remove {a} from your friends?', '{a} aus deinen Freunden entfernen?', '¿Quitar a {a} de tus amigos?'],
    writeMsg: ['✉ Écrire', '✉ Message', '✉ Schreiben', '✉ Escribir'],
    profStats: ['♥ {likes} j’aime au total · {followers} abonnés · {following} abonnements · {friends} amis', '♥ {likes} total likes · {followers} followers · {following} following · {friends} friends', '♥ {likes} Likes insgesamt · {followers} Follower · {following} folgt · {friends} Freunde', '♥ {likes} me gusta en total · {followers} seguidores · {following} siguiendo · {friends} amigos'],
    needServer: ['Abonnés, amis et chat fonctionnent quand le site est lancé avec « node server.js ».', 'Followers, friends and chat work when the site runs with “node server.js”.', 'Follower, Freunde und Chat funktionieren, wenn die Seite mit „node server.js“ läuft.', 'Seguidores, amigos y chat funcionan cuando el sitio se ejecuta con «node server.js».'],
    favsTitle: ['Mes favoris', 'My favourites', 'Meine Favoriten', 'Mis favoritos'],
    noFavs: ['Aucun favori pour le moment.', 'No favourites yet.', 'Noch keine Favoriten.', 'Aún no tienes favoritos.'],
    fav: ['Ajouter aux favoris', 'Add to favourites', 'Zu Favoriten hinzufügen', 'Añadir a favoritos'],
    unfav: ['Retirer des favoris', 'Remove from favourites', 'Aus Favoriten entfernen', 'Quitar de favoritos'],
    favAdded: ['Ajouté à tes favoris (visible dans ton profil)', 'Added to your favourites (see your profile)', 'Zu deinen Favoriten hinzugefügt (siehe Profil)', 'Añadido a tus favoritos (en tu perfil)'],
    friendReqSent: ["Demande d'ami envoyée !", 'Friend request sent!', 'Freundschaftsanfrage gesendet!', '¡Solicitud enviada!'],
    nowFriends: ['Vous êtes maintenant amis !', 'You are now friends!', 'Ihr seid jetzt Freunde!', '¡Ahora sois amigos!'],
    resume: ['▶ Reprendre la musique', '▶ Resume music', '▶ Musik fortsetzen', '▶ Reanudar la música'],
    underReview: ['⏳ Signalé : en cours de vérification (les autres ne le voient plus)', '⏳ Reported: under review (others can no longer see it)', '⏳ Gemeldet: wird geprüft (andere sehen ihn nicht mehr)', '⏳ Denunciada: en revisión (los demás ya no la ven)'],
    report: ['Signaler', 'Report', 'Melden', 'Denunciar'],
    reportWhy: ['Pourquoi signaler ce post ?', 'Why report this post?', 'Warum meldest du diesen Post?', '¿Por qué denuncias esta publicación?'],
    rSpam: ['Spam / pub', 'Spam / ads', 'Spam / Werbung', 'Spam / publicidad'],
    rHate: ['Insulte ou harcèlement', 'Insult or harassment', 'Beleidigung oder Belästigung', 'Insulto o acoso'],
    rShock: ['Contenu choquant', 'Shocking content', 'Verstörender Inhalt', 'Contenido inapropiado'],
    rFake: ['Fausse information', 'False information', 'Falschinformation', 'Información falsa'],
    rOther: ['Autre', 'Other', 'Sonstiges', 'Otro'],
    repRemoved: ['Merci ! Le système a revérifié ce post et l’a supprimé.', 'Thanks! The system re-checked this post and removed it.', 'Danke! Das System hat den Post erneut geprüft und gelöscht.', '¡Gracias! El sistema ha revisado la publicación y la ha borrado.'],
    repHidden: ['Merci ! Ce post est masqué en attendant la vérification d’un modérateur.', 'Thanks! This post is hidden until a moderator checks it.', 'Danke! Der Post ist ausgeblendet, bis ein Moderator ihn prüft.', '¡Gracias! La publicación queda oculta hasta que la revise un moderador.'],
    repKept: ['Merci ! Le système a revérifié ce post : il reste en ligne pour l’instant et sera revu si d’autres fans le signalent. Tu ne le vois plus.', 'Thanks! The system re-checked this post: it stays online for now and will be reviewed if other fans report it. You won’t see it anymore.', 'Danke! Das System hat den Post geprüft: Er bleibt vorerst online und wird erneut geprüft, wenn andere ihn melden. Du siehst ihn nicht mehr.', '¡Gracias! El sistema la ha revisado: sigue en línea por ahora y se revisará si otros fans la denuncian. Ya no la verás.'],
    linkPrompt: ['Colle ou écris le lien (https://…)', 'Paste or type the link (https://…)', 'Link einfügen oder eingeben (https://…)', 'Pega o escribe el enlace (https://…)'],
    badUrl: ['Ce lien n’est pas valide (il doit commencer par https://).', 'This link is not valid (it must start with https://).', 'Dieser Link ist ungültig (er muss mit https:// beginnen).', 'Este enlace no es válido (debe empezar por https://).'],
    editBio: ['✎ Modifier ma bio', '✎ Edit my bio', '✎ Bio bearbeiten', '✎ Editar mi biografía'],
    cancel: ['Annuler', 'Cancel', 'Abbrechen', 'Cancelar'],
    emojis: ['Emojis', 'Emojis', 'Emojis', 'Emojis'],
    addImage: ['Ajouter une image', 'Add an image', 'Bild hinzufügen', 'Añadir una imagen'],
    addLink: ['Ajouter un lien', 'Add a link', 'Link hinzufügen', 'Añadir un enlace'],
    removeImage: ["Retirer l'image", 'Remove image', 'Bild entfernen', 'Quitar la imagen'],
    miMod: ['🛡 Modération', '🛡 Moderation', '🛡 Moderation', '🛡 Moderación'],
    modTitle: ['Modération', 'Moderation', 'Moderation', 'Moderación'],
    modKeyLabel: ['Clé de modération (affichée dans le Terminal au lancement du serveur)', 'Moderation key (shown in the Terminal when the server starts)', 'Moderationsschlüssel (wird beim Serverstart im Terminal angezeigt)', 'Clave de moderación (aparece en el Terminal al iniciar el servidor)'],
    modCount: ['{n} post(s) à vérifier (signalements et nouvelles images)', '{n} post(s) to review (reports and new images)', '{n} Post(s) zu prüfen (Meldungen und neue Bilder)', '{n} publicación(es) por revisar (denuncias e imágenes nuevas)'],
    modNone: ['Rien à vérifier. Tout est calme 👌', 'Nothing to review. All quiet 👌', 'Nichts zu prüfen. Alles ruhig 👌', 'Nada que revisar. Todo tranquilo 👌'],
    modReports: ['⚑ {n} signalement(s)', '⚑ {n} report(s)', '⚑ {n} Meldung(en)', '⚑ {n} denuncia(s)'],
    modHidden: ['masqué', 'hidden', 'ausgeblendet', 'oculto'],
    modKeep: ['✓ Valider / garder', '✓ Approve / keep', '✓ Freigeben / behalten', '✓ Aprobar / mantener'],
    modDelete: ['✕ Supprimer', '✕ Delete', '✕ Löschen', '✕ Borrar'],
    imgPending: ['🖼 Image en attente de vérification par la modération', '🖼 Image waiting for moderator approval', '🖼 Bild wartet auf Prüfung durch die Moderation', '🖼 Imagen pendiente de revisión'],
    imgPendingMine: ['⏳ Ton image sera visible par tous après vérification.', '⏳ Your image will be visible to everyone once approved.', '⏳ Dein Bild ist nach der Prüfung für alle sichtbar.', '⏳ Tu imagen será visible para todos tras la revisión.'],
    imgNote: ["Pas d'images +18, de sang, de violence ou liées au suicide : chaque image, GIF, vidéo ou edit est vérifié par un modérateur avant d'être visible par tous. Pour une vidéo, mets seulement ce que tu as le droit de partager.", 'No 18+ content, blood, violence or anything about suicide: every image, GIF, video or edit is checked by a moderator before everyone can see it. Only share videos you have the right to share.', 'Keine Inhalte ab 18, kein Blut, keine Gewalt, nichts über Suizid: Jedes Bild, GIF, Video oder Edit wird vor der Veröffentlichung geprüft. Teile nur Videos, die du teilen darfst.', 'Nada +18, sangre, violencia ni nada sobre suicidio: cada imagen, GIF, vídeo o edit lo revisa un moderador antes de publicarse. Comparte solo vídeos que tengas derecho a compartir.'],
    videoTooBig: ['Vidéo trop lourde : 30 Mo maximum (environ 1 minute en HD).', 'Video too big: 30 MB max (about 1 minute in HD).', 'Video zu groß: max. 30 MB (etwa 1 Minute in HD).', 'Vídeo demasiado pesado: 30 MB máximo (aprox. 1 minuto en HD).'],
    videoBad: ['Ce fichier vidéo n’est pas accepté (MP4, MOV ou WebM).', 'This video file is not supported (MP4, MOV or WebM).', 'Diese Videodatei wird nicht unterstützt (MP4, MOV oder WebM).', 'Este archivo de vídeo no es compatible (MP4, MOV o WebM).'],
    videoUploading: ['Envoi de la vidéo… {p} %', 'Uploading video… {p}%', 'Video wird hochgeladen… {p} %', 'Subiendo vídeo… {p} %'],
    videoNeedServer: ['Les vidéos ne marchent qu’avec le serveur en ligne.', 'Videos only work with the online server.', 'Videos funktionieren nur mit dem Online-Server.', 'Los vídeos solo funcionan con el servidor en línea.'],
    gifTooBig: ['Ce GIF est trop lourd (3 Mo maximum).', 'This GIF is too big (3 MB max).', 'Dieses GIF ist zu groß (max. 3 MB).', 'Este GIF es demasiado pesado (3 MB máximo).'],
    modImgCheck: ['🖼 Image à vérifier', '🖼 Image to check', '🖼 Bild prüfen', '🖼 Imagen por revisar'],
    modRemoveImg: ["🖼 Retirer l'image", '🖼 Remove image', '🖼 Bild entfernen', '🖼 Quitar la imagen'],
    noReqYet: ["0 demande d'amis pour l'instant", '0 friend requests for now', 'Noch 0 Freundschaftsanfragen', '0 solicitudes de amistad por ahora'],
    cFollowers: ['Abonnés', 'Followers', 'Follower', 'Seguidores'],
    cFollowing: ['Abonnements', 'Following', 'Folgt', 'Siguiendo'],
    cLikes: ["J'aime", 'Likes', 'Likes', 'Me gusta'],
    cFriends: ['Amis', 'Friends', 'Freunde', 'Amigos'],
    nFollowers: ['{n} abonnés', '{n} followers', '{n} Follower', '{n} seguidores'],
    nVideos: ['{n} vidéo(s)', '{n} video(s)', '{n} Video(s)', '{n} vídeo(s)'],
    folderBack: ['◄ Retour', '◄ Back', '◄ Zurück', '◄ Volver'],
    toneNormal: ['🎨 Couleurs normales', '🎨 Normal colours', '🎨 Normale Farben', '🎨 Colores normales'],
    tonePastel: ['🍬 Couleurs pastel', '🍬 Pastel colours', '🍬 Pastellfarben', '🍬 Colores pastel'],
    replyAct: ['Répondre', 'Reply', 'Antworten', 'Responder'],
    replyPh: ['Répondre à {a}…', 'Reply to {a}…', 'Antworte {a}…', 'Responder a {a}…'],
    replySend: ['Répondre', 'Reply', 'Antworten', 'Responder'],
    replied: ['Réponse envoyée !', 'Reply sent!', 'Antwort gesendet!', '¡Respuesta enviada!'],
    noReplies: ['Pas encore de réponse. Sois le premier !', 'No replies yet. Be the first!', 'Noch keine Antworten. Sei der Erste!', 'Aún no hay respuestas. ¡Sé el primero!'],

    // profil
    profile: ['Profil', 'Profile', 'Profil', 'Perfil'],
    myProfile: ['Mon profil', 'My profile', 'Mein Profil', 'Mi perfil'],
    profileOf: ['Profil de {a}', "{a}'s profile", 'Profil von {a}', 'Perfil de {a}'],
    nPost: ['{n} post', '{n} post', '{n} Post', '{n} publicación'],
    nPosts: ['{n} posts', '{n} posts', '{n} Posts', '{n} publicaciones'],
    noBio: ["Ce fan n'a pas encore écrit de bio.", "This fan hasn't written a bio yet.", 'Dieser Fan hat noch keine Bio geschrieben.', 'Este fan aún no ha escrito su biografía.'],
    myBio: ['Ma bio', 'My bio', 'Meine Bio', 'Mi biografía'],
    bioPh: ['Parle un peu de toi…', 'Tell us a bit about yourself…', 'Erzähl ein bisschen von dir…', 'Cuéntanos un poco sobre ti…'],
    changePhotoBtn: ['🖼 Changer la photo de profil', '🖼 Change profile picture', '🖼 Profilbild ändern', '🖼 Cambiar la foto de perfil'],
    save: ['Enregistrer', 'Save', 'Speichern', 'Guardar'],
    saved: ['Profil enregistré !', 'Profile saved!', 'Profil gespeichert!', '¡Perfil guardado!'],
    lastPosts: ['Derniers posts', 'Latest posts', 'Neueste Posts', 'Últimas publicaciones'],
    noPosts: ['Aucun post pour le moment.', 'No posts yet.', 'Noch keine Posts.', 'Aún no hay publicaciones.'],

    // à propos
    aboutTitle: ['À propos du Fan Center', 'About the Fan Center', 'Über das Fan Center', 'Acerca del Fan Center'],
    aboutLine1: ['<strong>Tokio Hotel Fan Center v2.0</strong> — édition 2007.', '<strong>Tokio Hotel Fan Center v2.0</strong> — 2007 edition.', '<strong>Tokio Hotel Fan Center v2.0</strong> — Ausgabe 2007.', '<strong>Tokio Hotel Fan Center v2.0</strong> — edición 2007.'],
    aboutLine2: ['Site de fan non officiel, sans lien avec le groupe ni son label.', 'Unofficial fan site, not affiliated with the band or its label.', 'Inoffizielle Fanseite, ohne Verbindung zur Band oder ihrem Label.', 'Sitio de fans no oficial, sin relación con el grupo ni su discográfica.'],
    ok: ['OK', 'OK', 'OK', 'OK'],
    langChanged: ['Langue : {l}', 'Language: {l}', 'Sprache: {l}', 'Idioma: {l}']
  };

  const ORDER = ['fr', 'en', 'de', 'es'];

  // langue choisie, sinon celle du navigateur, sinon le français
  function detect() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('thfc-lang')); } catch (e) { /* rien */ }
    if (LANGS[saved]) return saved;
    const nav = (navigator.languages || [navigator.language || 'fr']).map((l) => String(l).slice(0, 2).toLowerCase());
    return nav.find((l) => LANGS[l]) || 'fr';
  }
  const lang = detect();
  const col = ORDER.indexOf(lang);

  function t(key, vars) {
    const row = T[key];
    let s = row ? (row[col] || row[0]) : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    return s;
  }

  // écrit le texte d'un élément trouvé par sélecteur
  function set(sel, key, attr, vars) {
    document.querySelectorAll(sel).forEach((el) => {
      const v = t(key, vars);
      if (attr === 'html') el.innerHTML = v;
      else if (attr) el.setAttribute(attr, v);
      else el.textContent = v;
    });
  }
  // texte de menu avec la première lettre soulignée (style Windows)
  function setMenu(sel, key) {
    const el = document.querySelector(sel);
    if (!el) return;
    const v = t(key);
    el.innerHTML = '';
    const u = document.createElement('u');
    u.textContent = v[0];
    el.append(u, v.slice(1));
  }
  // garde l'icône devant le texte (menu démarrer)
  function setIcon(sel, icon, key) {
    document.querySelectorAll(sel).forEach((el) => { el.textContent = icon + ' ' + t(key); });
  }

  // reconstruit un grand titre chromé lettre par lettre dans la bonne langue
  function setTitle(panel, key) {
    const h = document.querySelector('#panel-' + panel + ' .hero-title');
    if (!h) return;
    const word = t(key);
    const ink = h.querySelector('.ht-ink');
    h.setAttribute('aria-label', word);
    ink.textContent = '';
    // usure sur la 1re lettre et sur une lettre « droite » plus loin (pas sur o, e, a… qui deviendraient illisibles)
    // (ni sur N, M, W : la griffure en biais les rend méconnaissables)
    const straight = /[A-LO-VX-ZÀ-Ýhiklrtvxyzßf]/;
    let second = -1;
    for (let i = Math.floor(word.length / 2); i < word.length; i++) if (straight.test(word[i])) { second = i; break; }
    const first = straight.test(word[0]) ? 0 : -1;
    [...word].forEach((c, i) => {
      if (c === ' ') {
        const g = document.createElement('span');
        g.className = 'gap';
        g.textContent = ' ';
        ink.appendChild(g);
        return;
      }
      const s = document.createElement('span');
      s.className = 'ch' + (i === first || i === second ? ' worn' : '');
      s.dataset.c = c;
      s.style.setProperty('--i', i);
      s.textContent = c;
      ink.appendChild(s);
    });
  }

  function apply() {
    document.documentElement.lang = lang;
    set('#win > .titlebar .titlebar-text', 'winTitle');
    set('#btnMin', 'minimize', 'aria-label');
    set('#btnMax', 'maximize', 'aria-label');
    set('#btnClose, #lbClose, [data-close].tb-close', 'close', 'aria-label');
    const menus = document.querySelectorAll('.menubar .menu-btn');
    ['menuFile', 'menuEdit', 'menuView', 'menuSkins', 'menuLang'].forEach((k, i) => { if (menus[i] && k) setMenu('.menubar .menu:nth-child(' + (i + 1) + ') .menu-btn', k); });
    set('.menubar [data-action="tab"][data-tab="accueil"]', 'miHome');
    set('.menubar [data-action="close"]', 'miCloseWin');
    set('.menubar [data-action="clear-guestbook"]', 'miClearGb');
    set('.menubar [data-action="maximize"]', 'miMax');
    set('.menubar [data-action="fullscreen"]', 'miFull');
    set('.menubar [data-action="about"]', 'miAbout');

    set('#tab-accueil', 'tabHome');
    set('#tab-lecteur', 'tabPlayer');
    set('#tab-livre-dor', 'tabGuestbook');
    set('#tab-galerie', 'tabGallery');
    set('#tab-archive', 'tabArchive');
    set('#tab-actu', 'tabFeed');
    set('.tabs', 'sections', 'aria-label');
    setIcon('#startMenu [data-tab="accueil"]', '★', 'tabHome');
    setIcon('#startMenu [data-tab="lecteur"]', '♫', 'tabPlayer');
    setIcon('#startMenu [data-tab="livre-dor"]', '✎', 'tabGuestbook');
    setIcon('#startMenu [data-tab="galerie"]', '▣', 'tabGallery');
    setIcon('#startMenu [data-tab="archive"]', '▶', 'tabArchive');
    setIcon('#startMenu [data-tab="actu"]', '✦', 'tabFeed');
    setIcon('#startMenu [data-action="about"]', '?', 'about');
    const sb = document.querySelector('#startBtn');
    if (sb && sb.lastChild && sb.lastChild.nodeType === 3) sb.lastChild.textContent = t('start');

    set('.counter-title', 'yourVisits');
    set('#visitorLabel', 'statsVisitors');
    set('#visitTodayLabel', 'statsToday');
    set('#bgTitle', 'bgTitle'); set('#bgInfo', 'bgInfo');
    ['#miBackground', '#smBackground'].forEach((s) => set(s, 'bgMenu'));
    set('#statusText', 'ready');
    set('#skinLabel', 'skin');
    set('.statusbar .hide-sm', 'optimized');
    set('#groupPhotoImg', 'groupPhoto', 'alt');

    const labels = document.querySelectorAll('#panel-accueil .card-label');
    if (labels[0]) labels[0].textContent = t('nextConcert');
    if (labels[1]) labels[1].textContent = t('countdown');
    set('.btn-launch', 'launchPlayer');
    const cd = document.querySelector('#countdown');
    if (cd) cd.textContent = '[00] ' + t('unitD') + '  [00] ' + t('unitH') + '  [00] ' + t('unitMin');
    set('#concertVenue', 'venue');

    set('#nowPlaying', 'track');
    set('#playStatus', 'paused');
    set('#progress', 'position', 'aria-label');
    set('#btnPrev', 'prevTrack', 'aria-label');
    set('#btnPlay', 'play', 'aria-label');
    set('#btnNext', 'nextTrack', 'aria-label');
    set('.volume > span', 'volume');
    set('.playlist .playlist-head', 'playlist');
    set('#plSearch', 'plSearch', 'placeholder'); set('#plSearch', 'plSearchLabel', 'aria-label'); set('#plEmpty', 'plEmpty');
    set('.videos .playlist-head', 'videos');

    set('label[for="gPseudo"]', 'nickname');
    set('label[for="gMsg"]', 'yourMessage');
    set('#guestForm button[type="submit"]', 'sign');

    set('#feedAvatar', 'myPhoto', 'aria-label');
    set('[data-av="change"]', 'changePhoto');
    set('[data-av="remove"]', 'removePhoto');
    set('[data-av="profile"]', 'seeMyProfile');
    set('label[for="feedPseudo"]', 'yourNick');
    set('#feedPseudo', 'yourNick', 'placeholder');
    set('label[for="feedText"]', 'yourPost');
    set('#feedText', 'composePh', 'placeholder');
    set('#feedForm button[type="submit"]', 'postBtn');
    set('#composeTitle', 'newPost');
    set('.feed-sort[data-sort="recent"]', 'sortRecent');
    set('.feed-sort[data-sort="top"]', 'sortTop');
    set('.feed-sorts', 'sortLabel', 'aria-label');

    set('#profileTitle', 'profile');
    set('label[for="profileBioInput"]', 'myBio');
    set('#profileBioInput', 'bioPh', 'placeholder');
    set('#profilePhotoBtn', 'changePhotoBtn');
    set('#profileSave', 'save');
    set('.profile-posts-title:not(#profileRepostsTitle):not(#profileFavsTitle)', 'lastPosts');
    set('#profileRepostsTitle', 'repostsTitle');
    set('[data-action="theme"][data-theme="dark"]', 'miDark');
    set('[data-action="tone"][data-tone="normal"]', 'toneNormal');
    set('[data-action="tone"][data-tone="pastel"]', 'tonePastel');
    set('[data-action="theme"][data-theme="light"]', 'miLight');

    set('#lbTitle', 'photo');
    set('#lbPrev', 'prevPhoto', 'aria-label');
    set('#lbNext', 'nextPhoto', 'aria-label');
    set('#aboutTitle', 'aboutTitle');
    const ap = document.querySelectorAll('#about .dialog-body p');
    if (ap[0]) ap[0].innerHTML = t('aboutLine1');
    if (ap[1]) ap[1].textContent = t('aboutLine2');

    setTitle('livre-dor', 'tabGuestbook');
    setTitle('galerie', 'tabGallery');
    setTitle('archive', 'tabArchive');
    setTitle('actu', 'tabFeed');
    setTitle('chat', 'tabChat');
    set('#tab-chat', 'tabChat');
    setIcon('#startMenu [data-tab="chat"]', '✉', 'tabChat');
    set('#tab-jeu', 'tabGame');
    setIcon('#startMenu [data-tab="jeu"]', '🎮', 'tabGame');
    set('#chatReqTitle', 'chatReq');
    set('#chatReqViewTitle', 'chatReq');
    set('#chatNoReqText', 'noReqYet');
    set('#chatFriendsTitle', 'chatFriends');
    set('#chatEmptyTitle', 'chatEmptyTitle');
    set('#chatText', 'chatPh', 'placeholder');
    set('#chatSend', 'chatSend');
    set('#chatMic', 'micBtn', 'aria-label');
    set('#chatMic', 'micBtn', 'title');
    set('#chatRecCancel', 'micCancel', 'aria-label');
    set('#chatGoFeed', 'tabFeed');
    set('#profFollow', 'follow');
    set('#profFriend', 'addFriend');
    set('#profFriend2', 'decline');
    set('#profMsg', 'writeMsg');
    set('#profileFavsTitle', 'favsTitle');
    set('#meBioEdit', 'editBio');
    set('#composeOpen', 'newPost', 'aria-label');
    set('#composeOpenLabel', 'newPost');
    set('#profilePlusLabel', 'newPost');
    set('#folderBack', 'folderBack');
    set('#profilePlus', 'newPost', 'aria-label');
    set('#composeCancel', 'cancel');
    set('#toolEmoji', 'emojis', 'aria-label');
    set('#toolImage', 'addImage', 'aria-label');
    set('#toolLink', 'addLink', 'aria-label');
    set('#imgRemove', 'removeImage', 'aria-label');
    set('[data-action="moderation"]', 'miMod');
    set('#modTitle', 'modTitle');
    set('#modKeyLabel', 'modKeyLabel');
    set('#profileCreator', 'creatorOf');
    set('#profBlock', 'block');
    set('.card-edit-txt', 'concertEdit');
    ['concertTitle', 'concertDateLbl', 'concertCityLbl', 'concertHallLbl', 'concertPrivate', 'concertSave', 'concertClear'].forEach((k) => set('#' + k, k));
    ['loginTitle', 'loginInfo', 'loginShow', 'loginCopy', 'loginInputLabel', 'loginGo'].forEach((k) => set('#' + k, k));
    set('#profErase', 'eraseBtn');
    set('#profUnfriend', 'unfriend'); set('#profFriendChip', 'friendChip');
    set('#pbChange', 'bannerChange');
    set('#profileHlTitle', 'hlTitle'); set('#hlNewTitle', 'hlNewTitle'); set('#hlNewNameLbl', 'hlNewName');
    set('#hlNewInfo', 'hlNewInfo'); set('#hlNewGo', 'hlNewGo');
    set('#profBan', 'ban'); set('#modBansTitle', 'modBansTitle');
    set('#storyNewTitle', 'storyNewTitle'); set('#storyNewText', 'storyNewPh', 'placeholder');
    set('#storyNewMedia', 'storyNewMedia'); set('#storyNewGo', 'storyNewGo'); set('#storyNewNote', 'storyNewNote');
    set('#activityTitle', 'activityTitle'); set('#feedBell', 'activityTitle', 'aria-label');
    set('#profileBadgesTitle', 'badgesTitle'); set('#profileFriendsTitle', 'friendsTitle');
    set('#ptabPosts', 'ptabPosts'); set('#ptabReposts', 'ptabReposts'); set('#ptabFavs', 'ptabFavs');
    set('#authTitle', 'authTitle');
    ['#miAccount', '#smAccount'].forEach((s) => set(s, 'authMenu'));
    set('#profAccount', 'authProfBtn');
    set('#authTabLogin', 'authTabLogin'); set('#authTabRegister', 'authTabRegister'); set('#authTabPassword', 'authTabPassword');
    set('.auth-lbl-user', 'authUser'); set('.auth-lbl-pass', 'authPass'); set('.auth-lbl-pass2', 'authPass2');
    set('#authOldLbl', 'authOld'); set('#authNewLbl', 'authNew');
    set('#authLoginInfo', 'authLoginInfo'); set('#authRegInfo', 'authRegInfo');
    set('#authUserRule', 'authUserRule'); set('#authPassRule', 'authPassRule');
    set('#authLoginGo', 'authLoginGo'); set('#authRegGo', 'authRegGo'); set('#authPassGo', 'authPassGo');
    set('#authLogout', 'authLogout');
    set('#meAccount', 'authLoginBtn');
    ['#profTermsLink', '#aboutTerms'].forEach((s) => set(s, 'terms'));
    ['#profPrivacyLink', '#aboutPrivacy', '#termsPrivacy'].forEach((s) => set(s, 'privacy'));
    set('#aboutContactLabel', 'contactLbl');
    set('#aboutUnofficial', 'unofficial');
    set('#termsTitle', 'termsTitle');
    set('#termsIntro', 'termsIntro');
    set('#termsRead', 'termsRead');
    set('#termsAccept', 'termsAccept');
    set('#termsRefuse', 'termsRefuse');
    document.querySelectorAll('#termsList li').forEach((li, i) => { li.textContent = t('termsR' + (i + 1)); });
    set('#imgNote', 'imgNote');

    // menu Langues : coche la langue active
    document.querySelectorAll('[data-action="lang"]').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', String(on));
    });
  }

  window.I18N = { lang, langs: LANGS, locale: LANGS[lang].locale, t, apply };
})();
