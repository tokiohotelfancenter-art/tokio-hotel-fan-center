/* ==========================================================
   Tokio Hotel Fan Center 2007 — logique du site
   ========================================================== */
(function () {
  'use strict';

  const CFG = window.FAN_CENTER || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n, len = 2) => String(n).padStart(len, '0');

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* stockage indisponible */ }
    }
  };

  // traductions (js/i18n.js) : t('clé') donne le texte dans la langue choisie
  const I18N = window.I18N || { lang: 'fr', locale: 'fr-FR', t: (k) => k, apply() {} };
  const t = I18N.t;
  I18N.apply();

  const status = (text) => { $('#statusText').textContent = text; };

  /* ---------------- Fond & logos ---------------- */
  if (CFG.photoFond) {
    const bg = $('#desktopBg');
    bg.style.backgroundImage = 'url("' + encodeURI(CFG.photoFond) + '")';
    bg.classList.add('has-photo');
  }
  if (CFG.photoGroupe) {
    $('#groupPhotoImg').src = CFG.photoGroupe;
    $('#groupPhoto').hidden = false;
  }
  (CFG.logos || []).forEach((src) => {
    const img = document.createElement('img');
    img.src = src; img.alt = '';
    $('#heroLogos').appendChild(img);
  });

  /* ---------------- Mise à l'échelle de l'écran 1280×800 ---------------- */
  const stage = $('#stage');
  function fitStage() {
    if (window.innerWidth <= 680) { stage.style.removeProperty('--s'); return; }
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
    stage.style.setProperty('--s', String(s));
  }
  fitStage();
  window.addEventListener('resize', fitStage);

  /* ---------------- Mode sombre / mode clair (menu Affichage) ---------------- */
  function setTheme(th) {
    if (th !== 'light') th = 'dark';
    document.body.dataset.theme = th;
    $$('[data-action="theme"]').forEach((b) => {
      const on = b.dataset.theme === th;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', String(on));
    });
    store.set('thfc-theme', th);
  }
  setTheme(store.get('thfc-theme', 'dark'));

  // hauteur visible de la zone centrale (la fenêtre « Nouveau post » la prend en entier)
  const setMainH = () => { const m = $('.main'); if (m) m.style.setProperty('--main-h', m.clientHeight + 'px'); };
  setMainH();
  window.addEventListener('resize', setMainH);

  /* ---------------- Éclaboussures de peinture (SVG) ---------------- */
  function splatSVG(seed) {
    let a = seed >>> 0;
    const rnd = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = (min, max) => min + rnd() * (max - min);
    const cx = 200, cy = 140, id = 'sp' + seed;
    const main = [], dark = [];
    // noyau : disques qui se chevauchent
    for (let i = 0; i < 9; i++) {
      const ang = r(0, Math.PI * 2), d = r(0, 34), rad = r(26, 52);
      main.push(`<circle cx="${(cx + Math.cos(ang) * d).toFixed(1)}" cy="${(cy + Math.sin(ang) * d * .7).toFixed(1)}" r="${rad.toFixed(1)}"/>`);
    }
    // jets irréguliers (peu nombreux, longueurs variées) terminés par une goutte
    const spikes = 6 + Math.floor(r(0, 4));
    for (let i = 0; i < spikes; i++) {
      const ang = r(0, Math.PI * 2);
      const len = 55 + Math.pow(rnd(), 2) * 120, w = r(3, 8);
      const ex = cx + Math.cos(ang) * len, ey = cy + Math.sin(ang) * len * .75;
      const px = Math.cos(ang + Math.PI / 2) * w, py = Math.sin(ang + Math.PI / 2) * w;
      const bend = r(-12, 12);
      main.push(`<path d="M${(cx + px).toFixed(1)} ${(cy + py).toFixed(1)} Q ${((cx + ex) / 2 + px * .25 + bend).toFixed(1)} ${((cy + ey) / 2 + py * .25 + bend).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q ${((cx + ex) / 2 - px * .25 + bend).toFixed(1)} ${((cy + ey) / 2 - py * .25 + bend).toFixed(1)} ${(cx - px).toFixed(1)} ${(cy - py).toFixed(1)} Z"/>`);
      if (rnd() > .3) main.push(`<ellipse cx="${(ex + Math.cos(ang) * 6).toFixed(1)}" cy="${(ey + Math.sin(ang) * 5).toFixed(1)}" rx="${r(3, 7).toFixed(1)}" ry="${r(2, 5).toFixed(1)}" transform="rotate(${(ang * 180 / Math.PI).toFixed(0)} ${(ex + Math.cos(ang) * 6).toFixed(1)} ${(ey + Math.sin(ang) * 5).toFixed(1)})"/>`);
    }
    // gouttelettes projetées : allongées dans le sens du jet, plus petites au loin
    for (let i = 0; i < 38; i++) {
      const ang = r(0, Math.PI * 2), d = 70 + Math.pow(rnd(), .7) * 140;
      const rad = Math.max(.8, (225 - d) / 26 * r(.3, 1));
      const x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d * .72;
      main.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rad * r(1.1, 1.9)).toFixed(1)}" ry="${rad.toFixed(1)}" transform="rotate(${(ang * 180 / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
    }
    // coulures vers le bas
    const drips = 2 + Math.floor(r(0, 3));
    for (let i = 0; i < drips; i++) {
      const x = cx + r(-45, 45), w = r(5, 10), h = r(40, 110), y = cy + r(10, 30);
      main.push(`<rect x="${(x - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(w / 2).toFixed(1)}"/>`);
      main.push(`<circle cx="${x.toFixed(1)}" cy="${(y + h).toFixed(1)}" r="${(w * .85).toFixed(1)}"/>`);
    }
    // ombre de la peinture (épaisseur)
    dark.push(`<use href="#${id}-shape" transform="translate(2.5 3.5)"/>`);
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="${id}-rough" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="4" seed="${seed}" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${id}-gloss" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/>
          <feSpecularLighting in="b" surfaceScale="3" specularConstant=".7" specularExponent="45" lighting-color="#fff" result="s">
            <fePointLight x="120" y="40" z="160"/>
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
          <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".12" k4="0"/>
        </filter>
        <g id="${id}-shape" filter="url(#${id}-rough)">${main.join('')}</g>
      </defs>
      <g fill="#2a0005" opacity=".9">${dark.join('')}</g>
      <g fill="#7d000f" filter="url(#${id}-gloss)"><use href="#${id}-shape"/></g>
    </svg>`;
  }
  $$('.splat').forEach((el) => { el.innerHTML = splatSVG(Number(el.dataset.seed) || 1); });

  /* ---------------- News ---------------- */
  const news = (CFG.news && CFG.news.length) ? CFG.news : ['Fan Center'];
  $('#ticker').textContent = '★ ' + news.join(' ★ ') + ' ★';

  /* ---------------- Skins ---------------- */
  const SKINS = {
    blackstar: 'Black Star', violet: 'Violet Night', cyber: 'Cyber Ice', silver: 'Silver Chrome',
    jaune: 'Sunny Yellow', rose: 'Bubblegum Pink', marine: 'Navy Night', bordeaux: 'Bordeaux Wine'
  };
  // couleur qui remplace le rouge de la photo de fond (null = on garde le rouge d'origine)
  const SKIN_TINT = {
    blackstar: null, violet: '#8a4dff', cyber: '#00c8f0', silver: '#c4c4c4',
    jaune: '#ffcc00', rose: '#ff4fa3', marine: '#1f3fa8', bordeaux: '#7a0a26'
  };
  const hexRgb = (h) => {
    h = String(h).trim().replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const rgbHex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const mixWhite = (hex, k) => rgbHex(hexRgb(hex).map((v) => v + (255 - v) * k));
  const PASTEL_VARS = { '--accent': 0.4, '--accent-text': 0.35, '--accent-light': 0.3, '--accent-mid': 0.45,
    '--accent-dark': 0.45, '--accent-deep': 0.5, '--neon': 0.45, '--neon-mid': 0.5, '--neon-glow': 0.55 };
  let curSkin = 'blackstar', curTone = 'normal';
  function applyColors() {
    const b = document.body;
    b.dataset.skin = curSkin;
    b.dataset.tone = curTone;
    // couleurs pastel : chaque couleur du skin est éclaircie (mélangée avec du blanc)
    Object.keys(PASTEL_VARS).forEach((k) => b.style.removeProperty(k));
    b.style.removeProperty('--on-accent');
    if (curTone === 'pastel') {
      const cs = getComputedStyle(b);
      Object.entries(PASTEL_VARS).forEach(([k, amt]) => {
        const v = cs.getPropertyValue(k).trim();
        if (/^#[0-9a-f]{3,6}$/i.test(v)) b.style.setProperty(k, mixWhite(v, amt));
      });
      b.style.setProperty('--on-accent', '#2b2b2b');
    }
    // photo de fond : le rouge devient la couleur du skin
    let tint = SKIN_TINT[curSkin];
    if (curTone === 'pastel') tint = mixWhite(tint || '#e0102e', 0.45);
    b.classList.toggle('recolor', !!tint);
    if (tint) {
      const [r, g, bl] = hexRgb(tint).map((v) => v / 255);
      // couleur = gris de base + « quantité de rouge » × couleur choisie ; un gris reste gris
      const row = (c) => [c, (1 - c) / 2, (1 - c) / 2, 0, 0].map((v) => v.toFixed(4)).join(' ');
      $('#skinMatrix').setAttribute('values', row(r) + '  ' + row(g) + '  ' + row(bl) + '  0 0 0 1 0');
    }
    $('#skinName').textContent = SKINS[curSkin] + (curTone === 'pastel' ? ' (pastel)' : '');
    $$('[data-action="skin"]').forEach((x) => x.setAttribute('aria-checked', String(x.dataset.skin === curSkin)));
    $$('[data-action="tone"]').forEach((x) => {
      const on = x.dataset.tone === curTone;
      x.classList.toggle('on', on);
      x.setAttribute('aria-checked', String(on));
    });
  }
  function setSkin(id, save) {
    curSkin = SKINS[id] ? id : 'blackstar';
    applyColors();
    if (save) { store.set('thfc-skin', curSkin); status('Skin : ' + SKINS[curSkin]); }
  }
  function setTone(tone, save) {
    curTone = tone === 'pastel' ? 'pastel' : 'normal';
    applyColors();
    if (save) store.set('thfc-tone', curTone);
  }
  curTone = store.get('thfc-tone', 'normal') === 'pastel' ? 'pastel' : 'normal';
  setSkin(store.get('thfc-skin', CFG.skin || 'blackstar'), false);

  /* ---------------- Onglets ---------------- */
  const TABS = ['accueil', 'lecteur', 'livre-dor', 'galerie', 'archive', 'actu', 'chat', 'jeu'];
  const TAB_LABELS = { accueil: t('tabHome'), lecteur: t('tabPlayer'), 'livre-dor': t('tabGuestbook'), galerie: t('tabGallery'), archive: t('tabArchive'), actu: t('tabFeed'), chat: t('tabChat'), jeu: t('tabGame') };

  let feedTarget = null; // post à montrer quand on arrive par un lien partagé (#actu-<id>)
  function showTab(id, focus) {
    if (/^actu-[\w-]+$/.test(id || '')) { feedTarget = id.slice(5); id = 'actu'; }
    if (!TABS.includes(id)) id = 'accueil';
    TABS.forEach((t) => {
      const on = t === id;
      const tab = $('#tab-' + t);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      $('#panel-' + t).hidden = !on;
    });
    document.body.dataset.tab = id;   // permet un fond différent selon l'onglet (ex. Fil d'actu)
    if (focus) $('#tab-' + id).focus();
    $('.main').scrollTop = 0;
    status(TAB_LABELS[id]);
    if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
    document.dispatchEvent(new CustomEvent('tabshown', { detail: id }));
    restoreWindow();
  }

  /* Clic de souris d'ordinateur : on fabrique un petit fichier WAV en mémoire,
     puis on le joue comme un son normal (fonctionne aussi en double-cliquant sur index.html). */
  const clickSoundUrl = (() => {
    try {
      const sr = 44100, n = Math.floor(sr * 0.13), x = new Float32Array(n);
      // « clic » quand on appuie, puis « clic » plus léger quand on relâche
      [[0.002, 1], [0.077, 0.6]].forEach(([dt, vol]) => {
        const start = Math.floor(dt * sr), nl = Math.floor(sr * 0.012), tl = Math.floor(sr * 0.03);
        let prev = 0, hp = 0;
        for (let i = 0; i < nl; i++) {           // claquement sec et aigu
          const w = (Math.random() * 2 - 1) * Math.pow(1 - i / nl, 6);
          hp = 0.6 * (hp + w - prev); prev = w;   // passe-haut léger : garde un peu de grave
          x[start + i] += hp * vol;
        }
        let ph = 0;
        for (let i = 0; i < tl; i++) {           // petite résonance de la coque en plastique
          const f = 750 * Math.pow(0.5, i / tl);
          ph += 2 * Math.PI * f / sr;
          x[start + i] += Math.sin(ph) * 0.6 * vol * Math.pow(1 - i / tl, 3);
        }
      });
      let peak = 0; x.forEach((v) => { peak = Math.max(peak, Math.abs(v)); });
      const gain = 0.95 / (peak || 1);           // son fort : on monte au maximum sans saturer
      const buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
      const str = (o, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); };
      str(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      str(36, 'data'); dv.setUint32(40, n * 2, true);
      for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i] * gain)) * 32767, true);
      return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    } catch (e) { return null; }
  })();
  // quelques lecteurs préchargés à l'avance : le son part sans délai, même en cliquant vite
  const clickPool = clickSoundUrl ? Array.from({ length: 4 }, () => {
    const a = new Audio(clickSoundUrl);
    a.preload = 'auto'; a.volume = 1; a.load();
    return a;
  }) : [];
  let clickIdx = 0;
  const clicksOn = () => store.get('thfc-clicks', true) !== false;
  function oldButtonSound() {
    if (!clickPool.length || !clicksOn()) return;
    const a = clickPool[clickIdx++ % clickPool.length];
    try { a.currentTime = 0; } catch (e) { /* pas encore prêt */ }
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  }

  /* Bruitage « message envoyé » quand un post ou une réponse part : un petit souffle puis un « bloop » */
  const sendSound = (() => {
    try {
      const sr = 44100, n = Math.floor(sr * 0.42), x = new Float32Array(n);
      // souffle : bruit filtré qui monte vers l'aigu (filtre passe-bande qui glisse)
      let y1 = 0, y2 = 0;
      const sw = Math.floor(sr * 0.24);
      for (let i = 0; i < sw; i++) {
        const k = i / sw;
        const f = 500 + 3800 * k * k, q = 3;
        const w = 2 * Math.PI * f / sr, al = Math.sin(w) / (2 * q);
        const b0 = al / (1 + al), a1 = -2 * Math.cos(w) / (1 + al), a2 = (1 - al) / (1 + al);
        const out = b0 * (Math.random() * 2 - 1) - a1 * y1 - a2 * y2;
        y2 = y1; y1 = out;
        x[i] += out * Math.sin(Math.PI * k) * 0.9;
      }
      // « bloop » : deux notes rapides qui montent
      [[0.2, 740, 0.09], [0.27, 1110, 0.13]].forEach(([t0, f, dur]) => {
        const s0 = Math.floor(t0 * sr), len = Math.floor(dur * sr);
        let ph = 0;
        for (let i = 0; i < len && s0 + i < n; i++) {
          const k = i / len;
          ph += 2 * Math.PI * f * (1 + 0.15 * k) / sr;
          x[s0 + i] += Math.sin(ph) * Math.min(1, i / (sr * 0.004)) * Math.pow(1 - k, 2) * 0.7;
        }
      });
      let peak = 0; x.forEach((v) => { peak = Math.max(peak, Math.abs(v)); });
      const gain = 0.8 / (peak || 1);
      const buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
      const str = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
      str(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      str(36, 'data'); dv.setUint32(40, n * 2, true);
      for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i] * gain)) * 32767, true);
      const el = new Audio(URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
      el.preload = 'auto'; el.load();
      return () => {
        try { el.currentTime = 0; } catch (e) { /* pas encore prêt */ }
        const pr = el.play();
        if (pr && pr.catch) pr.catch(() => {});
      };
    } catch (e) { return () => {}; }
  })();

  $$('.tab').forEach((tab) => tab.addEventListener('click', () => showTab(tab.dataset.tab)));
  // même clic sur les boutons du Lecteur : précédent, lecture/pause, suivant et pistes de la playlist
  // le son part au moment où on appuie sur le bouton (pas au relâchement)
  const SOUND_BTNS = '.tab, #btnPrev, #btnPlay, #btnNext, .track, .video:not(.placeholder), .page-arrow, .feed-act, .reply-send, .feed-sort, .repost-menu button, .fab-plus, #profilePlus, .folder, #folderBack, .tool-btn, .emoji-btn, #composeCancel, .me-bio-edit, .chat-friend, .chat-mini, .chat-req-btn, #chatSend, #chatGoFeed, #feedForm button, .avatar-link, .post-who, #profileDlg button';
  document.addEventListener('pointerdown', (e) => {
    if (e.button === 0 && e.target.closest(SOUND_BTNS)) oldButtonSound();
  });
  // au clavier (Entrée / Espace), le clic arrive sans pointeur : on joue le son à ce moment-là
  document.addEventListener('click', (e) => {
    if (e.detail === 0 && e.target.closest(SOUND_BTNS)) oldButtonSound();
  });
  $('.tabs').addEventListener('keydown', (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys) && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const cur = TABS.indexOf(document.activeElement.dataset.tab);
    let next = cur + (keys[e.key] || 0);
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = TABS.length - 1;
    showTab(TABS[(next + TABS.length) % TABS.length], true);
  });
  $$('[data-goto]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.goto)));
  window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

  /* ---------------- Vidéos YouTube (bas du Lecteur + rubrique Archive) ---------------- */
  // récupère l'identifiant de la vidéo quel que soit le format du lien
  const ytId = (url) => {
    url = String(url || '').trim();
    const m = url.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/);
    return m ? m[1] : (/^[\w-]{11}$/.test(url) ? url : null);
  };

  // opts : row (où vont les cases), form (où vont les lignes de liens, sinon sous chaque case),
  //        list (vidéos de config.js), total (nombre de cases), key (mémoire du navigateur)
  function videoBlock(opts) {
    const { row, form, key } = opts;
    if (!row) return;
    const list = Array.isArray(opts.list) ? opts.list : [];
    const total = Math.max(Number(opts.total) || 0, list.length);
    // liens collés dans les cases du site (gardés dans ce navigateur)
    const saved = store.get(key, {});
    const isFixed = (i) => !!(list[i] && list[i].fixe && list[i].lien);
    const useSaved = (i) => saved[i] !== undefined && !isFixed(i);
    const linkOf = (i) => (useSaved(i) ? saved[i] : (list[i] && list[i].lien) || '');
    const titleOf = (i) => (useSaved(i) ? '' : (list[i] && list[i].titre) || '');

    function makeSlot(i) {
      const id = ytId(linkOf(i)), titre = titleOf(i);
      if (!id) {
        const ph = document.createElement('div');
        ph.className = 'video placeholder';
        ph.textContent = t('videoPh', { n: i + 1 });
        return ph;
      }
      // vignette d'abord, le vrai lecteur YouTube ne se charge qu'au clic
      const btn = document.createElement('button');
      btn.className = 'video';
      btn.setAttribute('aria-label', t('watch', { t: titre || t('theVideo', { n: i + 1 }) }));
      btn.innerHTML = '<img alt="" loading="lazy"><span class="video-play">►</span>';
      $('img', btn).src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
      if (titre) {
        const t = document.createElement('span');
        t.className = 'video-title';
        t.textContent = titre;
        btn.appendChild(t);
      }
      btn.addEventListener('click', () => {
        // YouTube refuse de jouer dans une page ouverte en double-cliquant (file://) : on ouvre alors YouTube
        if (!/^https?:$/.test(location.protocol)) {
          window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
          return;
        }
        const box = document.createElement('div');
        box.className = 'video';
        const f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
        f.title = titre || 'YouTube';
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.allowFullscreen = true;
        box.appendChild(f);
        btn.replaceWith(box);
      });
      return btn;
    }

    const lines = [], cells = [];
    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.className = 'video-cell';
      const slot = document.createElement('div');
      slot.className = 'video-slot';
      slot.appendChild(makeSlot(i));
      cell.appendChild(slot);
      row.appendChild(cell);
      cells.push(cell);

      // la ligne où on colle le lien de cette case
      const line = document.createElement('label');
      line.className = 'video-link';
      line.innerHTML = '<span class="video-link-num"></span><input class="input" type="url" spellcheck="false">';
      $('input', line).placeholder = t('pasteLink');
      $('.video-link-num', line).textContent = t('videoN', { n: i + 1 });
      const input = $('input', line);
      input.value = linkOf(i);
      if (form) lines.push(line); else cell.appendChild(line);
      if (isFixed(i)) {
        // vidéo verrouillée : le lien reste toujours le même
        input.readOnly = true;
        line.classList.add('locked');
        line.title = t('locked');
        continue;
      }
      const apply = () => {
        const v = input.value.trim();
        if (v && !ytId(v)) { line.classList.add('bad'); status(t('badLink', { n: i + 1 })); return; }
        line.classList.remove('bad');
        saved[i] = v;
        store.set(key, saved);
        slot.replaceChildren(makeSlot(i));
        if (v) { cell.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); status(t('videoAdded', { n: i + 1 })); }
      };
      input.addEventListener('change', apply);
      input.addEventListener('paste', () => setTimeout(apply, 0));
    }

    // lignes de liens rangées par pages de 8, avec des flèches pour changer de page
    if (form) pagedLinks(form, lines, cells, opts.pageSize || 8);
  }

  function pagedLinks(form, lines, cells, size) {
    const pages = [];
    for (let i = 0; i < lines.length; i += size) {
      const pg = document.createElement('div');
      pg.className = 'video-page';
      lines.slice(i, i + size).forEach((l) => pg.appendChild(l));
      pages.push(pg);
    }
    const prev = document.createElement('button');
    const next = document.createElement('button');
    prev.className = next.className = 'btn page-arrow';
    prev.textContent = '◄'; prev.setAttribute('aria-label', t('prevPage'));
    next.textContent = '►'; next.setAttribute('aria-label', t('nextPage'));
    const view = document.createElement('div');
    view.className = 'video-pages';
    pages.forEach((pg) => view.appendChild(pg));
    const count = document.createElement('div');
    count.className = 'page-count';
    form.append(prev, view, next, count);

    let cur = 0;
    function show(n, dir) {
      cur = (n + pages.length) % pages.length;
      pages.forEach((pg, j) => {
        pg.hidden = j !== cur;
        pg.classList.remove('from-left', 'from-right');
      });
      if (dir) {
        const pg = pages[cur];
        void pg.offsetWidth; // relance l'animation
        pg.classList.add(dir > 0 ? 'from-right' : 'from-left');
      }
      count.textContent = t('page', { a: cur + 1, b: pages.length });
      const many = pages.length > 1;
      prev.disabled = next.disabled = !many;
      // la bande de vidéos suit : elle se place sur la première vidéo de la page
      const c = cells[cur * size];
      if (dir && c) c.parentElement.scrollTo({ left: c.offsetLeft - cells[0].offsetLeft, behavior: 'smooth' });
    }
    prev.addEventListener('click', () => show(cur - 1, -1));
    next.addEventListener('click', () => show(cur + 1, 1));
    show(0, 0);
  }

  videoBlock({ row: $('#videoRow'), form: $('#videoLinks'), list: CFG.videos, total: CFG.cadresVideos || 8, key: 'thfc-videos' });
  /* Archive : des dossiers (Episodes, Story…) ; on clique sur un dossier pour voir ses vidéos */
  (function archiveFolders() {
    const wrap = $('#archiveFolders');
    if (!wrap) return;
    // ancien format (simple liste de vidéos) : un seul dossier
    let folders = Array.isArray(CFG.archive) ? CFG.archive : [];
    if (folders.length && !folders[0].videos && folders[0].lien !== undefined) folders = [{ nom: 'Archive', videos: folders }];
    // les liens collés avant l'arrivée des dossiers passent dans le premier dossier (Episodes)
    const oldSaved = store.get('thfc-archive', null);
    if (oldSaved && Object.keys(oldSaved).length && store.get('thfc-archive-0', null) === null) {
      store.set('thfc-archive-0', oldSaved);
    }
    const view = $('#folderView'), grid = $('#archiveGrid');
    function openFolder(i) {
      const f = folders[i];
      wrap.hidden = true;
      view.hidden = false;
      document.body.classList.add('folder-open');   // dossier ouvert : fond sombre (ou clair)
      $('#folderPath').textContent = '📂 ' + t('tabArchive') + ' › ' + f.nom;
      grid.textContent = '';
      videoBlock({ row: grid, list: f.videos || [], total: f.cases || CFG.cadresArchive || 10, key: 'thfc-archive-' + i });
      status(t('tabArchive') + ' › ' + f.nom);
      $('.main').scrollTop = 0;
    }
    function closeFolder() {
      document.body.classList.remove('folder-open');
      view.hidden = true;
      wrap.hidden = false;
      $$('.folder', wrap).forEach((b, i) => paintFolder(b, folders[i], i));
      grid.textContent = '';
      status(t('tabArchive'));
    }
    // liens des vidéos d'un dossier (config.js + cases remplies sur le site), pour les aperçus
    const linksOf = (f, i) => {
      const saved = store.get('thfc-archive-' + i, {}) || {};
      const total = Math.max(f.cases || CFG.cadresArchive || 10, (f.videos || []).length);
      const out = [];
      for (let k = 0; k < total; k++) {
        const v = (f.videos || [])[k];
        const link = v && v.fixe && v.lien ? v.lien : (saved[k] !== undefined ? saved[k] : (v && v.lien) || '');
        if (link && ytId(link)) out.push(ytId(link));
      }
      return out;
    };
    function paintFolder(b, f, i) {
      const ids = linksOf(f, i);
      const papers = $('.fx-papers', b);
      papers.textContent = '';
      // jusqu'à 3 aperçus de vidéos qui dépassent du dossier (sinon des feuilles vides)
      for (let k = 0; k < 3; k++) {
        const sheet = document.createElement('span');
        sheet.className = 'fx-paper';
        if (ids[k]) {
          const img = document.createElement('img');
          img.src = 'https://i.ytimg.com/vi/' + ids[k] + '/mqdefault.jpg';
          img.alt = '';
          img.loading = 'lazy';
          sheet.appendChild(img);
        } else sheet.classList.add('blank');
        papers.appendChild(sheet);
      }
      $('.fx-badge', b).textContent = ids.length;
      $('.fx-badge', b).classList.toggle('zero', !ids.length);
      $('.folder-count', b).textContent = t('nVideos', { n: ids.length });
    }
    folders.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'folder';
      b.innerHTML = '<span class="fx" aria-hidden="true"><span class="fx-back"></span><span class="fx-papers"></span>' +
        '<span class="fx-front"><span class="fx-name"></span><span class="fx-star">★</span></span><span class="fx-badge"></span></span>' +
        '<span class="folder-count"></span>';
      $('.fx-name', b).textContent = f.nom;
      b.setAttribute('aria-label', f.nom);
      paintFolder(b, f, i);
      b.addEventListener('click', () => openFolder(i));
      wrap.appendChild(b);
    });
    $('#folderBack').addEventListener('click', closeFolder);
    // revenir sur l'onglet Archive ramène à la liste des dossiers
    document.addEventListener('tabshown', (e) => { if (e.detail === 'archive' && !view.hidden) closeFolder(); });
  })();

  /* ---------------- Fenêtre ---------------- */
  const win = $('#win');
  const taskItem = $('#taskItem');
  const deskIcon = $('#deskIcon');

  function restoreWindow() {
    win.hidden = false;
    deskIcon.hidden = true;
    taskItem.hidden = false;
    taskItem.classList.remove('inactive');
  }
  function minimizeWindow() {
    win.hidden = true;
    taskItem.classList.add('inactive');
  }
  function closeWindow() {
    win.hidden = true;
    taskItem.hidden = true;
    deskIcon.hidden = false;
    // la musique continue : seul le bouton pause du lecteur l'arrête
    deskIcon.focus();
  }
  function toggleMaximize() {
    const max = win.classList.toggle('maximized');
    $('#btnMax').setAttribute('aria-label', max ? t('restore') : t('maximize'));
  }

  $('#btnMin').addEventListener('click', minimizeWindow);
  $('#btnMax').addEventListener('click', toggleMaximize);
  $('#btnClose').addEventListener('click', closeWindow);
  $('.titlebar', win).addEventListener('dblclick', (e) => { if (!e.target.closest('button')) toggleMaximize(); });
  taskItem.addEventListener('click', () => (win.hidden ? restoreWindow() : minimizeWindow()));
  deskIcon.addEventListener('dblclick', restoreWindow);
  deskIcon.addEventListener('click', restoreWindow);

  /* ---------------- Menus & actions ---------------- */
  function closeMenus() {
    $$('.menu-btn').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    $$('.menu-list').forEach((l) => { l.hidden = true; });
    $('#startMenu').hidden = true;
    $('#startBtn').setAttribute('aria-expanded', 'false');
  }

  $$('.menu').forEach((menu) => {
    const btn = $('.menu-btn', menu);
    const list = $('.menu-list', menu);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = list.hidden;
      closeMenus();
      if (open) {
        list.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        $('button', list).focus();
      }
    });
    // survoler un autre menu quand un menu est déjà ouvert
    btn.addEventListener('mouseenter', () => {
      if ($$('.menu-list').some((l) => !l.hidden) && list.hidden) btn.click();
    });
    list.addEventListener('keydown', (e) => {
      const items = $$('button', list);
      const i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
  });

  $('#startBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const sm = $('#startMenu');
    const open = sm.hidden;
    closeMenus();
    if (open) {
      sm.hidden = false;
      $('#startBtn').setAttribute('aria-expanded', 'true');
      $('button', sm).focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-list, .startmenu')) closeMenus();
  });

  // menu Affichage : activer / couper le bruit de souris
  function paintClicks() {
    const b = $('#miClicks');
    if (!b) return;
    b.textContent = t(clicksOn() ? 'miClicksOn' : 'miClicksOff');
    b.setAttribute('aria-checked', String(clicksOn()));
  }
  paintClicks();
  const ACTIONS = {
    tab: (el) => showTab(el.dataset.tab),
    close: closeWindow,
    maximize: () => { restoreWindow(); toggleMaximize(); },
    theme: (el) => { setTheme(el.dataset.theme); status(el.textContent.trim()); },
    clicks: () => { store.set('thfc-clicks', !clicksOn()); paintClicks(); status(t(clicksOn() ? 'clicksOnMsg' : 'clicksOffMsg')); },
    tone: (el) => { setTone(el.dataset.tone, true); status(el.textContent.trim()); },
    fullscreen: () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    },
    skin: (el) => setSkin(el.dataset.skin, true),
    about: () => {
      const mail = String((window.FAN_CENTER || {}).contact || '').trim();
      $('#aboutContactWrap').hidden = !mail;
      if (mail) { $('#aboutContact').textContent = mail; $('#aboutContact').href = 'mailto:' + mail; }
      openDialog($('#about'));
    },
    // changer de langue : on mémorise puis on recharge la page dans la nouvelle langue
    lang: (el) => {
      try { localStorage.setItem('thfc-lang', JSON.stringify(el.dataset.lang)); } catch (e) { /* rien */ }
      location.reload();
    },
    'clear-guestbook': () => {
      if (!guestbook.entries.length) { status(t('gbAlreadyEmpty')); return; }
      if (window.confirm(t('gbConfirm'))) guestbook.clear();
    }
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !ACTIONS[el.dataset.action]) return;
    closeMenus();
    ACTIONS[el.dataset.action](el);
  });

  /* ---------------- Dialogues ---------------- */
  let lastFocus = null;
  function openDialog(dlg) {
    lastFocus = document.activeElement;
    dlg.classList.remove('closing');
    dlg.hidden = false;
    const f = $('[data-close], .tb-close', dlg);
    if (f) f.focus();
  }
  function closeDialog(dlg) {
    if (!dlg || dlg.hidden) return;
    // le profil repart en glissant vers la droite
    if (dlg.id === 'profileDlg' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (dlg.classList.contains('closing')) return;
      dlg.classList.add('closing');
      setTimeout(() => { dlg.classList.remove('closing'); dlg.hidden = true; }, 250);
    } else dlg.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  $$('[data-close]').forEach((b) => b.addEventListener('click', () => closeDialog(b.closest('.lightbox'))));

  /* ---------------- Fond d'écran au choix (enregistré sur cet appareil) ---------------- */
  (function background() {
    const KEY = 'thfc-bg', MINE = 'thfc-bg-mine';
    const choices = () => {
      const list = [{ id: 'default', src: CFG.photoGroupe, label: t('bgDefault') }];
      const local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
      (CFG.galerie || []).forEach((p) => { if (p && p.image && (!p.local || local)) list.push({ id: 'g:' + p.image, src: p.image, label: p.legende || '', credit: p.credit, cadrage: p.cadrage }); });
      return list;
    };
    function apply() {
      const sel = store.get(KEY, 'default');
      const box = $('#groupPhoto'), img = $('#groupPhotoImg'), credit = $('#bgCredit');
      let src = CFG.photoGroupe, cred = '', pos = '';
      if (sel === 'none') src = '';
      else if (sel === 'mine') src = store.get(MINE, '') || CFG.photoGroupe;
      else if (String(sel).startsWith('g:')) {
        const c = choices().find((x) => x.id === sel);
        if (c) { src = c.src; cred = c.credit ? '📷 ' + c.credit : ''; pos = c.cadrage || ''; }
      }
      box.hidden = !src;
      if (src) img.src = src;
      img.style.objectPosition = pos || '';
      credit.hidden = !cred;
      credit.textContent = cred;
    }
    function paint() {
      const grid = $('#bgGrid'), sel = store.get(KEY, 'default');
      grid.textContent = '';
      const add = (id, label, src, onClick) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bg-choice' + (sel === id ? ' on' : '');
        b.setAttribute('aria-pressed', String(sel === id));
        if (src) { const i = document.createElement('img'); i.src = src; i.alt = ''; i.loading = 'lazy'; b.appendChild(i); }
        else { const sw = document.createElement('span'); sw.className = 'bg-swatch'; b.appendChild(sw); }
        const l = document.createElement('span'); l.className = 'bg-label'; l.textContent = label; b.appendChild(l);
        b.addEventListener('click', onClick || (() => { store.set(KEY, id); apply(); paint(); $('#bgMsg').textContent = t('bgSaved'); $('#bgMsg').classList.add('ok'); }));
        grid.appendChild(b);
      };
      add('mine', t('bgMine'), store.get(MINE, '') || '', () => $('#bgFile').click());
      add('none', t('bgNone'), '');
      choices().forEach((c) => add(c.id, c.label, c.src));
    }
    // ma propre photo : réduite puis gardée dans le navigateur
    $('#bgFile').addEventListener('change', () => {
      const f = $('#bgFile').files[0];
      $('#bgFile').value = '';
      if (!f || !/^image\//.test(f.type)) return;
      const url = URL.createObjectURL(f);
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        let q = 0.82, out = c.toDataURL('image/jpeg', q);
        while (out.length > 1500000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
        store.set(MINE, out);
        if (store.get(MINE, '') !== out) { $('#bgMsg').textContent = t('bgTooBig'); $('#bgMsg').classList.remove('ok'); return; }
        store.set(KEY, 'mine'); apply(); paint();
        $('#bgMsg').textContent = t('bgSaved'); $('#bgMsg').classList.add('ok');
      };
      im.onerror = () => URL.revokeObjectURL(url);
      im.src = url;
    });
    ACTIONS.background = () => { $('#bgMsg').textContent = ''; paint(); openDialog($('#bgDlg')); };
    apply();
  })();
  $$('.lightbox').forEach((lb) => lb.addEventListener('click', (e) => { if (e.target === lb) closeDialog(lb); }));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = $$('.lightbox').find((l) => !l.hidden);
    if (open) closeDialog(open);
    else closeMenus();
  });

  /* Compteur de visites : compté par le serveur, affiché seulement pour la créatrice (voir le fil d'actu) */

  /* ---------------- Horloge ---------------- */
  function tickClock() {
    const d = new Date();
    $('#clock').textContent = pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  tickClock();
  setInterval(tickClock, 10000);

  /* ---------------- Concert & compte à rebours ----------------
     Chaque fan peut mettre SA date, SA ville et SA salle (bouton « modifier »).
     C'est gardé seulement sur son appareil : les autres ne le voient pas. */
  let concert = {}, concertDate = null, validDate = false;
  function paintConcert() {
    const mine = store.get('thfc-concert', null);
    concert = (mine && mine.date) ? mine : (CFG.concert || {});
    concertDate = concert.date ? new Date(concert.date) : null;
    validDate = !!concertDate && !isNaN(concertDate);
    const real = (v, ph) => (v && v !== ph ? v : '');
    $('#concertVenue').textContent = real(concert.salle, '[SALLE]') || t('venue');
    const city = real(concert.ville, '[VILLE]');
    if (validDate) {
      const fmt = concertDate.toLocaleDateString(I18N.locale, { day: 'numeric', month: 'long', year: 'numeric' });
      $('#concertWhen').textContent = fmt + (city ? ' · ' + city : '');
    } else {
      $('#concertWhen').textContent = t('date') + ' · ' + (city || t('city'));
      $('#countdown').textContent = '[00] ' + t('unitD') + '  [00] ' + t('unitH') + '  [00] ' + t('unitMin');
    }
    tickCountdown();
  }
  // fenêtre « Mon prochain concert »
  const toLocalInput = (d) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 6e4); return z.toISOString().slice(0, 16); };
  $$('[data-concert-edit]').forEach((b) => b.addEventListener('click', () => {
    const mine = store.get('thfc-concert', null) || {};
    $('#concertDate').value = mine.date ? toLocalInput(new Date(mine.date)) : '';
    $('#concertCity').value = mine.ville || '';
    $('#concertHall').value = mine.salle || '';
    $('#concertClear').hidden = !mine.date;
    openDialog($('#concertDlg'));
    setTimeout(() => $('#concertDate').focus(), 50);
  }));
  $('#concertForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new Date($('#concertDate').value);
    if (isNaN(d)) return;
    store.set('thfc-concert', { date: d.toISOString(), ville: $('#concertCity').value.trim(), salle: $('#concertHall').value.trim() });
    closeDialog($('#concertDlg'));
    paintConcert();
    status(t('concertSaved'));
  });
  $('#concertClear').addEventListener('click', () => {
    try { localStorage.removeItem('thfc-concert'); } catch (er) { /* rien */ }
    closeDialog($('#concertDlg'));
    paintConcert();
  });

  function tickCountdown() {
    const el = $('#countdown');
    if (!validDate) return;
    let ms = concertDate - Date.now();
    if (ms <= 0) { el.textContent = t('bigNight'); return; }
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4); ms -= m * 6e4;
    const s = Math.floor(ms / 1e3);
    el.textContent = pad(d) + ' ' + t('unitD') + '  ' + pad(h) + ' ' + t('unitH') + '  ' + pad(m) + ' ' + t('unitMin') + '  ' + pad(s) + ' ' + t('unitS');
  }
  paintConcert();
  setInterval(tickCountdown, 1000);   // démarre tout seul dès qu'une date est entrée

  /* ---------------- Lecteur ---------------- */
  /* ----------------------------------------------------------
     Lecteur YouTube qui se comporte comme un <audio> : mêmes fonctions
     (play, pause, currentTime, duration, volume, événements…), pour que
     le lecteur du site marche pareil avec les MP3 ou avec YouTube.
     ---------------------------------------------------------- */
  function ytAudio(holder) {
    const ev = new EventTarget();
    const fire = (n) => ev.dispatchEvent(new Event(n));
    let yp = null, ready = false, vid = '', loaded = '', vol = 0.8, st = -1, want = false, timer = null;
    const tick = (on) => { clearInterval(timer); timer = on ? setInterval(() => fire('timeupdate'), 250) : null; };
    const apiReady = new Promise((res) => {
      if (window.YT && window.YT.Player) return res();
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    });
    function go() {
      if (!ready || !vid) return;
      if (loaded !== vid) { loaded = vid; if (want) yp.loadVideoById(vid); else yp.cueVideoById(vid); }
      else if (want) yp.playVideo();
    }
    apiReady.then(() => {
      const el = document.createElement('div');
      holder.appendChild(el);
      yp = new YT.Player(el, {
        width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1, origin: location.origin },
        events: {
          onReady: () => { ready = true; yp.setVolume(Math.round(vol * 100)); go(); fire('loadedmetadata'); },
          onStateChange: (e) => {
            st = e.data;
            if (st === 1) { want = true; tick(true); fire('play'); fire('loadedmetadata'); }
            else if (st === 2) { want = false; tick(false); fire('timeupdate'); fire('pause'); }
            else if (st === 0) { want = false; tick(false); fire('ended'); }
            else if (st === 5) fire('loadedmetadata');
          },
          onError: () => { tick(false); fire('error'); }
        }
      });
    });
    return {
      addEventListener: (n, f, o) => ev.addEventListener(n, f, o),
      removeEventListener: (n, f) => ev.removeEventListener(n, f),
      play() { want = true; go(); return Promise.resolve(); },
      pause() { want = false; if (ready) yp.pauseVideo(); },
      load() { /* rien */ },
      removeAttribute() { vid = ''; loaded = ''; want = false; if (ready) yp.stopVideo(); tick(false); },
      set src(id) { vid = id; go(); },
      get src() { return vid; },
      get paused() { return !want; },
      get ended() { return st === 0; },
      get currentTime() { return ready && loaded ? yp.getCurrentTime() || 0 : 0; },
      set currentTime(v) { if (ready && loaded) { yp.seekTo(v, true); fire('timeupdate'); } },
      get duration() { const d = ready && loaded ? yp.getDuration() : 0; return d > 0 ? d : NaN; },
      get volume() { return vol; },
      set volume(v) { vol = v; if (ready) yp.setVolume(Math.round(v * 100)); }
    };
  }

  const player = (function () {
    const tracks = (CFG.pistes && CFG.pistes.length) ? CFG.pistes : [{ titre: '', fichier: '' }];
    // source de la musique : "mp3" (fichiers du dossier musique) ou "youtube" (clips officiels, pour la version publique)
    // on peut essayer l'autre mode en ajoutant ?musique=youtube ou ?musique=mp3 à l'adresse
    // en ligne (pas sur ton ordinateur), c'est toujours YouTube : les MP3 ne sont pas publiés
    const onMyComputer = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
    const MODE = new URLSearchParams(location.search).get('musique') || (onMyComputer ? CFG.musique : 'youtube') || 'mp3';
    const YT_MODE = MODE === 'youtube';
    const srcOf = (t) => ((t && (YT_MODE ? t.youtube : t.fichier)) || '');
    if (YT_MODE) { $('#playerTv').hidden = false; document.body.classList.add('music-yt'); }
    // titre affiché : les cases encore vides « [TITRE DE LA PISTE n] » sont traduites
    const trackTitle = (tr, i) => {
      const s = (tr && tr.titre) || '';
      return (!s || /^\[TITRE DE LA PISTE \d+\]$/.test(s)) ? I18N.t('trackPlaceholder', { n: i + 1 }) : s;
    };
    const DEMO_DURATION = 210; // secondes, pour les pistes sans fichier
    const audio = YT_MODE ? ytAudio($('#playerTv')) : $('#audio');
    const BAR_COUNT = 22;
    const viz = $('#viz');
    const bars = [];
    const levels = new Array(BAR_COUNT).fill(0.08);
    let idx = 0;
    let playing = false;
    let demo = true;
    let demoPos = 0;
    let lastT = 0;
    let ctx = null, analyser = null, freq = null;

    for (let i = 0; i < BAR_COUNT; i++) {
      const b = document.createElement('div');
      b.className = 'viz-bar';
      viz.appendChild(b);
      bars.push(b);
    }

    const list = $('#playlist');
    tracks.forEach((t, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'btn track';
      btn.innerHTML = '<span class="track-num"></span><span class="track-title"></span>';
      $('.track-num', btn).textContent = pad(i + 1);
      $('.track-title', btn).textContent = trackTitle(t, i);
      btn.addEventListener('click', () => { load(i); play(); });
      li.appendChild(btn);
      list.appendChild(li);
    });

    // barre de recherche : filtre la playlist pendant qu'on tape (sans tenir compte des accents ni des majuscules)
    (function search() {
      const input = $('#plSearch'), empty = $('#plEmpty');
      if (!input) return;
      const norm = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9ß]+/g, ' ').trim();
      const items = [...list.children].map((li, i) => ({ li, key: norm(trackTitle(tracks[i], i)) + ' ' + pad(i + 1) }));
      input.addEventListener('input', () => {
        const q = norm(input.value);
        let shown = 0;
        items.forEach((it) => {
          const ok = !q || q.split(' ').every((w) => it.key.includes(w));
          it.li.hidden = !ok;
          if (ok) shown++;
        });
        empty.hidden = shown > 0;
        list.scrollTop = 0;
      });
      // Échap vide la recherche
      input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && input.value) { e.stopPropagation(); input.value = ''; input.dispatchEvent(new Event('input')); } });
    })();

    const fmtTime = (s) => (isFinite(s) ? Math.floor(s / 60) + ':' + pad(Math.floor(s % 60)) : '0:00');

    function note(text) {
      const n = $('#playerNote');
      n.hidden = !text;
      n.textContent = text || '';
    }

    function setupAnalyser() {
      // Web Audio ne fonctionne qu'en http(s) : en file:// le son serait coupé.
      if (YT_MODE || ctx || !/^https?:$/.test(location.protocol)) return;
      // sur téléphone/tablette on ne branche pas l'analyseur : le téléphone le met en veille
      // quand l'écran se verrouille, ce qui coupait la musique (le visualiseur reste animé quand même)
      if (window.matchMedia && matchMedia('(pointer: coarse)').matches) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        ctx = new AC();
        const src = ctx.createMediaElementSource(audio);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        freq = new Uint8Array(analyser.frequencyBinCount);
        src.connect(analyser);
        analyser.connect(ctx.destination);
      } catch (e) { ctx = null; analyser = null; }
    }

    function load(i) {
      idx = (i + tracks.length) % tracks.length;
      const t = tracks[idx];
      demoPos = 0;
      demo = !srcOf(t);
      audio.pause();
      if (demo) {
        audio.removeAttribute('src');
        audio.load();
        note(I18N.t('demoNote'));
      } else {
        audio.src = srcOf(t);
        note('');
      }
      $$('.track', list).forEach((b, j) => b.setAttribute('aria-current', String(j === idx)));
      // garde la piste en cours visible dans la playlist qui défile
      const cur = $$('.track', list)[idx];
      if (cur) {
        const top = cur.offsetTop, bottom = top + cur.offsetHeight;
        if (top < list.scrollTop) list.scrollTop = top;
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
      }
      $('#nowPlaying').textContent = I18N.t('track') + ' ' + pad(idx + 1);
      $('#nowTitle').textContent = trackTitle(t, idx);
      render();
    }

    function play() {
      playing = true;
      if (!demo) {
        setupAnalyser();
        if (ctx && ctx.state === 'suspended') ctx.resume();
        audio.play().catch(() => {
          demo = true;
          note(I18N.t('cantPlay', { f: srcOf(tracks[idx]) }));
        });
      }
      status(I18N.t('nowPlaying', { t: trackTitle(tracks[idx], idx) }));
      render();
    }

    function pause() {
      playing = false;
      audio.pause();
      render();
    }

    function duration() { return demo ? DEMO_DURATION : audio.duration; }
    function position() { return demo ? demoPos : audio.currentTime; }

    function seek(frac) {
      frac = Math.min(1, Math.max(0, frac));
      if (demo) demoPos = frac * DEMO_DURATION;
      else if (isFinite(audio.duration)) audio.currentTime = frac * audio.duration;
      render();
    }

    function render() {
      $('#playStatus').textContent = playing ? I18N.t('playing') : I18N.t('paused');
      const pb = $('#btnPlay');
      pb.textContent = playing ? '❚❚' : '►';
      pb.setAttribute('aria-label', playing ? I18N.t('pause') : I18N.t('play'));
      const dur = duration();
      const pos = position();
      const pct = dur && isFinite(dur) ? (pos / dur) * 100 : 0;
      $('#progressFill').style.width = pct + '%';
      $('#progress').setAttribute('aria-valuenow', String(Math.round(pct)));
      $('#timeCur').textContent = fmtTime(pos);
      $('#timeDur').textContent = fmtTime(dur);
    }

    function frame(t) {
      const dt = lastT ? (t - lastT) / 1000 : 0;
      lastT = t;
      if (playing && demo) {
        demoPos += dt;
        if (demoPos >= DEMO_DURATION) { load(idx + 1); }
        render();
      }
      let real = false;
      if (playing && analyser && !demo) {
        analyser.getByteFrequencyData(freq);
        real = freq.some((v) => v > 0);
      }
      for (let i = 0; i < BAR_COUNT; i++) {
        let target;
        if (!playing) target = 0.08;
        else if (real) target = 0.08 + (freq[Math.floor(i * freq.length / BAR_COUNT)] / 255) * 0.92;
        else {
          const wave = Math.sin(t / 180 + i * 0.9) * 0.5 + 0.5;
          target = 0.15 + wave * 0.55 + Math.random() * 0.3;
        }
        levels[i] += (target - levels[i]) * (real ? 0.6 : 0.25);
        bars[i].style.height = Math.min(100, levels[i] * 100) + '%';
      }
      requestAnimationFrame(frame);
    }

    audio.addEventListener('timeupdate', render);
    audio.addEventListener('loadedmetadata', render);
    audio.addEventListener('ended', () => { load(idx + 1); play(); });
    audio.addEventListener('error', () => {
      if (!srcOf(tracks[idx])) return;
      demo = true;
      note(YT_MODE ? I18N.t('ytUnavailable') : I18N.t('notFound', { f: srcOf(tracks[idx]) }));
      render();
    });

    /* --- la musique ne se coupe jamais toute seule --- */
    // si le navigateur met l'effet audio en veille (onglet en arrière-plan), on le réveille
    // si le téléphone a quand même coupé la musique pendant qu'on était ailleurs,
    // elle repart toute seule dès qu'on revient sur l'appli
    let resumeOnReturn = false;
    document.addEventListener('visibilitychange', () => {
      if (playing && ctx && ctx.state === 'suspended') ctx.resume();
      if (!document.hidden && resumeOnReturn) {
        resumeOnReturn = false;
        if (!playing) { play(); updateSession(); }
      }
    });
    // si le système coupe le son (appel téléphonique…), les boutons restent justes
    audio.addEventListener('pause', () => {
      if (userPaused) return;
      // on attend un peu : en changeant de piste, le lecteur fait une courte pause normale
      setTimeout(() => {
        if (playing && !demo && audio.paused && !audio.ended) {
          if (document.hidden) resumeOnReturn = true;
          playing = false; render(); updateSession();
        }
      }, 400);
    });
    audio.addEventListener('play', () => { if (!playing) { playing = true; render(); updateSession(); } });
    let userPaused = false;
    // commandes sur l'écran verrouillé du téléphone / touches multimédia de l'ordinateur
    function updateSession() {
      if (!('mediaSession' in navigator)) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: trackTitle(tracks[idx], idx), artist: 'Tokio Hotel', album: 'Fan Center',
          artwork: CFG.photoGroupe ? [{ src: CFG.photoGroupe, sizes: '512x512' }] : []
        });
        navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
      } catch (e) { /* rien */ }
    }
    if ('mediaSession' in navigator) {
      const ms = navigator.mediaSession;
      const on = (k, f) => { try { ms.setActionHandler(k, f); } catch (e) { /* non géré */ } };
      on('play', () => { play(); updateSession(); });
      on('pause', () => { userPaused = true; pause(); userPaused = false; updateSession(); });
      on('previoustrack', () => { const was = playing; load(idx - 1); if (was) play(); updateSession(); });
      on('nexttrack', () => { const was = playing; load(idx + 1); if (was) play(); updateSession(); });
    }
    // avant un rechargement (changement de langue…) on retient la musique, et on la reprend après
    window.addEventListener('pagehide', () => {
      try { sessionStorage.setItem('thfc-music', JSON.stringify({ idx, time: position(), playing })); } catch (e) { /* rien */ }
    });
    (function resumeMusic() {
      let st = null;
      try { st = JSON.parse(sessionStorage.getItem('thfc-music')); sessionStorage.removeItem('thfc-music'); } catch (e) { st = null; }
      if (!st || typeof st.idx !== 'number') return;
      load(st.idx);
      const seekTo = () => { if (!demo && isFinite(audio.duration)) audio.currentTime = Math.min(st.time || 0, audio.duration - 1); else demoPos = st.time || 0; render(); };
      if (demo) seekTo(); else audio.addEventListener('loadedmetadata', seekTo, { once: true });
      if (!st.playing) return;
      play();
      // si le navigateur bloque la reprise automatique, un bouton propose de relancer
      audio.play().catch(() => {
        playing = false; render();
        const b = document.createElement('button');
        b.className = 'btn btn-accent resume-music';
        b.textContent = I18N.t('resume');
        b.addEventListener('click', () => { play(); b.remove(); });
        document.body.appendChild(b);
        document.addEventListener('pointerdown', function once(e) { if (e.target !== b) { play(); b.remove(); } document.removeEventListener('pointerdown', once); });
      });
    })();

    $('#btnPlay').addEventListener('click', () => { if (playing) { userPaused = true; pause(); userPaused = false; } else play(); updateSession(); });
    $('#btnPrev').addEventListener('click', () => {
      if (position() > 3) { seek(0); return; }
      const was = playing; load(idx - 1); if (was) play();
    });
    $('#btnNext').addEventListener('click', () => { const was = playing; load(idx + 1); if (was) play(); updateSession(); });
    $('#volume').addEventListener('input', (e) => { audio.volume = Number(e.target.value); store.set('thfc-volume', audio.volume); });
    audio.volume = store.get('thfc-volume', 0.8);
    $('#volume').value = audio.volume;

    const prog = $('#progress');
    prog.addEventListener('click', (e) => {
      const r = prog.getBoundingClientRect();
      seek((e.clientX - r.left) / r.width);
    });
    prog.addEventListener('keydown', (e) => {
      const dur = duration();
      if (!dur || !isFinite(dur)) return;
      const step = 5 / dur;
      if (e.key === 'ArrowRight') { e.preventDefault(); seek(position() / dur + step); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); seek(position() / dur - step); }
    });

    load(0);
    requestAnimationFrame(frame);
    return { pause };
  })();
  // le jeu coupe la musique du lecteur quand une partie commence
  window.thfcPauseMusic = () => player.pause();

  /* ---------------- Livre d'or ---------------- */
  const guestbook = (function () {
    const KEY = 'thfc-guestbook';
    const listEl = $('#guestList');
    const api = { entries: store.get(KEY, []) };
    if (!Array.isArray(api.entries)) api.entries = [];

    function render() {
      listEl.textContent = '';
      if (!api.entries.length) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = t('gbEmpty');
        listEl.appendChild(empty);
        return;
      }
      api.entries.forEach((m, i) => {
        const card = document.createElement('article');
        card.className = 'entry';
        const head = document.createElement('div');
        head.className = 'entry-head';
        const who = document.createElement('span');
        who.className = 'entry-who';
        who.textContent = m.who;
        const when = document.createElement('span');
        when.className = 'entry-when';
        when.textContent = m.when;
        // changer d'avis : on peut retirer sa signature
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'entry-del';
        del.textContent = '✕';
        del.title = t('gbDelete');
        del.setAttribute('aria-label', t('gbDelete'));
        del.addEventListener('click', () => {
          if (!confirm(t('gbDeleteConfirm'))) return;
          api.entries.splice(i, 1);
          store.set(KEY, api.entries);
          status(t('gbDeleted'));
          render();
        });
        head.append(who, when, del);
        const text = document.createElement('p');
        text.className = 'entry-text';
        text.textContent = m.text;
        card.append(head, text);
        listEl.appendChild(card);
      });
    }

    $('#guestForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const msgEl = $('#gMsg');
      const text = msgEl.value.trim();
      const hint = $('#gHint');
      if (!text) { hint.textContent = t('gbWrite'); msgEl.focus(); return; }
      const d = new Date();
      api.entries.unshift({
        who: $('#gPseudo').value.trim() || t('anon'),
        text,
        when: pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
      });
      api.entries = api.entries.slice(0, 200);
      store.set(KEY, api.entries);
      store.set('thfc-pseudo', $('#gPseudo').value.trim());
      msgEl.value = '';
      hint.textContent = t('gbThanks');
      status(t('gbAdded'));
      render();
    });

    api.clear = function () {
      api.entries = [];
      store.set(KEY, api.entries);
      status(t('gbCleared'));
      render();
    };

    $('#gPseudo').value = store.get('thfc-pseudo', '');
    render();
    return api;
  })();

  /* ---------------- Galerie ---------------- */
  (function gallery() {
    // « local: true » : photo protégée, montrée seulement sur l'ordinateur de la créatrice (jamais en ligne)
    const onMyComputer = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
    const photos = (CFG.galerie || []).filter((p) => p && p.image && (!p.local || onMyComputer));
    const grid = $('#gallery');
    const total = Math.max(Number(CFG.cadresGalerie) || 6, photos.length);
    let cur = 0;

    for (let i = 0; i < total; i++) {
      const p = photos[i];
      const el = document.createElement(p ? 'button' : 'div');
      el.className = 'shot' + (p ? ' btn' : ' placeholder');
      if (p) {
        const img = document.createElement('img');
        img.src = p.image;
        img.alt = p.legende || t('photoN', { n: i + 1 });
        img.loading = 'lazy';
        if (p.cadrage) img.style.objectPosition = p.cadrage;
        el.appendChild(img);
        el.setAttribute('aria-label', t('enlarge', { t: p.legende || t('photoN', { n: i + 1 }) }));
        el.addEventListener('click', () => open(i));
      } else {
        el.textContent = t('photoPh', { n: i + 1 });
      }
      const cap = document.createElement('span');
      cap.className = 'shot-caption';
      cap.textContent = p ? (p.legende || '') : '';
      cap.setAttribute('aria-hidden', 'true');
      el.appendChild(cap);
      grid.appendChild(el);
    }

    const lb = $('#lightbox');
    function show(i) {
      cur = (i + photos.length) % photos.length;
      const p = photos[cur];
      $('#lbImg').src = p.image;
      $('#lbImg').alt = p.legende || '';
      $('#lbTitle').textContent = (p.legende || t('photo')) + ' — ' + (cur + 1) + '/' + photos.length;
      // photos sous licence libre : on cite toujours le photographe et la licence
      const cr = $('#lbCredit');
      cr.textContent = '';
      cr.hidden = !p.credit;
      if (p.credit) {
        cr.append('📷 ' + p.credit);
        if (p.source) {
          cr.append(' · ');
          const a = document.createElement('a');
          a.href = p.source; a.target = '_blank'; a.rel = 'noopener';
          a.textContent = 'Wikimedia Commons';
          cr.append(a);
        }
      }
    }
    function open(i) { show(i); openDialog(lb); }
    $('#lbPrev').addEventListener('click', () => show(cur - 1));
    $('#lbNext').addEventListener('click', () => show(cur + 1));
    $('#lbClose').addEventListener('click', () => closeDialog(lb));
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    const single = photos.length < 2;
    $('#lbPrev').hidden = single;
    $('#lbNext').hidden = single;
  })();

  /* ---------------- Fil d'actu (posts, likes, reposts, partages, @mentions) ---------------- */
  (function feed() {
    const listEl = $('#feedList');
    if (!listEl) return;
    const form = $('#feedForm'), textEl = $('#feedText'), pseudoEl = $('#feedPseudo');
    const hint = $('#feedHint'), countEl = $('#feedCount'), modeEl = $('#feedMode');
    const MAX = 280;

    // identifiant anonyme de ce navigateur (sert à savoir qui a liké / reposté)
    let clientId = store.get('thfc-client', null);
    if (!clientId || !/^[\w-]{8,64}$/.test(clientId)) {
      clientId = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2));
      store.set('thfc-client', clientId);
    }
    pseudoEl.value = store.get('thfc-pseudo', '') || '';

    /* --- deux façons de stocker : serveur partagé (node server.js) ou mémoire du navigateur --- */
    const server = {
      async call(method, url, body) {
        const r = await fetch(url, {
          method, headers: { 'Content-Type': 'application/json' },
          body: body ? JSON.stringify(Object.assign({ clientId }, body)) : undefined
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) {
          // pas encore inscrit : on ouvre la fenêtre d'inscription
          if (j.error === 'needAccount') { if (ACTIONS.account) ACTIONS.account(); throw new Error(t('authNeeded')); }
          if (j.error === 'banned') throw new Error(t('bannedMsg'));
          throw new Error(j.error || 'Erreur ' + r.status);
        }
        return j;
      },
      list() { return this.call('GET', '/api/posts?client=' + encodeURIComponent(clientId)); },
      saveProfile(data) { return this.call('PUT', '/api/profile', data); },
      post(text, author, replyTo, quoteOf, image, video, replyToComment) { return this.call('POST', '/api/posts', { text, author, replyTo, quoteOf, image, video, replyToComment }); },
      report(id, reason) { return this.call('POST', '/api/posts/' + id + '/report', { reason }); },
      repost(id, author) { return this.call('POST', '/api/posts', { repostOf: id, author }); },
      like(id) { return this.call('POST', '/api/posts/' + id + '/like', {}); },
      dislike(id) { return this.call('POST', '/api/posts/' + id + '/dislike', {}); },
      share(id) { return this.call('POST', '/api/posts/' + id + '/share', {}); },
      fav(id) { return this.call('POST', '/api/posts/' + id + '/fav', {}); },
      remove(id) { return this.call('DELETE', '/api/posts/' + id, {}); }
    };
    const local = {
      KEY: 'thfc-feed',
      all() { const v = store.get(this.KEY, []); return Array.isArray(v) ? v : []; },
      save(v) { store.set(this.KEY, v.slice(-500)); },
      id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); },
      uid: 'moi-' + clientId.slice(0, 8),
      pub(p, all) {
        const rp = all.filter((q) => q.repostOf === p.id);
        return { id: p.id, uid: p.clientId === clientId ? this.uid : 'x-' + p.clientId.slice(0, 8), author: p.author, text: p.text, at: p.at, repostOf: p.repostOf || null,
          replyTo: p.replyTo || null, replies: all.filter((q) => q.replyTo === p.id).length,
          quoteOf: p.quoteOf || null, quotes: all.filter((q) => q.quoteOf === p.id).length,
          likes: p.likes.length, liked: p.likes.includes(clientId), reposts: rp.length,
          dislikes: (p.dislikes || []).length, disliked: (p.dislikes || []).includes(clientId), shares: (p.shares || []).length,
          favs: (p.favs || []).length, faved: (p.favs || []).includes(clientId),
          image: p.image || null, hidden: false, reportedByMe: (p.reports || []).some((r) => r.c === clientId),
          reposted: rp.some((q) => q.clientId === clientId), mine: p.clientId === clientId };
      },
      async list() {
        const all = this.all();
        const prof = store.get('thfc-profile', null);
        return { posts: all.slice().sort((a, b) => b.at - a.at).map((p) => this.pub(p, all)),
          profiles: prof ? { [this.uid]: prof } : {}, me: this.uid };
      },
      async saveProfile(data) {
        const cur = store.get('thfc-profile', null) || { name: '', bio: '', avatar: null };
        const next = Object.assign({}, cur, data, { at: Date.now() });
        store.set('thfc-profile', next);
        const saved = store.get('thfc-profile', null);
        if (!saved || saved.at !== next.at) throw new Error(t('profileSaveFail'));
        return { me: this.uid, profile: next };
      },
      async report(id) {
        // sans serveur : le post est simplement masqué pour moi
        const all = this.all(), p = all.find((q) => q.id === id);
        if (!p) return { result: 'kept' };
        p.reports = (p.reports || []).concat([{ c: clientId }]);
        this.save(all);
        return { result: 'kept' };
      },
      async post(text, author, replyTo, quoteOf, image) {
        const all = this.all();
        let parent = replyTo ? all.find((q) => q.id === replyTo) : null;
        if (parent && parent.replyTo) parent = all.find((q) => q.id === parent.replyTo) || parent;
        all.push({ id: this.id(), author, text, at: Date.now(), repostOf: null, replyTo: parent ? parent.id : null,
          quoteOf: replyTo ? null : (quoteOf || null), image: replyTo ? null : (image || null), likes: [], clientId });
        this.save(all);
      },
      async repost(id, author) {
        let all = this.all();
        const orig = all.find((q) => q.id === id);
        if (!orig) return;
        const target = orig.repostOf || orig.id;
        const mine = all.find((q) => q.repostOf === target && q.clientId === clientId);
        if (mine) all = all.filter((q) => q !== mine);
        else all.push({ id: this.id(), author, text: '', at: Date.now(), repostOf: target, likes: [], clientId });
        this.save(all);
      },
      async vote(id, kind) {
        const all = this.all(), p = all.find((q) => q.id === id);
        if (!p) return;
        if (!Array.isArray(p.dislikes)) p.dislikes = [];
        const mine = kind === 'like' ? p.likes : p.dislikes, other = kind === 'like' ? p.dislikes : p.likes;
        const i = mine.indexOf(clientId);
        if (i >= 0) mine.splice(i, 1);
        else { mine.push(clientId); const j = other.indexOf(clientId); if (j >= 0) other.splice(j, 1); }
        this.save(all);
      },
      like(id) { return this.vote(id, 'like'); },
      dislike(id) { return this.vote(id, 'dislike'); },
      async fav(id) {
        const all = this.all(), p = all.find((q) => q.id === id);
        if (!p) return;
        if (!Array.isArray(p.favs)) p.favs = [];
        const i = p.favs.indexOf(clientId);
        if (i >= 0) p.favs.splice(i, 1); else p.favs.push(clientId);
        this.save(all);
      },
      async share(id) {
        const all = this.all(), p = all.find((q) => q.id === id);
        if (!p) return;
        if (!Array.isArray(p.shares)) p.shares = [];
        if (!p.shares.includes(clientId)) p.shares.push(clientId);
        this.save(all);
      },
      async remove(id) { this.save(this.all().filter((q) => q.id !== id && q.repostOf !== id && q.replyTo !== id)); }
    };
    let backend = local, shared = false;

    /* --- affichage --- */
    const me = () => pseudoEl.value.trim();
    const author = () => me() || t('anon');
    const initial = (name) => (String(name || '?').trim()[0] || '?').toUpperCase();
    // couleur d'avatar stable pour chaque pseudo
    const hue = (name) => { let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
    let profiles = {}, myUid = null;
    let creatorUid = null;           // la créatrice du site (badge vérifié, donné par le serveur)
    const isCreator = (uid) => !!creatorUid && uid === creatorUid;
    // petit badge « vérifié » comme sur TikTok, uniquement à côté de la créatrice
    function verifiedBadge(uid) {
      if (!isCreator(uid)) return document.createDocumentFragment();
      const b = document.createElement('span');
      b.className = 'verified';
      b.title = t('verified');
      b.setAttribute('role', 'img');
      b.setAttribute('aria-label', t('verified'));
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#20d5ec"/><path d="M7 12.4l3.2 3.2L17.2 8.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      return b;
    }
    let myFollowers = null;          // mon nombre d'abonnés (affiché dans la fenêtre de droite)
    // remplit un avatar : la photo de profil si elle existe, sinon l'initiale en couleur
    function paintAvatar(el, name, uid) {
      const pic = uid && profiles[uid] && profiles[uid].avatar;
      el.textContent = '';
      el.classList.toggle('has-photo', !!pic);
      if (pic) {
        const img = document.createElement('img');
        img.src = pic;
        img.alt = '';
        el.appendChild(img);
        el.style.background = '#000';
      } else {
        el.textContent = initial(name);
        el.style.background = 'hsl(' + hue(name) + ' 70% 32%)';
      }
    }
    function avatar(name, uid) {
      const a = document.createElement('button');
      a.type = 'button';
      a.className = 'avatar avatar-link';
      a.setAttribute('aria-label', t('viewProfile', { a: name }));
      paintAvatar(a, name, uid);
      a.addEventListener('click', () => openProfile(uid, name));
      return a;
    }
    function ago(ts) {
      const s = Math.max(0, (Date.now() - ts) / 1000);
      if (s < 45) return t('justNow');
      if (s < 3600) return t('minAgo', { n: Math.round(s / 60) });
      if (s < 86400) return t('hAgo', { n: Math.round(s / 3600) });
      const d = new Date(ts);
      return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
    }
    const MENTION = /(@[\wÀ-ÿ.-]{2,24})/g;
    const LINK = /(https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]])/g;
    function richText(text, el) {
      // texte écrit par les visiteurs : toujours inséré comme texte (jamais comme HTML)
      String(text).split(LINK).forEach((chunk, k) => {
        if (k % 2) {
          // lien cliquable (seulement http/https), ouvert dans un nouvel onglet
          let url = null;
          try { url = new URL(chunk); } catch (e) { url = null; }
          if (url && /^https?:$/.test(url.protocol)) {
            const a = document.createElement('a');
            a.href = url.href;
            a.target = '_blank';
            a.rel = 'noopener noreferrer nofollow ugc';
            a.className = 'post-link';
            a.textContent = chunk.length > 48 ? chunk.slice(0, 45) + '…' : chunk;
            el.appendChild(a);
            return;
          }
        }
        String(chunk).split(MENTION).forEach((part, i) => {
          if (i % 2) {
            const m = document.createElement('span');
            m.className = 'mention';
            m.textContent = part;
            el.appendChild(m);
          } else if (part) el.appendChild(document.createTextNode(part));
        });
      });
    }
    // image d'un post (cliquer l'ouvre en grand dans un nouvel onglet)
    function postImage(src, cls) {
      if (/\.(mp4|webm|mov)$/i.test(src || '')) {
        const v = document.createElement('video');
        v.className = (cls || 'post-img') + ' post-video';
        v.src = src;
        v.controls = true;
        v.playsInline = true;
        v.preload = 'metadata';
        v.setAttribute('playsinline', '');
        return v;
      }
      const a = document.createElement('a');
      a.href = src;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = cls || 'post-img';
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      a.appendChild(img);
      return a;
    }
    const mentionsMe = (text) => {
      const n = me().toLowerCase();
      return !!n && (String(text).match(MENTION) || []).some((m) => m.slice(1).toLowerCase() === n);
    };

    // icônes au trait, sans couleur (comme le cœur et les flèches)
    const SVG = (d) => '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
    const ICONS = {
      comment: SVG('<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20.5l1.6-5.2A8.4 8.4 0 1 1 21 11.5z"/>'),
      // favoris : marque-page (comme sur TikTok)
      fav: SVG('<path class="fillable" d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.6L5 21V4.5A1.5 1.5 0 0 1 6.5 3z"/>'),
      // signaler : petit drapeau
      flag: SVG('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'),
      // partager : flèche courbe vers la droite (comme sur TikTok)
      share: SVG('<path d="M14 4.5 21 11l-7 6.5v-3.8c-5.2 0-8.7 1.6-11 5.3.8-5.6 4.2-10.4 11-11.2z"/>'),
      // republier : deux flèches qui se suivent en formant un rectangle
      repost: SVG('<path d="M17 2.5 20.5 6 17 9.5"/><path d="M3.5 11.5V9a3 3 0 0 1 3-3h14"/><path d="M7 21.5 3.5 18 7 14.5"/><path d="M20.5 12.5V15a3 3 0 0 1-3 3h-14"/>'),
      dislike: SVG('<path class="fillable" d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.7a2 2 0 0 0-2 1.7l-1.4 9A2 2 0 0 0 4.3 15z"/><path d="M17 2h2.7A2.3 2.3 0 0 1 22 4.3v6.4a2.3 2.3 0 0 1-2.3 2.3H17"/>')
    };
    let justLiked = null;            // post qu'on vient de liker : son cœur fait une petite animation
    function actButton(cls, icon, label, count, on) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'feed-act ' + cls + (on ? ' on' : '');
      b.setAttribute('aria-pressed', String(!!on));
      b.setAttribute('aria-label', label);
      b.innerHTML = '<span class="feed-ico"></span><span class="feed-num"></span>';
      // icône dessinée (sans couleur, prend la couleur du texte) ou simple caractère
      if (ICONS[icon]) $('.feed-ico', b).innerHTML = ICONS[icon];
      else $('.feed-ico', b).textContent = icon;
      $('.feed-num', b).textContent = count === null ? '' : String(count);
      return b;
    }

    let posts = [];
    const openReplies = new Set();   // posts dont les réponses sont dépliées
    let lastFollowCheck = 0;
    let sortMode = 'recent';         // 'recent' (les plus récents) ou 'top' (tendances)
    // popularité d'un post : likes + reposts (comptent double) + réponses
    const score = (p) => p.likes + 2 * (p.reposts + (p.quotes || 0)) + (p.replies || 0) + (p.shares || 0);
    let quoting = null;              // post qu'on est en train de citer (fenêtre de droite)
    const HOT = 3;                   // à partir de ce score, le post a « percé » 🔥
    const drafts = new Map();        // réponses en cours d'écriture (gardées entre deux rafraîchissements)

    // en-tête commun : pseudo cliquable, @pseudo, date
    function postHead(p) {
      const head = document.createElement('div');
      head.className = 'post-head';
      const who = document.createElement('button');
      who.type = 'button';
      who.className = 'post-who';
      who.textContent = p.author;
      who.addEventListener('click', () => openProfile(p.uid, p.author));
      const handle = document.createElement('span');
      handle.className = 'post-handle';
      handle.textContent = '@' + p.author.replace(/\s+/g, '');
      const when = document.createElement('time');
      when.className = 'post-when';
      when.dateTime = new Date(p.at).toISOString();
      when.textContent = '· ' + ago(p.at);
      head.append(who, verifiedBadge(p.uid), handle, when);
      return head;
    }
    function likeBtn(p) {
      const b = actButton('act-like', p.liked ? '♥' : '♡', p.liked ? t('unlike') : t('like'), p.likes, p.liked);
      b.dataset.pid = p.id;
      // le post qu'on vient de liker garde son animation même quand le fil se redessine
      if (justLiked && justLiked.id === p.id) {
        b.classList.add('pop');
        b.style.setProperty('--pop-d', -(performance.now() - justLiked.at) + 'ms');
      }
      b.addEventListener('click', () => {
        if (!p.liked) {
          // tout de suite : cœur plein, +1 et animation, sans attendre le serveur
          justLiked = { id: p.id, at: performance.now() };
          setTimeout(() => { if (justLiked && justLiked.id === p.id) justLiked = null; }, 700);
          b.classList.add('on', 'pop');
          $('.feed-ico', b).textContent = '♥';
          $('.feed-num', b).textContent = String(p.likes + 1);
        }
        act(() => backend.like(p.id));
      });
      return b;
    }
    function dislikeBtn(p) {
      const b = actButton('act-dislike', 'dislike', p.disliked ? t('undislike') : t('dislike'), p.dislikes || 0, p.disliked);
      b.addEventListener('click', () => act(() => backend.dislike(p.id)));
      return b;
    }
    function shareBtn(p) {
      const b = actButton('act-share', 'share', t('share'), p.shares || 0, false);
      b.addEventListener('click', () => sharePost(p));
      return b;
    }
    function delBtn(p) {
      const b = actButton('act-del', '✕', t('deleteMine'), null, false);
      b.addEventListener('click', () => {
        if (confirm(t('deleteConfirm'))) act(() => backend.remove(p.id), t('deleted'));
      });
      return b;
    }

    // la zone des réponses sous un post : les réponses puis le champ pour répondre
    const replyTarget = new Map(); // post d'origine -> commentaire auquel on répond
    function repliesBox(p, list) {
      const box = document.createElement('div');
      box.className = 'replies';
      if (!list.length) {
        const e = document.createElement('p');
        e.className = 'replies-empty';
        e.textContent = t('noReplies');
        box.appendChild(e);
      }
      // les réponses à un commentaire se rangent juste en dessous, un peu décalées
      const byRid = new Map(list.map((r) => [r.id, r]));
      const rootOf = (r) => { let x = r, n = 0; while (x.parentReply && byRid.has(x.parentReply) && n++ < 20) x = byRid.get(x.parentReply); return x; };
      const ordered = [];
      list.filter((r) => rootOf(r) === r).forEach((top) => {
        ordered.push(top);
        list.filter((r) => r !== top && rootOf(r) === top).forEach((c) => ordered.push(c));
      });
      const target = replyTarget.get(p.id);
      ordered.forEach((r) => {
        const item = document.createElement('div');
        item.className = 'reply' + (mentionsMe(r.text) ? ' mentions-me' : '') + (r.parentReply && byRid.has(r.parentReply) ? ' reply-child' : '');
        if (r.parentReply && byRid.has(r.parentReply)) {
          const to = document.createElement('div');
          to.className = 'reply-to';
          to.textContent = t('inReplyTo', { a: '@' + byRid.get(r.parentReply).author.replace(/\s+/g, '') });
          item.appendChild(to);
        }
        const row = document.createElement('div');
        row.className = 'post-row';
        const body = document.createElement('div');
        body.className = 'post-body';
        const text = document.createElement('p');
        text.className = 'post-text';
        richText(r.text, text);
        const acts = document.createElement('div');
        acts.className = 'post-acts';
        const ans = document.createElement('button');
        ans.type = 'button';
        ans.className = 'feed-act act-answer';
        ans.textContent = '↩ ' + t('answer');
        ans.addEventListener('click', () => {
          replyTarget.set(p.id, r);
          const handle = '@' + r.author.replace(/\s+/g, '') + ' ';
          if (!(drafts.get(p.id) || '').startsWith(handle)) drafts.set(p.id, handle + (drafts.get(p.id) || ''));
          render();
          const ta = $('.post[data-id="' + p.id + '"] .reply-form textarea', listEl) || $('.reply-form textarea', listEl);
          if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
        });
        acts.append(ans, likeBtn(r), dislikeBtn(r), repostBtn(r), shareBtn(r));
        if (r.mine) acts.appendChild(delBtn(r)); else acts.appendChild(reportBtn(r));
        body.append(postHead(r), text, acts);
        row.append(avatar(r.author, r.uid), body);
        item.appendChild(row);
        box.appendChild(item);
      });
      // écrire une réponse
      const form = document.createElement('form');
      form.className = 'reply-form';
      const input = document.createElement('textarea');
      input.className = 'input';
      input.rows = 1;
      input.maxLength = MAX;
      input.placeholder = t('replyPh', { a: p.author });
      input.setAttribute('aria-label', t('replyPh', { a: p.author }));
      input.value = drafts.get(p.id) || '';
      input.addEventListener('input', () => drafts.set(p.id, input.value));
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
      const send = document.createElement('button');
      send.type = 'submit';
      send.className = 'btn btn-accent reply-send';
      send.textContent = t('replySend');
      if (target) {
        const chip = document.createElement('div');
        chip.className = 'reply-target';
        chip.textContent = t('inReplyTo', { a: '@' + target.author.replace(/\s+/g, '') }) + ' ';
        const x = document.createElement('button');
        x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', t('close'));
        x.addEventListener('click', () => { replyTarget.delete(p.id); render(); });
        chip.appendChild(x);
        box.appendChild(chip);
      }
      form.append(input, send);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const txt = input.value.trim();
        if (!txt) { input.focus(); return; }
        if (!me()) { hint.textContent = t('pickNick'); pseudoEl.focus(); return; }
        try {
          const tg = replyTarget.get(p.id);
          await backend.post(txt, author(), p.id, null, null, undefined, tg ? tg.id : undefined);
          replyTarget.delete(p.id);
          drafts.delete(p.id);
          sendSound();
          status(t('replied'));
          await refresh();
          const again = $('.post[data-id="' + p.id + '"] .reply-form textarea', listEl);
          if (again) again.focus();
        } catch (err) { hint.textContent = err.message; }
      });
      box.appendChild(form);
      return box;
    }

    /* --- republier : petit menu « Republier » / « Citer avec un commentaire » --- */
    const rpMenu = document.createElement('div');
    rpMenu.className = 'avatar-menu repost-menu';
    rpMenu.setAttribute('role', 'menu');
    rpMenu.hidden = true;
    document.body.appendChild(rpMenu);
    document.addEventListener('click', (e) => { if (!rpMenu.hidden && !rpMenu.contains(e.target) && !e.target.closest('.act-repost, .act-report')) rpMenu.hidden = true; });
    window.addEventListener('resize', () => { rpMenu.hidden = true; });
    $('.main').addEventListener('scroll', () => { rpMenu.hidden = true; });
    function openRepostMenu(btn, p) {
      rpMenu.textContent = '';
      const a1 = document.createElement('button');
      a1.type = 'button';
      a1.setAttribute('role', 'menuitem');
      a1.textContent = p.reposted ? t('repostMenuUndo') : t('repostMenuRepost');
      a1.addEventListener('click', () => {
        rpMenu.hidden = true;
        act(() => backend.repost(p.id, author()), p.reposted ? t('repostUndone') : t('repostDone'));
      });
      const a2 = document.createElement('button');
      a2.type = 'button';
      a2.setAttribute('role', 'menuitem');
      a2.textContent = t('repostMenuQuote');
      a2.addEventListener('click', () => { rpMenu.hidden = true; startQuote(p); });
      rpMenu.append(a1, a2);
      rpMenu.hidden = false;
      const r = btn.getBoundingClientRect();
      rpMenu.style.position = 'fixed';
      rpMenu.style.left = Math.min(r.left, window.innerWidth - rpMenu.offsetWidth - 8) + 'px';
      rpMenu.style.top = (r.bottom + 4) + 'px';
      a1.focus();
    }
    function repostBtn(p) {
      const b = actButton('act-repost', 'repost', p.reposted ? t('unrepost') : t('repost'), p.reposts + (p.quotes || 0), p.reposted);
      b.setAttribute('aria-haspopup', 'menu');
      b.addEventListener('click', (e) => { e.stopPropagation(); if (!rpMenu.hidden) { rpMenu.hidden = true; return; } openRepostMenu(b, p); });
      return b;
    }
    // petit aperçu d'un post cité (dans le fil ou dans la fenêtre pour écrire)
    function quoteCard(q) {
      const box = document.createElement('div');
      box.className = 'quote-card';
      if (!q) { box.classList.add('gone'); box.textContent = t('quoteGone'); return box; }
      const head = document.createElement('div');
      head.className = 'quote-head';
      const av = document.createElement('span');
      av.className = 'avatar quote-av';
      paintAvatar(av, q.author, q.uid);
      const who = document.createElement('strong');
      who.textContent = q.author;
      const when = document.createElement('span');
      when.className = 'post-when';
      when.textContent = '@' + q.author.replace(/\s+/g, '') + ' · ' + ago(q.at);
      head.append(av, who, verifiedBadge(q.uid), when);
      const txt = document.createElement('p');
      txt.className = 'quote-text';
      richText(q.text, txt);
      box.append(head, txt);
      if (q.image) box.appendChild(postImage(q.image, 'quote-img'));
      return box;
    }
    function startQuote(p) {
      quoting = p;
      const pv = $('#quotePreview');
      pv.textContent = '';
      const top = document.createElement('div');
      top.className = 'quote-preview-top';
      const lab = document.createElement('span');
      lab.textContent = t('quoting', { a: p.author });
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'quote-cancel';
      x.textContent = '✕';
      x.setAttribute('aria-label', t('cancelQuote'));
      x.addEventListener('click', stopQuote);
      top.append(lab, x);
      pv.append(top, quoteCard(p));
      pv.hidden = false;
      openCompose();
      textEl.placeholder = t('quotePh');
      textEl.focus();
    }
    function stopQuote() {
      quoting = null;
      $('#quotePreview').hidden = true;
      $('#quotePreview').textContent = '';
      textEl.placeholder = t('composePh');
    }

    /* --- signaler un post : le système le revérifie tout de suite --- */
    function reportBtn(p) {
      const b = actButton('act-report', 'flag', t('report'), null, false);
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        rpMenu.textContent = '';
        const title = document.createElement('div');
        title.className = 'menu-title';
        title.textContent = t('reportWhy');
        rpMenu.appendChild(title);
        ['rSpam', 'rHate', 'rShock', 'rFake', 'rOther'].forEach((k) => {
          const o = document.createElement('button');
          o.type = 'button';
          o.setAttribute('role', 'menuitem');
          o.textContent = t(k);
          o.addEventListener('click', async () => {
            rpMenu.hidden = true;
            try {
              const r = await backend.report(p.id, k);
              const msg = r.result === 'removed' ? t('repRemoved') : r.result === 'hidden' ? t('repHidden') : t('repKept');
              status(msg);
              hint.textContent = msg;
              await refresh();
            } catch (err) { status(err.message); }
          });
          rpMenu.appendChild(o);
        });
        rpMenu.hidden = false;
        const rc = b.getBoundingClientRect();
        rpMenu.style.position = 'fixed';
        rpMenu.style.left = Math.max(8, Math.min(rc.left, window.innerWidth - rpMenu.offsetWidth - 8)) + 'px';
        rpMenu.style.top = Math.min(rc.bottom + 4, window.innerHeight - rpMenu.offsetHeight - 8) + 'px';
      });
      return b;
    }

    function render() {
      rpMenu.hidden = true;
      // mes anciens posts prennent tout de suite mon nouveau pseudo
      const myName = me();
      if (myName) posts.forEach((p) => { if (p.mine) p.author = myName; });
      listEl.textContent = '';
      const byId = new Map(posts.map((p) => [p.id, p]));
      // réponses rangées sous leur post, de la plus ancienne à la plus récente
      const repliesOf = new Map();
      posts.filter((p) => p.replyTo && !p.reportedByMe).sort((a, b) => a.at - b.at).forEach((r) => {
        if (!repliesOf.has(r.replyTo)) repliesOf.set(r.replyTo, []);
        repliesOf.get(r.replyTo).push(r);
      });
      // les republications ne s'affichent pas dans le fil : elles sont sur le profil de chacun
      let shown = posts.filter((p) => !p.replyTo && !p.repostOf && !p.reportedByMe);
      if (sortMode === 'top') {
        // tendances : chaque post une seule fois (sans les reposts), du plus populaire au moins populaire
        shown = shown.filter((p) => !p.repostOf).sort((x, y) => score(y) - score(x) || y.at - x.at);
      }
      if (!shown.length) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = t('feedEmpty');
        listEl.appendChild(empty);
        return;
      }
      shown.forEach((entry) => {
        const p = entry.repostOf ? byId.get(entry.repostOf) : entry;
        const card = document.createElement('article');
        card.className = 'post';
        card.id = 'post-' + entry.id;
        card.dataset.id = p.id;
        if (entry.repostOf) {
          const rp = document.createElement('div');
          rp.className = 'post-repost';
          rp.textContent = t('reposted', { a: entry.author });
          card.appendChild(rp);
        }
        if (score(p) >= HOT) {
          const hot = document.createElement('div');
          hot.className = 'post-hot';
          hot.textContent = t('hot');
          card.appendChild(hot);
        }
        if (mentionsMe(p.text)) {
          card.classList.add('mentions-me');
          const tag = document.createElement('div');
          tag.className = 'post-tagged';
          tag.textContent = t('taggedYou');
          card.appendChild(tag);
        }
        const row = document.createElement('div');
        row.className = 'post-row';
        const body = document.createElement('div');
        body.className = 'post-body';
        const text = document.createElement('p');
        text.className = 'post-text';
        richText(p.text, text);
        const acts = document.createElement('div');
        acts.className = 'post-acts';
        const key = entry.id; // un repost a ses réponses dépliées séparément de l'original
        const replies = repliesOf.get(p.replyTo || p.id) || [];
        const isOpen = openReplies.has(key);
        const com = actButton('act-reply', 'comment', t('replyAct'), replies.length, isOpen);
        com.addEventListener('click', () => {
          if (openReplies.has(key)) openReplies.delete(key); else openReplies.add(key);
          render();
          const ta = $('#post-' + CSS.escape(key) + ' .reply-form textarea', listEl);
          if (ta && openReplies.has(key)) ta.focus();
        });
        acts.append(com, likeBtn(p), dislikeBtn(p), repostBtn(p), favBtn(p), shareBtn(p), moreBtn(p));
        if (p.mine && !entry.repostOf) acts.appendChild(delBtn(p));
        else if (!p.mine) acts.appendChild(reportBtn(p));
        body.appendChild(postHead(p));
        // une réponse republiée : on rappelle à qui elle répondait
        if (p.replyTo) {
          const parent = byId.get(p.replyTo);
          const irt = document.createElement('div');
          irt.className = 'post-irt';
          irt.textContent = t('inReplyTo', { a: parent ? '@' + parent.author.replace(/\s+/g, '') : '…' });
          body.appendChild(irt);
        }
        body.append(text);
        if (p.image) {
          body.appendChild(postImage(p.image));
          if (p.imagePending) {
            const n = document.createElement('div');
            n.className = 'post-img-mine-pending';
            n.textContent = t('imgPendingMine');
            body.appendChild(n);
          }
        } else if (p.imagePending) {
          const ph = document.createElement('div');
          ph.className = 'post-img-pending';
          ph.textContent = t('imgPending');
          body.appendChild(ph);
        }
        if (p.quoteOf) body.appendChild(quoteCard(byId.get(p.quoteOf)));
        if (p.hidden) {
          const hb = document.createElement('div');
          hb.className = 'post-review';
          hb.textContent = t('underReview');
          body.appendChild(hb);
        }
        body.appendChild(acts);
        if (isOpen) body.appendChild(repliesBox(p.replyTo && byId.get(p.replyTo) ? byId.get(p.replyTo) : p, replies));
        row.append(avatar(p.author, p.uid), body);
        card.appendChild(row);
        listEl.appendChild(card);
      });
      // arrivé par un lien partagé : on montre le post
      if (feedTarget) {
        const el = $('.post[data-id="' + feedTarget + '"]', listEl);
        if (el) { el.classList.add('flash'); el.scrollIntoView({ block: 'center' }); }
        feedTarget = null;
      }
    }

    async function refresh() {
      try {
        const j = await backend.list();
        posts = j.posts || [];
        profiles = j.profiles || {};
        myUid = j.me || myUid;
        if ('creator' in j) creatorUid = j.creator || null;
        loadStats();
        updateAvatar();
        updateMe();
        render();
        if (shared && myUid && /^[0-9a-f]{16}$/.test(myUid) && (!lastFollowCheck || Date.now() - lastFollowCheck > 15000)) {
          lastFollowCheck = Date.now();
          server.call('GET', '/api/social/profile/' + myUid + '?client=' + encodeURIComponent(clientId))
            .then((s) => { myFollowers = s.followers; updateMe(); }).catch(() => {});
        }
      }
      catch (e) { hint.textContent = t('loadFail', { e: e.message }); }
    }
    // la case « Visites du site » : seulement pour la créatrice de l'app
    let statsAt = 0;
    async function loadStats() {
      const box = $('#visitBox');
      const mine = shared && myUid && creatorUid && myUid === creatorUid;
      box.hidden = !mine;
      if (!mine || Date.now() - statsAt < 20000) return;
      statsAt = Date.now();
      try {
        const s = await server.call('GET', '/api/stats?client=' + encodeURIComponent(clientId));
        $('#visitCount').textContent = pad(s.visits, 3);
        $('#visitorNo').textContent = String(s.visitors);
        $('#visitToday').textContent = String(s.today);
      } catch (e) { box.hidden = true; }
    }
    async function act(fn, msg) {
      try { await fn(); if (msg) status(msg); await refresh(); }
      catch (e) { hint.textContent = e.message; }
    }
    async function sharePost(p) {
      const url = location.href.split('#')[0] + '#actu-' + p.id;
      const text = t('shareText', { a: p.author, t: p.text });
      try {
        if (navigator.share) await navigator.share({ title: t('tabFeed') + ' — Fan Center', text, url });
        else {
          await navigator.clipboard.writeText(url);
          status(t('linkCopied'));
          hint.textContent = t('linkCopiedHint');
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
        prompt(t('copyLink'), url);
      }
      // le partage est compté (une fois par fan)
      act(() => backend.share(p.id));
    }

    /* --- écrire un post --- */
    const updateCount = () => {
      const left = MAX - textEl.value.length;
      countEl.textContent = left;
      countEl.classList.toggle('low', left < 20);
    };
    const updateAvatar = () => paintAvatar($('#feedAvatar'), author(), myUid);
    // mon profil en haut de la fenêtre pour écrire : @pseudo, nombre de posts, likes reçus, bio
    function updateMe() {
      $('#meHandle').textContent = '@' + author().replace(/\s+/g, '');
      $('#meHandle').append(verifiedBadge(myUid));
      const mine = posts.filter((p) => p.uid === myUid && !p.repostOf && !p.replyTo);
      const likes = mine.reduce((n, p) => n + p.likes, 0);
      $('#meStats').textContent = t(mine.length > 1 ? 'nPosts' : 'nPost', { n: mine.length }) + ' · ' + t('likesReceived', { n: likes }) +
        ' · ' + t('nFollowers', { n: myFollowers || 0 });
      $('#meBio').textContent = (myUid && profiles[myUid] && profiles[myUid].bio) || '';
    }
    // onglets Récents / Tendances
    $$('.feed-sort').forEach((b) => b.addEventListener('click', () => {
      sortMode = b.dataset.sort;
      $$('.feed-sort').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      render();
    }));
    textEl.addEventListener('input', updateCount);
    let nameTimer = null;
    pseudoEl.addEventListener('input', () => {
      updateAvatar(); updateMe(); store.set('thfc-pseudo', me()); render();
      // enregistre le nouveau pseudo pour que tout le monde le voie sur mes posts
      clearTimeout(nameTimer);
      nameTimer = setTimeout(() => { if (me()) backend.saveProfile({ name: me() }).catch(() => {}); }, 800);
    });
    textEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) form.requestSubmit(); });
    /* --- bouton rond « + » : ouvre / ferme l'écriture d'un post --- */
    const composeBody = $('#composeBody'), composeStart = $('#composeStart');
    let pendingImage = null;
    function openCompose() {
      composeBody.hidden = false;
      composeStart.hidden = true;
      $('#composeOpen').setAttribute('aria-expanded', 'true');
      textEl.focus();
    }
    function closeCompose() {
      composeBody.hidden = true;
      composeStart.hidden = false;
      $('#composeOpen').setAttribute('aria-expanded', 'false');
      $('#emojiPanel').hidden = true;
    }
    function clearCompose() {
      textEl.value = '';
      updateCount();
      setImage(null);
      setVideo(null);
      stopQuote();
    }
    $('#composeOpen').addEventListener('click', openCompose);
    // le « + » de « Mon profil » ferme le profil et ouvre l'écriture dans le Fil d'actu
    $('#profilePlus').addEventListener('click', () => {
      closeDialog($('#profileDlg'));
      showTab('actu');
      openCompose();
    });
    $('#composeCancel').addEventListener('click', () => { clearCompose(); closeCompose(); hint.textContent = ''; });
    $('#meBioEdit').addEventListener('click', () => openProfile(myUid, author()));

    // emojis
    const EMOJIS = ('🖤 ❤️ 💔 ✨ ⭐ 🌟 🔥 💯 🎸 🎤 🎶 🎵 🥁 🌧 ☔ ⚡ 🌙 🖕 🤘 ✌️ 👍 👏 🙌 💪 🙏 😍 🥰 😘 😊 😁 😂 🤣 😭 😢 😱 😳 🥺 😎 🤩 😤 😡 🤔 🙄 😴 💀 👻 🦋 🌹 💋 👀 📸 🎬 🎟 ✈️ 🇩🇪 🇫🇷 🏳️‍🌈').split(' ');
    const emojiPanel = $('#emojiPanel');
    EMOJIS.forEach((em) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'emoji-btn';
      b.textContent = em;
      b.addEventListener('click', () => insertAtCursor(em));
      emojiPanel.appendChild(b);
    });
    function insertAtCursor(str) {
      const s0 = textEl.selectionStart ?? textEl.value.length, s1 = textEl.selectionEnd ?? s0;
      const v = textEl.value;
      if ((v.length - (s1 - s0) + str.length) > MAX) return;
      textEl.value = v.slice(0, s0) + str + v.slice(s1);
      textEl.selectionStart = textEl.selectionEnd = s0 + str.length;
      textEl.focus();
      updateCount();
    }
    $('#toolEmoji').addEventListener('click', () => {
      emojiPanel.hidden = !emojiPanel.hidden;
      $('#toolEmoji').setAttribute('aria-expanded', String(!emojiPanel.hidden));
    });
    // lien
    $('#toolLink').addEventListener('click', () => {
      const v = prompt(t('linkPrompt'), 'https://');
      if (!v) return;
      let u = null;
      try { u = new URL(v.trim()); } catch (e) { u = null; }
      if (!u || !/^https?:$/.test(u.protocol)) { hint.textContent = t('badUrl'); return; }
      const before = textEl.value && !/\s$/.test(textEl.value.slice(0, textEl.selectionStart || 0)) ? ' ' : '';
      insertAtCursor(before + u.href + ' ');
    });
    // image : réduite (1080 px max) avant l'envoi
    let pendingVideo = null;   // vidéo / edit choisi (fichier), envoyé au moment de poster
    function setImage(dataUrl) {
      pendingImage = dataUrl;
      if (dataUrl) setVideo(null, true);
      $('#imgPreview').hidden = !dataUrl && !pendingVideo;
      $('#imgNote').hidden = !dataUrl && !pendingVideo;
      $('#imgPreviewImg').hidden = !dataUrl;
      $('#imgPreviewImg').src = dataUrl || '';
    }
    function setVideo(file, keepImage) {
      const v = $('#imgPreviewVid');
      if (v.src) { URL.revokeObjectURL(v.src); v.removeAttribute('src'); v.load(); }
      pendingVideo = file || null;
      v.hidden = !file;
      if (file) { v.src = URL.createObjectURL(file); v.play().catch(() => {}); if (!keepImage) setImage(null); }
      $('#imgPreview').hidden = !pendingImage && !pendingVideo;
      $('#imgNote').hidden = !pendingImage && !pendingVideo;
    }
    // envoi de la vidéo (avec le pourcentage), puis le post la réutilise
    function uploadVideo(file) {
      return new Promise((resolve, reject) => {
        const x = new XMLHttpRequest();
        x.open('POST', '/api/upload?client=' + encodeURIComponent(clientId));
        x.setRequestHeader('Content-Type', file.type || 'video/mp4');
        x.upload.onprogress = (e) => { if (e.lengthComputable) hint.textContent = t('videoUploading', { p: Math.round(e.loaded / e.total * 100) }); };
        x.onload = () => {
          let j = {};
          try { j = JSON.parse(x.responseText); } catch (e) { /* rien */ }
          if (x.status === 201 && j.video) return resolve(j.video);
          if (j.error === 'needAccount') { if (ACTIONS.account) ACTIONS.account(); return reject(new Error(t('authNeeded'))); }
          reject(new Error(t(j.error === 'videoTooBig' ? 'videoTooBig' : j.error === 'videoBad' ? 'videoBad' : 'loadFail', { e: x.status })));
        };
        x.onerror = () => reject(new Error(t('loginNet', { e: 'réseau' })));
        x.send(file);
      });
    }
    function shrinkPostImage(file) {
      return new Promise((resolve, reject) => {
        if (!file || !/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return reject(new Error(t('pickImage')));
        // GIF : envoyé tel quel pour garder l'animation (3 Mo max)
        if (file.type === 'image/gif') {
          if (file.size > 3 * 1024 * 1024) return reject(new Error(t('gifTooBig')));
          const fr = new FileReader();
          fr.onload = () => resolve(fr.result);
          fr.onerror = () => reject(new Error(t('unreadable')));
          return fr.readAsDataURL(file);
        }
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const MAXS = 1080, k = Math.min(1, MAXS / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement('canvas');
          c.width = Math.round(img.naturalWidth * k);
          c.height = Math.round(img.naturalHeight * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          URL.revokeObjectURL(url);
          let q = 0.85, out = c.toDataURL('image/jpeg', q);
          while (out.length > 650000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
          resolve(out);
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(t('unreadable'))); };
        img.src = url;
      });
    }
    $('#toolImage').addEventListener('click', () => $('#postImageFile').click());
    $('#postImageFile').addEventListener('change', async () => {
      const f = $('#postImageFile').files[0];
      $('#postImageFile').value = '';
      if (!f) return;
      // vidéo ou edit : gardé tel quel (30 Mo max), envoyé au moment de poster
      if (/^video\//.test(f.type) || /\.(mp4|mov|webm)$/i.test(f.name)) {
        if (!shared) { hint.textContent = t('videoNeedServer'); return; }
        if (f.size > 30 * 1024 * 1024) { hint.textContent = t('videoTooBig'); return; }
        setVideo(f);
        hint.textContent = '';
        return;
      }
      try { setImage(await shrinkPostImage(f)); } catch (e) { hint.textContent = e.message; }
    });
    $('#imgRemove').addEventListener('click', () => { setImage(null); setVideo(null); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = textEl.value.trim();
      if (!text && !pendingImage && !pendingVideo) { hint.textContent = t('writeFirst'); textEl.focus(); return; }
      if (!me()) { hint.textContent = t('pickNick'); pseudoEl.focus(); return; }
      try {
        const video = pendingVideo ? await uploadVideo(pendingVideo) : undefined;
        await backend.post(text, author(), null, quoting ? quoting.id : null, pendingImage, video);
        clearCompose();
        closeCompose();
        sendSound();
        hint.textContent = t('posted');
        status(t('postedStatus'));
        await refresh();
        listEl.scrollTop = 0;
      } catch (err) { hint.textContent = err.message; }
    });

    /* --- photo de profil : menu sur ma photo --- */
    const avBtn = $('#feedAvatar'), avMenu = $('#avatarMenu'), avFile = $('#avatarFile');
    const toggleAvMenu = (open) => {
      avMenu.hidden = !open;
      avBtn.setAttribute('aria-expanded', String(open));
      if (open) $('[data-av="remove"]', avMenu).hidden = !(myUid && profiles[myUid] && profiles[myUid].avatar);
    };
    avBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleAvMenu(avMenu.hidden); });
    document.addEventListener('click', (e) => { if (!avMenu.hidden && !avMenu.contains(e.target)) toggleAvMenu(false); });
    avMenu.addEventListener('click', (e) => {
      const b = e.target.closest('[data-av]');
      if (!b) return;
      toggleAvMenu(false);
      if (b.dataset.av === 'change') avFile.click();
      if (b.dataset.av === 'remove') saveProfile({ avatar: null }, t('photoRemoved'));
      if (b.dataset.av === 'profile') openProfile(myUid, author());
    });
    // l'image choisie est recadrée en carré et réduite (160 × 160) avant l'envoi
    function shrinkImage(file) {
      return new Promise((resolve, reject) => {
        if (!file || !/^image\//.test(file.type)) return reject(new Error(t('pickImage')));
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const S = 160, side = Math.min(img.naturalWidth, img.naturalHeight);
          const c = document.createElement('canvas');
          c.width = c.height = S;
          const g = c.getContext('2d');
          g.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, S, S);
          URL.revokeObjectURL(url);
          resolve(c.toDataURL('image/jpeg', 0.85));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(t('unreadable'))); };
        img.src = url;
      });
    }
    avFile.addEventListener('change', async () => {
      const file = avFile.files[0];
      avFile.value = '';
      if (!file) return;
      try { await saveProfile({ avatar: await shrinkImage(file) }, t('photoChanged')); }
      catch (e) { hint.textContent = e.message; $('#profileHint').textContent = e.message; }
    });
    async function saveProfile(data, msg) {
      try {
        const j = await backend.saveProfile(Object.assign({ name: me() }, data));
        myUid = j.me;
        profiles[myUid] = j.profile;
        updateAvatar();
        updateMe();
        render();
        if (!$('#profileDlg').hidden && profileUid === myUid) fillProfile(myUid, author());
        if (msg) { status(msg); hint.textContent = msg; $('#profileHint').textContent = msg; }
      } catch (e) { hint.textContent = e.message; $('#profileHint').textContent = e.message; }
    }

    /* --- fenêtre de profil --- */
    let profileUid = null;
    function fillProfile(uid, fallbackName) {
      const prof = (uid && profiles[uid]) || {};
      const mine = !!uid && uid === myUid;
      const name = mine ? author() : (prof.name || fallbackName || 'Fan');
      const theirs = posts.filter((p) => p.uid === uid && !p.repostOf && !p.replyTo);
      $('#profileTitle').textContent = mine ? t('myProfile') : t('profileOf', { a: name });
      paintAvatar($('#profilePic'), name, uid);
      $('#profileName').textContent = name;
      $('#profileName').append(verifiedBadge(uid));
      $('#profileHandle').textContent = '@' + name.replace(/\s+/g, '');
      // la mention « créatrice », en gris, seulement sur son profil à elle
      $('#profileCreator').hidden = !isCreator(uid);
      const reposts = posts.filter((p) => p.uid === uid && p.repostOf).sort((x, y) => y.at - x.at);
      $('#profileStats').textContent = t(theirs.length > 1 ? 'nPosts' : 'nPost', { n: theirs.length }) + ' · ' + t('nReposts', { n: reposts.length });
      const rl = $('#profileReposts');
      rl.textContent = '';
      const byIdP = new Map(posts.map((p) => [p.id, p]));
      if (!reposts.length) {
        const e = document.createElement('p');
        e.className = 'profile-empty';
        e.textContent = t('noReposts');
        rl.appendChild(e);
      }
      reposts.slice(0, 10).forEach((r) => {
        const card = quoteCard(byIdP.get(r.repostOf));
        card.classList.add('profile-repost');
        const when = document.createElement('span');
        when.className = 'profile-repost-when';
        when.textContent = '⟲ ' + ago(r.at);
        card.prepend(when);
        rl.appendChild(card);
      });
      const bio = $('#profileBio');
      bio.textContent = prof.bio || (mine ? '' : t('noBio'));
      bio.hidden = mine;
      $('#profileEdit').hidden = !mine;
      $('#profileFoot').hidden = !mine;
      $('#profileLegal').hidden = !mine;
      $('#profileLogin').hidden = !mine || !shared;
      if (mine) { $('#loginCode').value = clientId; $('#loginCode').type = 'password'; $('#loginShow').textContent = t('loginShow'); $('#loginInput').value = ''; }
      $('#profErase').hidden = !shared;
      if (mine) { $('#profileBioInput').value = prof.bio || ''; $('#profileHint').textContent = ''; }
      renderGrid(theirs.slice().sort((x, y) => y.at - x.at));
      profTab('posts');
      paintBanner(null);
      $('#pbActions').hidden = !mine || !shared;
      $('#profileHlSec').hidden = true;
      $('#profilePic').classList.remove('has-story');
      $('#profileSince').textContent = '';
      renderBadges(uid, { posts: theirs.length, likes: theirs.reduce((n, p) => n + p.likes, 0), friends: 0, followers: 0 });
      renderFriends(null);
    }
    /* --- page de profil : grille de posts (TikTok), badges et amis (Roblox) --- */
    function renderGrid(list) {
      const grid = $('#profilePosts');
      grid.textContent = '';
      if (!list.length) {
        const e = document.createElement('p');
        e.className = 'profile-empty';
        e.textContent = t('noPosts');
        grid.appendChild(e);
        return;
      }
      list.forEach((p) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ptile' + (p.image ? ' has-img' : '');
        if (p.image && /\.(mp4|webm|mov)$/i.test(p.image)) {
          const v = document.createElement('video'); v.src = p.image + '#t=0.5'; v.muted = true; v.preload = 'metadata'; v.setAttribute('playsinline', ''); b.appendChild(v);
          const play = document.createElement('span'); play.className = 'ptile-play'; play.textContent = '▶'; b.appendChild(play);
        } else if (p.image) { const img = document.createElement('img'); img.src = p.image; img.alt = ''; img.loading = 'lazy'; b.appendChild(img); }
        const tx = document.createElement('span');
        tx.className = 'ptile-text';
        tx.textContent = p.text || '';
        const st = document.createElement('span');
        st.className = 'ptile-stats';
        st.textContent = '♥ ' + (p.likes || 0) + '   💬 ' + (p.replies || 0);
        const when = document.createElement('span');
        when.className = 'ptile-when';
        when.textContent = ago(p.at);
        b.append(tx, when, st);
        b.addEventListener('click', () => { closeDialog($('#profileDlg')); showTab('actu-' + p.id); });
        grid.appendChild(b);
      });
    }
    const BADGES = [
      ['👑', 'bdgCreator', (u) => isCreator(u), true],
      ['✏️', 'bdgFirstPost', (u, s) => s.posts >= 1], ['📝', 'bdg10Posts', (u, s) => s.posts >= 10], ['📚', 'bdg50Posts', (u, s) => s.posts >= 50],
      ['❤️', 'bdg10Likes', (u, s) => s.likes >= 10], ['💖', 'bdg100Likes', (u, s) => s.likes >= 100],
      ['🤝', 'bdgFirstFriend', (u, s) => s.friends >= 1], ['👥', 'bdg10Friends', (u, s) => s.friends >= 10],
      ['⭐', 'bdg10Followers', (u, s) => s.followers >= 10], ['🌟', 'bdg100Followers', (u, s) => s.followers >= 100]
    ];
    function renderBadges(uid, s) {
      const box = $('#profileBadges');
      box.textContent = '';
      BADGES.forEach(([ico, key, test, onlyIfWon]) => {
        const won = !!test(uid, s);
        if (onlyIfWon && !won) return;
        const b = document.createElement('div');
        b.className = 'pbadge' + (won ? ' won' : '');
        b.title = won ? t(key) : '🔒 ' + t(key);
        const i = document.createElement('span'); i.className = 'pbadge-ico'; i.textContent = won ? ico : '🔒';
        const l = document.createElement('span'); l.className = 'pbadge-lbl'; l.textContent = t(key);
        b.append(i, l);
        box.appendChild(b);
      });
    }
    function renderFriends(list) {
      const box = $('#profileFriends');
      box.textContent = '';
      $('#profileFriendsCount').textContent = list ? '(' + list.length + ')' : '';
      if (!list || !list.length) {
        const e = document.createElement('p');
        e.className = 'profile-empty';
        e.textContent = list ? t('noFriendsYet') : '…';
        box.appendChild(e);
        return;
      }
      list.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pfriend';
        const n = document.createElement('span');
        n.className = 'pfriend-name';
        n.textContent = c.name;
        if (c.creator) creatorUid = c.uid;
        n.append(verifiedBadge(c.uid));
        b.append(smallAvatar(c, 58), n);
        b.addEventListener('click', () => openProfile(c.uid, c.name));
        box.appendChild(b);
      });
    }
    function profTab(name) {
      $$('.ptab').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.ptab === name)));
      $$('[data-ppanel]').forEach((p) => { p.hidden = p.dataset.ppanel !== name; });
    }
    $$('.ptab').forEach((b) => b.addEventListener('click', () => profTab(b.dataset.ptab)));
    function openProfile(uid, fallbackName) {
      profileUid = uid;
      fillProfile(uid, fallbackName);
      loadSocial(uid);
      loadFavs(uid);
      openDialog($('#profileDlg'));
    }
    $('#profileSave').addEventListener('click', () => saveProfile({ bio: $('#profileBioInput').value.trim() }, t('saved')));
    $('#profilePhotoBtn').addEventListener('click', () => avFile.click());

    /* ==========================================================
       ABONNÉS, AMIS, FAVORIS ET CHAT (nécessitent le serveur)
       ========================================================== */
    const api = {
      get: (path) => (shared ? server.call('GET', '/api/social/' + path + (path.includes('?') ? '&' : '?') + 'client=' + encodeURIComponent(clientId)) : Promise.reject(new Error(t('needServer')))),
      post: (path, body) => (shared ? server.call('POST', '/api/social/' + path, body || {}) : Promise.reject(new Error(t('needServer'))))
    };

    /* --- profil : stats, s'abonner, ajouter / enlever des amis, écrire --- */
    let socState = null;
    // gros compteurs comme sur TikTok : abonnés, abonnements, j'aime, amis (toujours affichés)
    function renderCounts(s, note) {
      const soc = $('#profileSocial');
      soc.textContent = '';
      soc.classList.add('prof-counts');
      [['followers', s.followers, 'cFollowers'], ['following', s.following, 'cFollowing'], ['likes', s.likes, 'cLikes'], ['friends', s.friends, 'cFriends']].forEach(([k, n, label]) => {
        const box = document.createElement('div');
        box.className = 'prof-count prof-count-' + k;
        const num = document.createElement('strong');
        num.textContent = n >= 10000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'k' : String(n);
        const lab = document.createElement('span');
        lab.textContent = t(label);
        box.append(num, lab);
        soc.appendChild(box);
      });
      if (note) {
        const n = document.createElement('p');
        n.className = 'prof-count-note';
        n.textContent = note;
        soc.appendChild(n);
      }
    }
    async function loadSocial(uid) {
      const box = $('#profileActions');
      box.hidden = true;
      // en attendant (ou sans serveur) : compteurs calculés ici, abonnés à 0
      const theirs = posts.filter((p) => p.uid === uid && !p.repostOf && !p.replyTo);
      const localCounts = { followers: 0, following: 0, likes: theirs.reduce((n, p) => n + p.likes, 0), friends: 0 };
      if (!shared) { renderCounts(localCounts, t('needServer')); return; }
      renderCounts(localCounts);
      if (!uid || !/^[0-9a-f]{16}$/.test(uid)) return;
      try {
        const s = await api.get('profile/' + uid);
        if (profileUid !== uid) return;
        socState = s;
        renderCounts(s);
        if (Array.isArray(s.postsList)) {
          renderGrid(s.postsList);
        }
        renderFriends(s.friendsList || []);
        paintBanner(s.banner);
        renderHighlights(uid, s.highlights || [], uid === myUid);
        $('#profilePic').classList.toggle('has-story', !!s.hasStory);
        renderBadges(uid, s);
        if (s.since) $('#profileSince').textContent = '📅 ' + t('memberSince', { d: new Date(s.since).toLocaleDateString(I18N.locale, { day: 'numeric', month: 'long', year: 'numeric' }) });
        if (uid === myUid) { myFollowers = s.followers; updateMe(); }
        if (s.relation === 'me') return;
        box.hidden = false;
        const ban = $('#profBan');
        ban.hidden = !(creatorUid && myUid === creatorUid);
        ban.textContent = s.banned ? t('unban') : t('ban');
        ban.classList.toggle('on', !!s.banned);
        const fol = $('#profFollow'), fr = $('#profFriend'), fr2 = $('#profFriend2'), msg = $('#profMsg');
        const blk = $('#profBlock');
        blk.textContent = s.blocked ? t('unblock') : t('block');
        // fan bloqué (dans un sens ou dans l'autre) : plus d'abonnement, d'amis ni de messages
        fol.hidden = fr.hidden = s.relation === 'blocked';
        $('#profFriendChip').hidden = $('#profUnfriend').hidden = s.relation !== 'friends';
        if (s.relation === 'blocked') { fr2.hidden = msg.hidden = true; return; }
        if (s.relation === 'friends') fr.hidden = true;
        fol.textContent = s.iFollow ? t('following') : t('follow');
        fol.classList.toggle('btn-accent', !s.iFollow);
        fr2.hidden = s.relation !== 'received';
        msg.hidden = s.relation !== 'friends';
        fr.textContent = { none: t('addFriend'), sent: t('reqSent'), received: t('acceptReq'), friends: t('removeFriend') }[s.relation];
        fr.classList.toggle('btn-accent', s.relation === 'received');
      } catch (e) { renderCounts(localCounts, e.message); }
    }
    async function socialAct(path, body, msg) {
      try {
        await api.post(path, body);
        if (msg) { status(msg); $('#profileHint').textContent = msg; }
        await loadSocial(profileUid);
        refreshChatBadge();
        if (!$('#panel-chat').hidden) loadChatList();
      } catch (e) { $('#profileSocial').textContent = e.message; }
    }
    $('#profFollow').addEventListener('click', () => socialAct('follow/' + profileUid));
    $('#profFriend').addEventListener('click', () => {
      if (!socState) return;
      const name = $('#profileName').textContent;
      const action = { none: 'request', sent: 'cancel', received: 'accept', friends: 'remove' }[socState.relation];
      if (action === 'remove' && !confirm(t('removeConfirm', { a: name }))) return;
      socialAct('friend/' + profileUid, { action }, action === 'request' ? t('friendReqSent') : action === 'accept' ? t('nowFriends') : '');
    });
    $('#profFriend2').addEventListener('click', () => socialAct('friend/' + profileUid, { action: 'decline' }));
    // bannir un fan (créatrice) : ses posts disparaissent pour tout le monde et il ne peut plus rien écrire
    $('#profBan').addEventListener('click', async () => {
      if (!socState) return;
      const name = $('#profileName').textContent;
      if (socState.banned) {
        if (!confirm(t('unbanConfirm', { a: name }))) return;
        await socialAct('ban/' + profileUid, { action: 'unban' }, t('unbanned', { a: name }));
      } else {
        const reason = prompt(t('banConfirm', { a: name }), '');
        if (reason === null) return;
        await socialAct('ban/' + profileUid, { action: 'ban', reason }, t('bannedDone', { a: name }));
      }
      refresh();
      loadStories();
    });
    // liste des bannis dans la fenêtre de modération
    async function loadBans() {
      const box = $('#modBans'), list = $('#modBansList');
      const mine = shared && creatorUid && myUid === creatorUid;
      box.hidden = !mine;
      if (!mine) return;
      list.textContent = '';
      try {
        const j = await api.get('ban');
        if (!j.bans.length) { const p = document.createElement('p'); p.className = 'profile-empty'; p.textContent = t('noBans'); list.appendChild(p); return; }
        j.bans.forEach((b) => {
          const row = document.createElement('div');
          row.className = 'mod-ban-row';
          const n = document.createElement('button'); n.type = 'button'; n.className = 'chat-name'; n.textContent = b.name;
          n.addEventListener('click', () => { closeDialog($('#modDlg')); openProfile(b.uid, b.name); });
          const why = document.createElement('span'); why.className = 'mod-ban-why'; why.textContent = (b.reason ? '« ' + b.reason + ' » · ' : '') + ago(b.at);
          const un = document.createElement('button'); un.type = 'button'; un.className = 'btn'; un.textContent = t('unban');
          un.addEventListener('click', async () => { try { await api.post('ban/' + b.uid, { action: 'unban' }); loadBans(); refresh(); } catch (e) { status(e.message); } });
          row.append(n, why, un);
          list.appendChild(row);
        });
      } catch (e) { box.hidden = true; }
    }

    // supprimer cet ami (il n'est pas prévenu ; on peut toujours se réabonner ou redemander en ami)
    $('#profUnfriend').addEventListener('click', () => {
      const name = $('#profileName').textContent;
      if (!confirm(t('removeConfirm', { a: name }))) return;
      socialAct('friend/' + profileUid, { action: 'remove' }, t('friendRemoved', { a: name }));
    });
    // bloquer un fan : il disparaît de mon fil, plus d'amitié ni de messages
    $('#profBlock').addEventListener('click', async () => {
      if (!socState) return;
      const name = $('#profileName').textContent;
      if (!socState.blocked && !confirm(t('blockConfirm', { a: name }))) return;
      await socialAct('block/' + profileUid, {}, socState.blocked ? t('unblocked') : t('blockedMsg', { a: name }));
      refresh();
    });
    // supprimer toutes mes données (exigé par les stores)
    $('#profErase').addEventListener('click', async () => {
      if (!confirm(t('eraseConfirm'))) return;
      try {
        await api.post('erase');
        try { ['thfc-pseudo', 'thfc-feed'].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* rien */ }
        if (creatorUid === myUid) creatorUid = null;
        status(t('erased'));
        closeDialog($('#profileDlg'));
        pseudoEl.value = '';
        await refresh();
        updateAvatar();
        updateMe();
      } catch (e) { $('#profileHint').textContent = e.message; }
    });

    /* --- code de connexion : retrouver son compte sur un autre appareil --- */
    $('#loginShow').addEventListener('click', () => {
      const c = $('#loginCode'), hide = c.type === 'text';
      c.type = hide ? 'password' : 'text';
      $('#loginShow').textContent = hide ? t('loginShow') : t('loginHide');
    });
    $('#loginCopy').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(clientId); }
      catch (e) { const c = $('#loginCode'); c.type = 'text'; c.select(); document.execCommand('copy'); }
      $('#profileHint').textContent = t('loginCopied');
      status(t('loginCopied'));
    });
    // message affiché juste sous le bouton (bien visible, même sur téléphone)
    const loginMsg = (text, ok) => {
      const m = $('#loginMsg');
      m.textContent = text; m.classList.toggle('ok', !!ok);
      m.scrollIntoView({ block: 'nearest' });
    };
    $('#loginGo').addEventListener('click', async () => {
      // on enlève espaces, retours à la ligne, guillemets ou caractères invisibles ajoutés en collant
      const code = $('#loginInput').value.replace(/[^\w-]/g, '');
      $('#loginInput').value = code;
      if (!/^[\w-]{8,64}$/.test(code)) { loginMsg(t('loginBad')); return; }
      if (code === clientId) { loginMsg(t('loginSame')); return; }
      loginMsg('…');
      // on vérifie que ce code correspond bien à un compte existant
      try {
        const j = await server.call('GET', '/api/posts?client=' + encodeURIComponent(code));
        const known = j.me && (j.profiles || {})[j.me];
        if (!known && !(j.posts || []).some((p) => p.uid === j.me)) { loginMsg(t('loginUnknown')); return; }
        if (!confirm(t('loginConfirm'))) { loginMsg(''); return; }
        store.set('thfc-client', code);
        store.set('thfc-pseudo', (known && known.name) || '');
        if (store.get('thfc-client', null) !== code) { loginMsg(t('loginStoreFail')); return; }
        loginMsg(t('loginOk', { n: (known && known.name) || '' }), true);
        setTimeout(() => location.reload(), 700);
      } catch (e) { loginMsg(t('loginNet', { e: e.message })); }
    });

    /* ==========================================================
       BANNIÈRE DU PROFIL, MENU « ⋯ », STORIES ET ACTIVITÉ
       ========================================================== */
    function paintBanner(src) {
      const b = $('#profileBanner');
      b.style.backgroundImage = src ? 'url("' + src + '")' : '';
      b.classList.toggle('has-banner', !!src);
      $('#pbRemove').hidden = !src;
    }
    // bannière : recadrée en 1200 × 400 avant l'envoi
    function shrinkBanner(file) {
      return new Promise((resolve, reject) => {
        if (!file || !/^image\//.test(file.type)) return reject(new Error(t('pickImage')));
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const W = 1200, H = 400, c = document.createElement('canvas');
          c.width = W; c.height = H;
          const k = Math.max(W / img.naturalWidth, H / img.naturalHeight);
          const w = img.naturalWidth * k, h = img.naturalHeight * k;
          c.getContext('2d').drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
          URL.revokeObjectURL(url);
          let q = 0.82, out = c.toDataURL('image/jpeg', q);
          while (out.length > 500000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
          resolve(out);
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(t('unreadable'))); };
        img.src = url;
      });
    }
    $('#pbChange').addEventListener('click', () => $('#bannerFile').click());
    $('#bannerFile').addEventListener('change', async () => {
      const f = $('#bannerFile').files[0];
      $('#bannerFile').value = '';
      if (!f) return;
      try {
        const data = await shrinkBanner(f);
        await server.call('PUT', '/api/profile', { name: me(), banner: data });
        paintBanner(data);
        status(t('bannerSaved'));
      } catch (e) { $('#profileHint').textContent = e.message; status(e.message); }
    });
    $('#pbRemove').addEventListener('click', async () => {
      try { await server.call('PUT', '/api/profile', { name: me(), banner: null }); paintBanner(null); status(t('bannerRemoved')); }
      catch (e) { status(e.message); }
    });

    // menu « ⋯ » d'un post : mettre en story
    const moreMenu = $('#postMoreMenu');
    function moreBtn(p) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'feed-act act-more';
      b.textContent = '⋯';
      b.setAttribute('aria-label', t('moreActs'));
      b.setAttribute('aria-haspopup', 'menu');
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        moreMenu.textContent = '';
        const add = (label, fn) => { const it = document.createElement('button'); it.type = 'button'; it.setAttribute('role', 'menuitem'); it.textContent = label; it.addEventListener('click', () => { moreMenu.hidden = true; fn(); }); moreMenu.appendChild(it); };
        add('📲 ' + t('toStory'), () => shareToStory(p));
        add('🔗 ' + t('copyLinkMenu'), () => { const u = location.origin + location.pathname + '#actu-' + p.id; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => status(t('linkCopied')), () => prompt('', u)); });
        const r = b.getBoundingClientRect(), sr = document.querySelector('.stage').getBoundingClientRect(), sc = sr.width / 1280 || 1;
        const small = matchMedia('(max-width: 680px)').matches;
        moreMenu.style.left = small ? Math.max(8, r.right - 190) + 'px' : ((r.right - sr.left) / sc - 190) + 'px';
        moreMenu.style.top = small ? (r.bottom + 4) + 'px' : ((r.bottom - sr.top) / sc + 4) + 'px';
        moreMenu.classList.toggle('fixed', small);
        moreMenu.hidden = false;
      });
      return b;
    }
    document.addEventListener('click', (e) => { if (!moreMenu.hidden && !moreMenu.contains(e.target)) moreMenu.hidden = true; });
    async function shareToStory(p) {
      if (!shared) { status(t('needServer')); return; }
      try {
        await server.call('POST', '/api/posts', { story: true, quoteOf: p.id, text: '', author: author(), bg: 'violet' });
        status(t('storyShared'));
        loadStories();
      } catch (e) { status(e.message); }
    }

    /* --- STORIES À LA UNE sur le profil --- */
    function storyCover(el, s) {
      el.textContent = '';
      el.dataset.bg = (s && s.bg) || 'pink';
      if (s && s.image && /\.(mp4|webm|mov)$/i.test(s.image)) { const v = document.createElement('video'); v.src = s.image + '#t=0.3'; v.muted = true; v.preload = 'metadata'; v.setAttribute('playsinline', ''); el.appendChild(v); }
      else if (s && s.image) { const im = document.createElement('img'); im.src = s.image; im.alt = ''; im.loading = 'lazy'; el.appendChild(im); }
      else { const tx = document.createElement('span'); tx.className = 'hl-cover-txt'; tx.textContent = s && s.quoteOf ? '❝' : ((s && s.text) || '★').slice(0, 14); el.appendChild(tx); }
    }
    function renderHighlights(uid, list, mine) {
      const sec = $('#profileHlSec'), box = $('#profileHls');
      sec.hidden = !list.length && !(mine && shared);
      box.textContent = '';
      if (mine && shared) {
        const add = document.createElement('button');
        add.type = 'button'; add.className = 'hl-item hl-add';
        const c = document.createElement('span'); c.className = 'hl-circle'; c.textContent = '＋';
        const n = document.createElement('span'); n.className = 'hl-name'; n.textContent = t('hlNew');
        add.append(c, n);
        add.addEventListener('click', openHlNew);
        box.appendChild(add);
      }
      list.forEach((h) => {
        const b = document.createElement('div');
        b.className = 'hl-item';
        const c = document.createElement('button'); c.type = 'button'; c.className = 'hl-circle';
        c.setAttribute('aria-label', h.title);
        storyCover(c, h.stories[0]);
        c.addEventListener('click', () => {
          Object.assign(storyData.quoted, h.quoted || {});
          openStories([{ uid, list: h.stories }], 0);
        });
        const n = document.createElement('span'); n.className = 'hl-name'; n.textContent = h.title;
        b.append(c, n);
        if (mine) {
          const x = document.createElement('button'); x.type = 'button'; x.className = 'hl-del'; x.textContent = '✕';
          x.setAttribute('aria-label', t('hlDelete'));
          x.addEventListener('click', async () => {
            if (!confirm(t('hlDeleteConfirm', { a: h.title }))) return;
            try { const j = await api.post('highlight', { action: 'delete', id: h.id }); renderHighlights(uid, j.highlights, true); } catch (e) { status(e.message); }
          });
          b.appendChild(x);
        }
        box.appendChild(b);
      });
    }
    // la photo de profil entourée d'un anneau quand la personne a une story en cours : on la touche pour la voir
    $('#profilePic').addEventListener('click', async () => {
      if (!$('#profilePic').classList.contains('has-story')) return;
      await loadStories();
      const groups = storyGroups();
      const i = groups.findIndex((gr) => gr.uid === profileUid);
      if (i >= 0) openStories(groups, i);
    });
    let hlPick = new Set();
    async function openHlNew() {
      hlPick = new Set();
      $('#hlNewName').value = '';
      $('#hlMsg').textContent = '';
      const grid = $('#hlGrid');
      grid.textContent = '…';
      openDialog($('#hlNewDlg'));
      try {
        const j = await api.get('mystories');
        Object.assign(storyData.quoted, j.quoted || {});
        grid.textContent = '';
        if (!j.stories.length) { const p = document.createElement('p'); p.className = 'profile-empty'; p.textContent = t('hlNoStories'); grid.appendChild(p); return; }
        j.stories.forEach((s) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'hl-pick';
          const cov = document.createElement('span'); cov.className = 'hl-pick-cover'; storyCover(cov, s);
          const d = document.createElement('span'); d.className = 'hl-pick-date'; d.textContent = new Date(s.at).toLocaleDateString(I18N.locale, { day: 'numeric', month: 'short' });
          b.append(cov, d);
          b.addEventListener('click', () => { if (hlPick.has(s.id)) hlPick.delete(s.id); else hlPick.add(s.id); b.classList.toggle('on', hlPick.has(s.id)); });
          grid.appendChild(b);
        });
      } catch (e) { grid.textContent = e.message; }
    }
    $('#hlNewGo').addEventListener('click', async () => {
      if (!hlPick.size) { $('#hlMsg').textContent = t('hlPickOne'); return; }
      try {
        const j = await api.post('highlight', { action: 'create', title: $('#hlNewName').value.trim(), stories: [...hlPick] });
        closeDialog($('#hlNewDlg'));
        renderHighlights(myUid, j.highlights, true);
        status(t('hlSaved'));
      } catch (e) { $('#hlMsg').textContent = e.message; }
    });

    /* --- STORIES --- */
    let storyData = { stories: [], quoted: {}, profiles: {} };
    const seenStories = () => new Set(store.get('thfc-story-seen', []));
    function markSeen(id) { const s = seenStories(); s.add(id); store.set('thfc-story-seen', [...s].slice(-400)); }
    async function loadStories() {
      if (!shared) { $('#storyBar').hidden = true; return; }
      try {
        storyData = await server.call('GET', '/api/posts/stories?client=' + encodeURIComponent(clientId));
        Object.assign(profiles, storyData.profiles || {});
      } catch (e) { return; }
      paintStoryBar();
    }
    function storyGroups() {
      const g = new Map();
      storyData.stories.forEach((s) => { if (!g.has(s.uid)) g.set(s.uid, []); g.get(s.uid).push(s); });
      // la mienne d'abord, puis celles pas encore vues, puis les plus récentes
      const seen = seenStories();
      return [...g.entries()].map(([uid, list]) => ({ uid, list, unseen: list.some((x) => !seen.has(x.id)), last: list[list.length - 1].at }))
        .sort((a, b) => (b.uid === myUid) - (a.uid === myUid) || b.unseen - a.unseen || b.last - a.last);
    }
    function paintStoryBar() {
      const bar = $('#storyBar');
      bar.hidden = false;
      bar.textContent = '';
      const groups = storyGroups();
      const mineG = groups.find((x) => x.uid === myUid);
      const add = (uid, name, ring, onClick, plus) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'story-bubble' + (ring ? ' ring-' + ring : '');
        const av = document.createElement('span');
        av.className = 'avatar story-av';
        paintAvatar(av, name, uid);
        b.appendChild(av);
        if (plus) { const pl = document.createElement('span'); pl.className = 'story-plus'; pl.textContent = '+'; b.appendChild(pl); }
        const n = document.createElement('span'); n.className = 'story-name'; n.textContent = name; b.appendChild(n);
        b.addEventListener('click', onClick);
        bar.appendChild(b);
      };
      add(myUid, mineG ? t('myStory') : t('addStory'), mineG ? (mineG.unseen ? 'new' : 'seen') : '', () => (mineG ? openStories(groups, groups.indexOf(mineG)) : openStoryNew()), !mineG);
      if (mineG) {
        const plus = document.createElement('button');
        plus.type = 'button'; plus.className = 'story-add-mini'; plus.textContent = '＋';
        plus.setAttribute('aria-label', t('addStory'));
        plus.addEventListener('click', openStoryNew);
        bar.appendChild(plus);
      }
      groups.forEach((gr, i) => {
        if (gr.uid === myUid) return;
        const name = (profiles[gr.uid] && profiles[gr.uid].name) || gr.list[0].author;
        add(gr.uid, name, gr.unseen ? 'new' : 'seen', () => openStories(groups, i));
      });
    }
    // lecture plein écran
    const sv = { el: $('#storyView'), groups: [], gi: 0, si: 0, timer: 0, t0: 0, dur: 5000, raf: 0 };
    function openStories(groups, gi) {
      sv.groups = groups; sv.gi = gi;
      const seen = seenStories();
      const first = groups[gi].list.findIndex((x) => !seen.has(x.id));
      sv.si = first >= 0 ? first : 0;
      sv.el.hidden = false;
      document.body.classList.add('story-open');
      showStory();
    }
    function closeStories() {
      clearTimeout(sv.timer); cancelAnimationFrame(sv.raf);
      const v = $('video', sv.el); if (v) v.pause();
      sv.el.hidden = true;
      document.body.classList.remove('story-open');
      paintStoryBar();
    }
    function showStory() {
      clearTimeout(sv.timer); cancelAnimationFrame(sv.raf);
      const gr = sv.groups[sv.gi];
      if (!gr) return closeStories();
      const s = gr.list[sv.si];
      markSeen(s.id);
      const name = (profiles[s.uid] && profiles[s.uid].name) || s.author;
      paintAvatar($('#svAv'), name, s.uid);
      $('#svName').textContent = name;
      $('#svName').append(verifiedBadge(s.uid));
      $('#svWhen').textContent = ago(s.at);
      const bars = $('#svBars');
      bars.textContent = '';
      gr.list.forEach((x, i) => { const b = document.createElement('span'); b.className = 'sv-bar'; const f = document.createElement('i'); f.style.width = i < sv.si ? '100%' : '0'; b.appendChild(f); bars.appendChild(b); });
      const stage = $('#svStage');
      stage.textContent = '';
      stage.dataset.bg = s.bg || 'pink';
      sv.dur = 5000;
      let video = null;
      if (s.image && /\.(mp4|webm|mov)$/i.test(s.image)) {
        video = document.createElement('video');
        video.src = s.image; video.playsInline = true; video.setAttribute('playsinline', ''); video.autoplay = true; video.className = 'sv-media';
        video.addEventListener('loadedmetadata', () => { if (isFinite(video.duration)) sv.dur = Math.min(60000, video.duration * 1000); });
        video.addEventListener('ended', nextStory);
        stage.appendChild(video);
      } else if (s.image) {
        const im = document.createElement('img'); im.src = s.image; im.alt = ''; im.className = 'sv-media'; stage.appendChild(im);
      } else if (s.imagePending) {
        const w = document.createElement('p'); w.className = 'sv-text'; w.textContent = t('imgPending'); stage.appendChild(w);
      }
      if (s.quoteOf) {
        const q = storyData.quoted[s.quoteOf];
        const card = quoteCard(q);
        card.classList.add('sv-quote');
        card.addEventListener('click', () => { closeStories(); showTab('actu-' + s.quoteOf); });
        stage.appendChild(card);
      }
      if (s.text) {
        const p = document.createElement('p');
        p.className = s.image || s.quoteOf ? 'sv-caption' : 'sv-text';
        richText(s.text, p);
        stage.appendChild(p);
      }
      if (s.imagePending && s.mine) { const n = document.createElement('p'); n.className = 'sv-pending'; n.textContent = t('imgPendingMine'); stage.appendChild(n); }
      sv.t0 = performance.now();
      const fill = $$('.sv-bar i', bars)[sv.si];
      const tick = () => {
        const k = Math.min(1, (performance.now() - sv.t0) / sv.dur);
        if (video && isFinite(video.duration) && video.duration) fill.style.width = (video.currentTime / video.duration * 100) + '%';
        else fill.style.width = (k * 100) + '%';
        if (k >= 1 && !video) return nextStory();
        sv.raf = requestAnimationFrame(tick);
      };
      sv.raf = requestAnimationFrame(tick);
    }
    function nextStory() {
      const gr = sv.groups[sv.gi];
      if (sv.si < gr.list.length - 1) sv.si++;
      else { sv.gi++; sv.si = 0; if (!sv.groups[sv.gi]) return closeStories(); }
      showStory();
    }
    function prevStory() {
      if (sv.si > 0) sv.si--;
      else if (sv.gi > 0) { sv.gi--; sv.si = sv.groups[sv.gi].list.length - 1; }
      showStory();
    }
    $('#svNext').addEventListener('click', nextStory);
    $('#svPrev').addEventListener('click', prevStory);
    $('#svClose').addEventListener('click', closeStories);
    document.addEventListener('keydown', (e) => {
      if (sv.el.hidden) return;
      if (e.key === 'Escape') closeStories();
      if (e.key === 'ArrowRight') nextStory();
      if (e.key === 'ArrowLeft') prevStory();
    });
    // création d'une story
    const STORY_BGS = ['pink', 'violet', 'black', 'blue', 'sunset', 'mint'];
    let storyImg = null, storyVid = null, storyBg = 'pink';
    function paintStoryNew() {
      const pv = $('#storyNewPreview');
      pv.dataset.bg = storyBg;
      $('#storyNewImg').hidden = !storyImg;
      if (storyImg) $('#storyNewImg').src = storyImg;
      const v = $('#storyNewVid');
      v.hidden = !storyVid;
      pv.classList.toggle('has-media', !!(storyImg || storyVid));
      const bgs = $('#storyNewBgs');
      bgs.textContent = '';
      STORY_BGS.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'story-bg-dot' + (c === storyBg ? ' on' : ''); b.dataset.bg = c;
        b.setAttribute('aria-label', c);
        b.addEventListener('click', () => { storyBg = c; paintStoryNew(); });
        bgs.appendChild(b);
      });
    }
    function openStoryNew() {
      if (!shared) { status(t('needServer')); return; }
      storyImg = null; storyVid = null; storyBg = 'pink';
      const v = $('#storyNewVid'); if (v.src) { URL.revokeObjectURL(v.src); v.removeAttribute('src'); }
      $('#storyNewText').value = '';
      $('#storyNewMsg').textContent = '';
      paintStoryNew();
      openDialog($('#storyNewDlg'));
    }
    $('#storyNewMedia').addEventListener('click', () => $('#storyNewFile').click());
    $('#storyNewFile').addEventListener('change', async () => {
      const f = $('#storyNewFile').files[0];
      $('#storyNewFile').value = '';
      if (!f) return;
      const v = $('#storyNewVid');
      if (/^video\//.test(f.type) || /\.(mp4|mov|webm)$/i.test(f.name)) {
        if (f.size > 30 * 1024 * 1024) { $('#storyNewMsg').textContent = t('videoTooBig'); return; }
        storyImg = null; storyVid = f;
        v.src = URL.createObjectURL(f); v.play().catch(() => {});
      } else {
        try { storyImg = await shrinkPostImage(f); storyVid = null; } catch (e) { $('#storyNewMsg').textContent = e.message; return; }
      }
      paintStoryNew();
    });
    $('#storyNewGo').addEventListener('click', async () => {
      const text = $('#storyNewText').value.trim();
      if (!text && !storyImg && !storyVid) { $('#storyNewMsg').textContent = t('writeFirst'); return; }
      $('#storyNewMsg').textContent = '…';
      try {
        const video = storyVid ? await uploadVideo(storyVid) : undefined;
        await server.call('POST', '/api/posts', { story: true, text, image: storyImg || undefined, video, bg: storyBg, author: author() });
        closeDialog($('#storyNewDlg'));
        status(t('storyPosted'));
        loadStories();
      } catch (e) { $('#storyNewMsg').textContent = e.message; }
    });

    /* --- ACTIVITÉ : quand on m'a répondu, mentionné, cité, republié ou mis en story --- */
    let activity = { items: [], lastRead: 0 };
    async function loadActivity() {
      if (!shared || !myUid) return;
      try { activity = await api.get('activity'); } catch (e) { return; }
      const n = activity.items.filter((x) => x.at > activity.lastRead).length;
      const badge = $('#bellBadge');
      badge.hidden = !n;
      badge.textContent = n > 99 ? '99+' : String(n);
      if (!$('#activityDlg').hidden) paintActivity();
    }
    function paintActivity() {
      const box = $('#activityList');
      box.textContent = '';
      if (!activity.items.length) {
        const e = document.createElement('p'); e.className = 'profile-empty'; e.textContent = t('noActivity'); box.appendChild(e); return;
      }
      const ICO = { reply: '💬', replyComment: '↩', mention: '＠', quote: '❝', repost: '⟲', story: '📲' };
      activity.items.forEach((a) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'act-item' + (a.at > activity.lastRead ? ' unread' : '');
        const av = document.createElement('span'); av.className = 'avatar act-av'; paintAvatar(av, a.name, a.from);
        const ico = document.createElement('span'); ico.className = 'act-ico act-' + a.type; ico.textContent = ICO[a.type] || '•';
        const tx = document.createElement('span'); tx.className = 'act-txt';
        const who = document.createElement('b'); who.textContent = a.name; who.append(verifiedBadge(a.from));
        tx.append(who, ' ' + t('act_' + a.type));
        if (a.text) { const q = document.createElement('span'); q.className = 'act-snip'; q.textContent = '« ' + a.text + ' »'; tx.append(q); }
        const w = document.createElement('span'); w.className = 'act-when'; w.textContent = ago(a.at); tx.append(w);
        b.append(av, ico, tx);
        b.addEventListener('click', () => { closeDialog($('#activityDlg')); showTab('actu-' + (a.type === 'reply' || a.type === 'replyComment' || a.type === 'repost' || a.type === 'story' ? a.target : a.postId)); });
        box.appendChild(b);
      });
    }
    $('#feedBell').addEventListener('click', async () => {
      if (!shared) { status(t('needServer')); return; }
      paintActivity();
      openDialog($('#activityDlg'));
      await loadActivity();
      paintActivity();
      // tout est marqué comme lu
      api.post('activity').then(() => { activity.lastRead = Date.now(); $('#bellBadge').hidden = true; }).catch(() => {});
    });
    setInterval(() => { if (!document.hidden) { loadActivity(); if (!$('#panel-actu').hidden) loadStories(); } }, 20000);

    /* --- MON COMPTE : identifiant + mot de passe (se reconnecter depuis n'importe quel appareil) --- */
    let myUsername = null;
    const authDlg = $('#authDlg');
    const authMsg = (text, ok) => { const m = $('#authMsg'); m.textContent = text || ''; m.classList.toggle('ok', !!ok); };
    const authErr = (e) => {
      const code = e && e.message;
      const known = { banned: 'bannedMsg', badLogin: 'authBadLogin', tooMany: 'authTooMany', taken: 'authTaken', badUser: 'authUserRule', badPass: 'authPassRule', badOld: 'authBadOld', already: 'authAlready', noAccount: 'authNoAccount' }[code];
      authMsg(known ? t(known) : t('loginNet', { e: code || '?' }));
    };
    function authTab(name) {
      $$('.auth-tab', authDlg).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.auth === name)));
      $$('[data-auth-form]', authDlg).forEach((f) => { f.hidden = f.dataset.authForm !== name; });
      authMsg('');
    }
    function paintAuth() {
      const has = !!myUsername;
      $('#authStatus').textContent = has ? t('authAs', { u: myUsername }) : t('authNone');
      $('#authStatus').classList.toggle('ok', has);
      $('#authTabRegister').hidden = has;
      $('#authTabPassword').hidden = !has;
      $('#authLogout').hidden = !has;
      const label = has ? '👤 @' + myUsername : '🔐 ' + t('authLoginBtn');
      if ($('#meAccount')) $('#meAccount').textContent = label;
    }
    async function loadAuth() {
      if (!shared) return;
      try { myUsername = (await server.call('GET', '/api/auth/me?client=' + encodeURIComponent(clientId))).username || null; }
      catch (e) { /* rien */ }
      authLoaded = true;
      paintAuth();
      authGate();
    }
    ACTIONS.account = async () => {
      if ($('#profileDlg') && !$('#profileDlg').hidden) closeDialog($('#profileDlg'));
      openDialog(authDlg);
      if (!shared) await reconnect();
      if (!shared) { authMsg(t('needServer')); return; }
      await loadAuth();
      authTab(myUsername ? 'password' : 'register');
    };
    $$('.auth-tab', authDlg).forEach((b) => b.addEventListener('click', () => authTab(b.dataset.auth)));
    $('#authLogin').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = $('#authLoginUser').value.trim(), password = $('#authLoginPass').value;
      if (!username || !password) { authMsg(t('authFill')); return; }
      authMsg('…');
      try {
        const j = await server.call('POST', '/api/auth/login', { username, password });
        if (j.clientId === clientId) { authMsg(t('loginSame'), true); return; }
        store.set('thfc-client', j.clientId);
        store.set('thfc-pseudo', j.name || '');
        if (store.get('thfc-client', null) !== j.clientId) { authMsg(t('loginStoreFail')); return; }
        authMsg(t('loginOk', { n: j.name || j.username }), true);
        setTimeout(() => location.reload(), 700);
      } catch (err) { authErr(err); }
    });
    $('#authRegister').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = $('#authRegUser').value.trim(), password = $('#authRegPass').value;
      if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(username)) { authMsg(t('authUserRule')); return; }
      if (password.length < 6) { authMsg(t('authPassRule')); return; }
      if (password !== $('#authRegPass2').value) { authMsg(t('authMismatch')); return; }
      authMsg('…');
      try {
        // le compte actuel (posts, likes, amis, badge…) reçoit ces identifiants : on ne perd rien
        const j = await server.call('POST', '/api/auth/register', { username, password });
        myUsername = j.username;
        if (!me()) { pseudoEl.value = j.username; store.set('thfc-pseudo', j.username); }
        refresh();
        $('#authRegPass').value = $('#authRegPass2').value = '';
        paintAuth();
        authTab('password');
        authMsg(t('authCreated', { u: j.username }), true);
      } catch (err) { authErr(err); }
    });
    $('#authPassword').addEventListener('submit', async (e) => {
      e.preventDefault();
      const old = $('#authOldPass').value, password = $('#authNewPass').value;
      if (password.length < 6) { authMsg(t('authPassRule')); return; }
      if (password !== $('#authNewPass2').value) { authMsg(t('authMismatch')); return; }
      authMsg('…');
      try {
        await server.call('POST', '/api/auth/password', { old, password });
        $('#authOldPass').value = $('#authNewPass').value = $('#authNewPass2').value = '';
        authMsg(t('authPassChanged'), true);
      } catch (err) { authErr(err); }
    });
    $('#authLogout').addEventListener('click', () => {
      if (!confirm(t('authLogoutConfirm', { u: myUsername || '' }))) return;
      // nouvel identifiant anonyme sur cet appareil ; le compte reste sur le serveur
      const fresh = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2);
      store.set('thfc-client', fresh);
      try { ['thfc-pseudo', 'thfc-feed'].forEach((k) => localStorage.removeItem(k)); } catch (err) { /* rien */ }
      location.reload();
    });
    // Fil d'actu et Chat : il faut être inscrit (pseudo + mot de passe) ou connecté
    let authLoaded = false;
    const needsAuth = () => ['actu', 'chat'].includes(document.body.dataset.tab);
    function authGate() {
      if (!shared || !authLoaded || myUsername || !needsAuth() || store.get('thfc-terms', false) !== true || !authDlg.hidden) return;
      ACTIONS.account();
    }
    document.addEventListener('tabshown', () => setTimeout(authGate, 50));
    // fenêtre fermée sans s'inscrire : retour à l'accueil
    authDlg.addEventListener('click', (e) => {
      if (!e.target.closest('[data-close]') && e.target !== authDlg) return;
      setTimeout(() => { if (authDlg.hidden && !myUsername && shared && needsAuth()) showTab('accueil'); }, 0);
    });

    /* --- règles de la communauté : à accepter une fois avant le fil d'actu et le chat --- */
    const termsOk = () => store.get('thfc-terms', false) === true;
    document.addEventListener('tabshown', (e) => {
      if ((e.detail === 'actu' || e.detail === 'chat') && !termsOk()) openDialog($('#termsDlg'));
    });
    $('#termsAccept').addEventListener('click', () => { store.set('thfc-terms', true); closeDialog($('#termsDlg')); setTimeout(authGate, 50); });
    $('#termsRefuse').addEventListener('click', () => { closeDialog($('#termsDlg')); showTab('accueil'); });
    $('#profMsg').addEventListener('click', () => {
      const uid = profileUid;
      closeDialog($('#profileDlg'));
      showTab('chat');
      openChat(uid);
    });

    /* --- favoris : icône comme sur TikTok, la liste est dans « Mon profil » --- */
    function favBtn(p) {
      const b = actButton('act-fav', 'fav', p.faved ? t('unfav') : t('fav'), p.favs || 0, p.faved);
      b.addEventListener('click', () => act(() => backend.fav(p.id), p.faved ? '' : t('favAdded')));
      return b;
    }
    async function loadFavs(uid) {
      const list = $('#profileFavs');
      const mine = !!uid && uid === myUid;
      $('#ptabFavs').hidden = !mine;
      if (!mine) return;
      list.textContent = '';
      let favs = [];
      try {
        if (shared) {
          const j = await api.get('favorites');
          Object.assign(profiles, j.profiles || {});
          favs = j.posts || [];
        } else favs = posts.filter((p) => p.faved && !p.repostOf);
      } catch (e) { favs = []; }
      if (!favs.length) {
        const e = document.createElement('p');
        e.className = 'profile-empty';
        e.textContent = t('noFavs');
        list.appendChild(e);
      }
      favs.slice(0, 20).forEach((p) => {
        const c = quoteCard(p);
        c.classList.add('profile-repost');
        list.appendChild(c);
      });
    }

    /* --- le chat --- */
    let chatWith = null, chatLast = 0, chatFriends = [];
    const chatEl = { side: $('.chat-side'), req: $('#chatRequests'), friends: $('#chatFriends'), empty: $('#chatEmpty'),
      conv: $('#chatConv'), head: $('#chatHead'), msgs: $('#chatMsgs'), form: $('#chatForm'), text: $('#chatText') };
    chatEl.text.placeholder = t('chatPh');

    function smallAvatar(c, size) {
      const a = document.createElement('span');
      a.className = 'avatar chat-av';
      if (size) { a.style.width = a.style.height = size + 'px'; }
      if (c.avatar) profiles[c.uid] = Object.assign({}, profiles[c.uid], { avatar: c.avatar, name: c.name });
      paintAvatar(a, c.name, c.uid);
      return a;
    }
    // bouton « Demandes d'ami » : ouvre / ferme la liste des demandes à droite
    let reqOpen = false;
    const reqView = $('#chatReqView'), reqBtn = $('#chatReqBtn');
    function showReqView(open) {
      reqOpen = open;
      reqBtn.setAttribute('aria-expanded', String(open));
      reqBtn.classList.toggle('on', open);
      reqView.hidden = !open;
      if (open) { chatEl.empty.hidden = true; chatEl.conv.hidden = true; }
      else if (chatWith) chatEl.conv.hidden = false;
      else chatEl.empty.hidden = false;
    }
    reqBtn.addEventListener('click', () => { showReqView(!reqOpen); if (reqOpen) loadChatList(); });
    function setEmpty(title, text, showBtn) {
      if (reqOpen) { chatEl.empty.hidden = true; chatEl.conv.hidden = true; }
      else { chatEl.empty.hidden = false; chatEl.conv.hidden = true; }
      $('#chatEmptyTitle').textContent = title;
      $('#chatEmptyText').textContent = text;
      $('#chatGoFeed').hidden = !showBtn;
    }
    async function loadChatList() {
      if (!shared) {
        chatEl.req.textContent = chatEl.friends.textContent = '';
        setEmpty(t('chatEmptyTitle'), t('needServer'), false);
        return;
      }
      let d;
      try { d = await api.get('chat'); } catch (e) { setEmpty(t('chatEmptyTitle'), e.message, false); return; }
      chatFriends = d.friends;
      // demandes reçues (dans la vue « Demandes d'ami ») + leur nombre sur le bouton
      chatEl.req.textContent = '';
      $('#chatNoReq').hidden = d.requests.length > 0;
      const rc = $('#chatReqCount');
      rc.hidden = !d.requests.length;
      rc.textContent = d.requests.length;
      d.requests.forEach((c) => {
        const row = document.createElement('div');
        row.className = 'chat-req';
        const name = document.createElement('button');
        name.type = 'button';
        name.className = 'chat-name';
        name.textContent = c.name;
        if (c.creator) creatorUid = c.uid;
        name.append(verifiedBadge(c.uid));
        name.addEventListener('click', () => openProfile(c.uid, c.name));
        const ok = document.createElement('button');
        ok.type = 'button';
        ok.className = 'btn btn-accent chat-mini';
        ok.textContent = t('accept');
        ok.addEventListener('click', async () => { await api.post('friend/' + c.uid, { action: 'accept' }); status(t('nowFriends')); await loadChatList(); openChat(c.uid); refreshChatBadge(); });
        const no = document.createElement('button');
        no.type = 'button';
        no.className = 'btn chat-mini';
        no.textContent = t('decline');
        no.addEventListener('click', async () => { await api.post('friend/' + c.uid, { action: 'decline' }); loadChatList(); refreshChatBadge(); });
        const acts = document.createElement('div');
        acts.className = 'chat-req-acts';
        acts.append(ok, no);
        row.append(smallAvatar(c), name, acts);
        chatEl.req.appendChild(row);
      });
      // amis
      chatEl.friends.textContent = '';
      if (!d.friends.length) {
        const e = document.createElement('p');
        e.className = 'chat-none';
        e.textContent = t('chatNoFriends');
        chatEl.friends.appendChild(e);
      }
      d.friends.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chat-friend' + (c.uid === chatWith ? ' on' : '');
        const info = document.createElement('span');
        info.className = 'chat-friend-info';
        const n = document.createElement('span');
        n.className = 'chat-name';
        n.textContent = c.name;
        if (c.creator) creatorUid = c.uid;
        n.append(verifiedBadge(c.uid));
        const last = document.createElement('span');
        last.className = 'chat-last';
        last.textContent = c.last ? (c.last.mine ? '↪ ' : '') + (c.last.voice ? t('voiceMsg') : c.last.text) : t('chatSay', { a: c.name });
        info.append(n, last);
        b.append(smallAvatar(c), info);
        if (c.unread && c.uid !== chatWith) {
          const u = document.createElement('span');
          u.className = 'chat-unread';
          u.textContent = c.unread;
          b.appendChild(u);
        }
        b.addEventListener('click', () => openChat(c.uid));
        chatEl.friends.appendChild(b);
      });
      if (chatWith && !d.friends.some((c) => c.uid === chatWith)) { chatWith = null; setChatFull(); } // plus amis
      if (!chatWith) {
        if (d.friends.length) setEmpty(t('chatPick'), t('chatPickText'), false);
        else setEmpty(t('chatEmptyTitle'), t('chatEmptyText'), true);
      }
    }
    function addMessages(list) {
      list.forEach((m) => {
        if ($('[data-mid="' + m.id + '"]', chatEl.msgs)) return;
        const row = document.createElement('div');
        row.className = 'msg ' + (m.mine ? 'mine' : 'theirs');
        row.dataset.mid = m.id;
        const bub = document.createElement('div');
        bub.className = 'msg-bubble';
        if (m.voice) voiceBubble(bub, m);
        else richText(m.text, bub);
        const when = document.createElement('span');
        when.className = 'msg-when';
        const d = new Date(m.at);
        when.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes());
        row.append(bub, when);
        chatEl.msgs.appendChild(row);
        chatLast = Math.max(chatLast, m.at);
      });
      if (list.length) chatEl.msgs.scrollTop = chatEl.msgs.scrollHeight;
    }
    /* --- messages vocaux --- */
    const fmtDur = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + pad(s % 60); };
    let voicePlaying = null;
    function voiceBubble(bub, m) {
      bub.classList.add('msg-voice');
      const play = document.createElement('button');
      play.type = 'button'; play.className = 'voice-play'; play.textContent = '▶';
      play.setAttribute('aria-label', t('voiceMsg'));
      const bar = document.createElement('span'); bar.className = 'voice-bar';
      // petite onde décorative (toujours la même pour un même vocal)
      let seed = 0; for (const ch of m.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
      for (let i = 0; i < 22; i++) { seed = (seed * 1103515245 + 12345) >>> 0; const w = document.createElement('i'); w.style.height = (25 + (seed % 75)) + '%'; bar.appendChild(w); }
      const time = document.createElement('span'); time.className = 'voice-time'; time.textContent = fmtDur(m.dur);
      bub.append(play, bar, time);
      let audio = null;
      const paint = () => {
        const d = audio && isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (m.dur || 1);
        const k = audio ? Math.min(1, audio.currentTime / d) : 0;
        [...bar.children].forEach((w, i) => w.classList.toggle('on', i / bar.children.length < k));
        time.textContent = audio && !audio.paused ? fmtDur(audio.currentTime) : fmtDur(m.dur);
      };
      play.addEventListener('click', async () => {
        if (!audio) {
          play.textContent = '…';
          try {
            const r = await fetch('/api/voice/' + encodeURIComponent(m.id) + '?client=' + encodeURIComponent(clientId));
            if (!r.ok) throw new Error(r.status);
            audio = new Audio(URL.createObjectURL(await r.blob()));
            audio.addEventListener('timeupdate', paint);
            audio.addEventListener('ended', () => { play.textContent = '▶'; audio.currentTime = 0; paint(); });
            audio.addEventListener('pause', () => { play.textContent = '▶'; paint(); });
            audio.addEventListener('play', () => { play.textContent = '❚❚'; });
          } catch (e) { play.textContent = '▶'; status(t('voiceFail')); audio = null; return; }
        }
        if (audio.paused) {
          if (voicePlaying && voicePlaying !== audio) voicePlaying.pause();
          voicePlaying = audio;
          audio.play().catch(() => status(t('voiceFail')));
        } else audio.pause();
      });
    }

    // enregistrement : appuie sur le micro, parle, puis ➤ pour envoyer (✕ pour annuler)
    const micBtn = $('#chatMic'), recBox = $('#chatRec');
    const REC_MAX = 120;
    const REC_MIME = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus']
      .find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || '';
    let rec = null;
    function paintRec() {
      const on = !!rec;
      chatEl.form.classList.toggle('recording', on);
      recBox.hidden = !on;
      chatEl.text.hidden = on;
      micBtn.setAttribute('aria-label', t(on ? 'micSend' : 'micBtn'));
      micBtn.title = t(on ? 'micSend' : 'micBtn');
      if (on) $('#chatRecHint').textContent = t('micRec');
    }
    function micMsg(text) {
      status(text);
      const hi = document.createElement('p');
      hi.className = 'chat-hi chat-mic-msg';
      hi.textContent = text;
      $$('.chat-mic-msg', chatEl.msgs).forEach((x) => x.remove());
      chatEl.msgs.appendChild(hi);
      chatEl.msgs.scrollTop = chatEl.msgs.scrollHeight;
      setTimeout(() => hi.remove(), 9000);
    }
    async function startRec() {
      if (!chatWith || rec) return;
      if (!window.isSecureContext) { micMsg(t('micNeedsHttps')); return; }
      if (!window.MediaRecorder || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { micMsg(t('micUnsupported')); return; }
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
      catch (e) { micMsg(t('micDenied')); return; }
      let mr;
      try { mr = new MediaRecorder(stream, REC_MIME ? { mimeType: REC_MIME, audioBitsPerSecond: 48000 } : undefined); }
      catch (e) { stream.getTracks().forEach((x) => x.stop()); micMsg(t('micUnsupported')); return; }
      const r = { mr, stream, chunks: [], t0: Date.now(), cancel: false, to: chatWith, timer: 0 };
      rec = r;
      mr.addEventListener('dataavailable', (e) => { if (e.data && e.data.size) r.chunks.push(e.data); });
      mr.addEventListener('stop', () => finishRec(r));
      mr.start(250);
      r.timer = setInterval(() => {
        const s = (Date.now() - r.t0) / 1000;
        $('#chatRecTime').textContent = fmtDur(s);
        if (s >= REC_MAX) stopRec(false);
      }, 200);
      $('#chatRecTime').textContent = '0:00';
      paintRec();
    }
    function stopRec(cancel) {
      if (!rec) return;
      rec.cancel = cancel;
      try { rec.mr.stop(); } catch (e) { finishRec(rec); }
    }
    async function finishRec(r) {
      if (r.finished) return;
      r.finished = true;
      clearInterval(r.timer);
      r.stream.getTracks().forEach((x) => x.stop());
      if (rec === r) rec = null;
      paintRec();
      if (r.cancel) return;
      const dur = (Date.now() - r.t0) / 1000;
      if (dur < 0.8) { micMsg(t('micShort')); return; }
      const type = ((r.mr.mimeType || REC_MIME || 'audio/webm').split(';')[0]) || 'audio/webm';
      const blob = new Blob(r.chunks, { type });
      if (blob.size > 1024 * 1024) { micMsg(t('micTooLong')); return; }
      try {
        const dataUrl = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob); });
        const voice = String(dataUrl).replace(/^data:[^;,]*/, 'data:' + type);
        const j = await api.post('chat/' + r.to, { voice, dur });
        sendSound();
        if (r.to === chatWith) {
          const hi = $('.chat-hi', chatEl.msgs);
          if (hi) hi.remove();
          addMessages([j.message]);
        }
      } catch (e) { micMsg(e.message || t('voiceFail')); }
    }
    micBtn.addEventListener('click', () => { if (rec) stopRec(false); else startRec(); });
    $('#chatRecCancel').addEventListener('click', () => stopRec(true));

    // sur téléphone : la conversation prend tout l'écran, en noir
    function setChatFull() {
      document.body.classList.toggle('chat-full', !!chatWith && !$('#panel-chat').hidden);
    }
    function closeConversation() {
      if (rec) stopRec(true);
      chatWith = null;
      chatEl.conv.hidden = true;
      setChatFull();
      loadChatList();
    }

    async function loadMessages() {
      if (!chatWith) return;
      const uid = chatWith;
      try {
        const d = await api.get('chat/' + uid + '?since=' + chatLast);
        if (uid !== chatWith) return;
        if (!chatEl.head.dataset.uid || chatEl.head.dataset.uid !== uid) {
          chatEl.head.textContent = '';
          chatEl.head.dataset.uid = uid;
          const who = document.createElement('button');
          who.type = 'button';
          who.className = 'chat-name chat-head-name';
          who.textContent = d.friend.name;
          who.addEventListener('click', () => openProfile(uid, d.friend.name));
          const back = document.createElement('button');
          back.type = 'button';
          back.className = 'chat-back';
          back.textContent = t('chatBack');
          back.addEventListener('click', closeConversation);
          chatEl.head.append(back, smallAvatar(d.friend, 36), who);
        }
        if (!chatLast && !d.messages.length) {
          chatEl.msgs.textContent = '';
          const hi = document.createElement('p');
          hi.className = 'chat-hi';
          hi.textContent = t('chatSay', { a: d.friend.name });
          chatEl.msgs.appendChild(hi);
        } else if (d.messages.length) {
          const hi = $('.chat-hi', chatEl.msgs);
          if (hi) hi.remove();
        }
        addMessages(d.messages);
      } catch (e) {
        chatWith = null;
        setChatFull();
        loadChatList();
      }
    }
    function openChat(uid) {
      showReqView(false);
      if (rec && rec.to !== uid) stopRec(true);
      $$('#toasts .toast').forEach((x) => { if (x.dataset.uid === uid) x.remove(); });
      chatWith = uid;
      setChatFull();
      chatLast = 0;
      chatEl.msgs.textContent = '';
      chatEl.head.textContent = '';
      delete chatEl.head.dataset.uid;
      chatEl.empty.hidden = true;
      chatEl.conv.hidden = false;
      $$('.chat-friend', chatEl.friends).forEach((b) => b.classList.remove('on'));
      loadMessages().then(() => { loadChatList(); refreshChatBadge(); chatEl.text.focus(); });
    }
    chatEl.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (rec) { stopRec(false); return; }
      const text = chatEl.text.value.trim();
      if (!text || !chatWith) return;
      try {
        const j = await api.post('chat/' + chatWith, { text });
        chatEl.text.value = '';
        sendSound();
        const hi = $('.chat-hi', chatEl.msgs);
        if (hi) hi.remove();
        addMessages([j.message]);
      } catch (err) { status(err.message); }
    });
    chatEl.text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); chatEl.form.requestSubmit(); } });

    /* --- petite notification « Nouveau message ! » avec le pseudo de l'ami --- */
    const seenUnread = {};
    let firstBadge = true;
    const dingSound = (() => {
      let ctx = null;
      return () => {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          ctx = ctx || new AC();
          if (ctx.state === 'suspended') ctx.resume();
          [[880, 0], [1318, 0.09]].forEach(([f, d]) => {
            const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + d;
            o.type = 'sine'; o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35);
            o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.4);
          });
        } catch (e) { /* pas de son */ }
      };
    })();
    function toast(c) {
      const box = $('#toasts');
      if (!box) return;
      $$('.toast', box).forEach((x) => { if (x.dataset.uid === c.uid) x.remove(); });
      const el = document.createElement('div');
      el.className = 'toast';
      el.dataset.uid = c.uid;
      el.setAttribute('role', 'status');
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'toast-open';
      const txt = document.createElement('span');
      txt.className = 'toast-txt';
      const title = document.createElement('b');
      title.textContent = '💬 ' + t('newMsg');
      const who = document.createElement('span');
      who.className = 'toast-who';
      who.textContent = t('newMsgFrom', { a: c.name });
      who.append(verifiedBadge(c.uid));
      const prev = document.createElement('span');
      prev.className = 'toast-prev';
      prev.textContent = c.last ? (c.last.voice ? t('voiceMsg') : c.last.text) : '';
      txt.append(title, who, prev);
      open.append(smallAvatar(c, 38), txt);
      open.addEventListener('click', () => { el.remove(); showTab('chat'); openChat(c.uid); });
      const x = document.createElement('button');
      x.type = 'button'; x.className = 'toast-x'; x.textContent = '✕';
      x.setAttribute('aria-label', t('close'));
      x.addEventListener('click', () => el.remove());
      el.append(open, x);
      box.prepend(el);
      while (box.children.length > 3) box.lastChild.remove();
      setTimeout(() => el.classList.add('out'), 6500);
      setTimeout(() => el.remove(), 7000);
    }
    function notifyNew(d) {
      let shown = 0;
      d.friends.forEach((c) => {
        const before = seenUnread[c.uid] || 0;
        seenUnread[c.uid] = c.unread;
        const watching = c.uid === chatWith && !$('#panel-chat').hidden && !document.hidden;
        if (c.unread > before && !watching && shown < 3) { toast(c); shown++; }
      });
      if (shown && !firstBadge) dingSound();
      firstBadge = false;
    }

    // pastille sur l'onglet Chat : demandes reçues + messages non lus
    async function refreshChatBadge() {
      const tab = $('#tab-chat');
      let badge = $('.tab-badge', tab);
      if (!shared) { if (badge) badge.remove(); return; }
      try {
        const d = await api.get('chat');
        notifyNew(d);
        const n = d.requests.length + d.friends.reduce((k, c) => k + (c.uid === chatWith && !$('#panel-chat').hidden ? 0 : c.unread), 0);
        if (!n) { if (badge) badge.remove(); return; }
        if (!badge) { badge = document.createElement('span'); badge.className = 'tab-badge'; tab.appendChild(badge); }
        badge.textContent = n > 99 ? '99+' : String(n);
      } catch (e) { /* rien */ }
    }
    document.addEventListener('tabshown', (e) => {
      if (e.detail === 'chat') { loadChatList(); if (chatWith) loadMessages(); }
      else if (rec) stopRec(true);
      setChatFull();
    });
    setInterval(() => {
      if (document.hidden) return;
      if (!$('#panel-chat').hidden) { if (chatWith) loadMessages(); }
    }, 2500);
    setInterval(() => {
      if (document.hidden) return;
      if (!$('#panel-chat').hidden && chatEl.side.contains(document.activeElement) === false) loadChatList();
      refreshChatBadge();
    }, 8000);

    /* --- modération (menu ? > Modération) : réservée à celui qui a la clé --- */
    let modKey = '';
    try { modKey = sessionStorage.getItem('thfc-modkey') || ''; } catch (e) { /* rien */ }
    async function loadMod() {
      const list = $('#modList'), mh = $('#modHint');
      list.textContent = '';
      if (!shared) { mh.textContent = location.protocol === 'file:' ? t('modOpenLocalhost') : t('modNoServer'); return; }
      if (!modKey) { mh.textContent = ''; return; }
      try {
        const j = await server.call('GET', '/api/mod?key=' + encodeURIComponent(modKey));
        $('#modLogin').hidden = true;
        creatorUid = j.creator || null;
        paintCreatorBtn();
        mh.textContent = j.posts.length ? t('modCount', { n: j.posts.length }) : t('modNone');
        j.posts.forEach((p) => {
          const c = quoteCard(p);
          c.classList.add('profile-repost', 'mod-item');
          const info = document.createElement('div');
          info.className = 'mod-info';
          const bits = [];
          if (p.imagePending) bits.push(t('modImgCheck'));
          if (p.reportCount) bits.push(t('modReports', { n: p.reportCount }) + ' · ' + p.reasons.map((r) => t(r)).join(', '));
          if (p.hidden) bits.push(t('modHidden'));
          info.textContent = bits.join(' · ');
          const acts = document.createElement('div');
          acts.className = 'profile-actions';
          const keep = document.createElement('button');
          keep.type = 'button';
          keep.className = 'btn';
          keep.textContent = t('modKeep');
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'btn btn-accent';
          del.textContent = t('modDelete');
          const decide = (action) => server.call('POST', '/api/mod/' + p.id, { key: modKey, action }).then(() => { loadMod(); refresh(); }).catch((e) => { mh.textContent = e.message; });
          keep.addEventListener('click', () => decide('keep'));
          del.addEventListener('click', () => decide('delete'));
          acts.append(keep);
          if (p.image) {
            const ri = document.createElement('button');
            ri.type = 'button';
            ri.className = 'btn';
            ri.textContent = t('modRemoveImg');
            ri.addEventListener('click', () => decide('removeImage'));
            acts.append(ri);
          }
          acts.append(del);
          c.prepend(info);
          c.appendChild(acts);
          list.appendChild(c);
        });
      } catch (e) {
        modKey = '';
        try { sessionStorage.removeItem('thfc-modkey'); } catch (er) { /* rien */ }
        $('#modLogin').hidden = false;
        mh.textContent = e.message;
      }
    }
    // « Je suis la créatrice » : met le badge vérifié sur le profil de ce navigateur
    const creatorBtn = $('#modCreator');
    function paintCreatorBtn() {
      creatorBtn.hidden = !modKey || !shared;
      const me = !!myUid && isCreator(myUid);
      creatorBtn.textContent = me ? t('creatorUnclaim') : t('creatorClaim');
      creatorBtn.classList.toggle('btn-accent', !me);
    }
    creatorBtn.addEventListener('click', async () => {
      const me = !!myUid && isCreator(myUid);
      try {
        const j = await server.call('POST', '/api/mod/creator', { key: modKey, clientId, action: me ? 'unclaim' : 'claim' });
        creatorUid = j.creator || null;
        if (!me && j.creator) myUid = j.creator;   // c'est l'identifiant de ce navigateur
        paintCreatorBtn();
        updateMe();
        render();
        $('#modHint').textContent = me ? t('creatorOff') : t('creatorOn');
      } catch (e) { $('#modHint').textContent = e.message; }
    });
    $('#modLogin').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!shared) await reconnect();
      modKey = $('#modKey').value.trim();
      try { sessionStorage.setItem('thfc-modkey', modKey); } catch (er) { /* rien */ }
      loadMod();
    });
    ACTIONS.moderation = async () => {
      $('#modLogin').hidden = !!modKey && shared;
      openDialog($('#modDlg'));
      // le serveur a peut-être été relancé depuis l'ouverture de la page : on se reconnecte tout seul
      if (!shared) await reconnect();
      $('#modLogin').hidden = !!modKey && shared;
      loadMod();
      loadBans();
    };
    async function reconnect() {
      if (shared || !/^https?:$/.test(location.protocol)) return false;
      try { await server.list(); } catch (e) { return false; }
      backend = server; shared = true;
      modeEl.textContent = t('feedShared');
      modeEl.classList.add('shared');
      await refresh();
      return true;
    }

    /* --- démarrage : serveur partagé si disponible, sinon mode local --- */
    (async () => {
      updateCount();
      updateAvatar();
      if (/^https?:$/.test(location.protocol)) {
        try { await server.list(); backend = server; shared = true; } catch (e) { /* pas de serveur : mode local */ }
      }
      modeEl.textContent = shared
        ? t('feedShared')
        : t('feedLocal');
      modeEl.classList.toggle('shared', shared);
      if (shared) server.call('POST', '/api/visit', {}).catch(() => {});
      loadAuth();
      loadStories();
      setTimeout(loadActivity, 800);
      refreshChatBadge();
      if (!$('#panel-chat').hidden) loadChatList();
      await refresh();
      // mise à jour automatique toutes les 5 s quand le fil est affiché
      setInterval(() => {
        const typing = listEl.contains(document.activeElement) && document.activeElement.tagName === 'TEXTAREA';
        const menuOpen = !$('.repost-menu').hidden || !$('#avatarMenu').hidden;
        if (!$('#panel-actu').hidden && !document.hidden && !typing && !menuOpen) refresh();
      }, shared ? 5000 : 30000);
    })();
  })();

  /* ---------------- Démarrage ---------------- */
  showTab(location.hash.slice(1) || 'accueil');
})();
