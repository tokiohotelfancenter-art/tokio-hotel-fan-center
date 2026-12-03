/* ==========================================================
   JEU — « TH Rock Stage »
   Jeu de rythme original en pixel art : on choisit un membre du groupe
   (chant, guitare, basse ou batterie) et on joue sa partie avec les flèches.
   Les musiques sont composées par le jeu lui-même (sons 8-bit), donc :
   pas de droits d'auteur, ça marche hors ligne et c'est parfaitement synchro.
   ========================================================== */
(function () {
  'use strict';
  const panel = document.getElementById('panel-jeu');
  if (!panel || !window.I18N) return;
  const t = (k, v) => I18N.t(k, v);
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* rien */ } }
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;

  /* ---------------- les membres ---------------- */
  const MEMBERS = [
    { id: 'tom', name: 'Tom', role: 'gameRoleGuitar', part: 'guitar' },
    { id: 'bill', name: 'Bill', role: 'gameRoleVoice', part: 'lead' },
    { id: 'georg', name: 'Georg', role: 'gameRoleBass', part: 'bass' },
    { id: 'gustav', name: 'Gustav', role: 'gameRoleDrums', part: 'drums' }
  ];
  const newState = () => ({ last: -99, count: 0, lane: 0, midi: 60, end: -99, miss: -99, drums: {} });

  /* ---------------- pixel art des membres (grille 40 x 64, dessinée en direct) ---------------- */
  function linePts(x0, y0, x1, y1) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy, n = 0;
    const pts = [];
    for (;;) {
      pts.push([x0, y0]);
      if ((x0 === x1 && y0 === y1) || ++n > 200) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
    return pts;
  }

  const SPR_W = 52, SPR_H = 68, OX = 6, OY = 2;
  // style « chibi » : grosse tête, grands yeux noirs, contour noir (ajouté ensuite par renderMember)
  // st : état de jeu du membre (dernière note, hauteur, frappes de batterie…) · now : temps de la chanson
  function drawMember(g, id, st, now, bob) {
    const R = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x) + OX, Math.round(y) + OY, w, h); };
    const age = now - st.last;
    const recent = age >= 0 && age < 0.22;
    const missing = now - st.miss >= 0 && now - st.miss < 0.35;
    const lane = st.lane;
    const crouch = recent && lane === 1 ? 1 : 0;
    const jump = recent && lane === 2 ? -1 : 0;
    const lean = missing ? -1 : recent && lane === 0 ? -1 : recent && lane === 3 ? 1 : 0;
    const drummer = id === 'gustav';
    const uy = bob + crouch + jump + (missing ? 1 : 0) + (drummer ? 3 : 0);
    const ux = lean;
    const pitch = clamp((st.midi - 38) / 30, 0, 1);
    const singing = id === 'bill' && now < st.end + 0.05 && age >= 0;
    const F = '#f7dcc3', F2 = '#e8c3a3';           // peau claire comme sur les dessins pixel
    const SHIRT = '#2a2a2a', SHIRT2 = '#1c1c1c', SHIRT3 = '#3a3a3a';
    const T = (c, x, y, w = 1, h = 1) => R(c, x + ux, y + uy, w, h);
    const limb = (x0, y0, x1, y1, w, col) => linePts(x0, y0, x1, y1).forEach(([x, y]) => R(col, x - (w >> 1), y - (w >> 1), w, w));
    const arm = (side, sx, sy, hx, hy, sleeve) => {
      const ex = (sx + hx) / 2 + side * 2, ey = (sy + hy) / 2 + 1;
      limb(sx, sy, ex, ey, 3, sleeve);
      limb(ex, ey, hx, hy, 3, id === 'bill' ? sleeve : F);
      R(F, hx - 1, hy - 1, 3, 3); R(F2, hx - 1, hy + 1, 3, 1);
      if (id === 'bill') R('#111', hx + side, hy, 1, 1); // vernis noir
    };

    /* --- cheveux derrière la tête --- */
    if (id === 'bill') {
      T('#111', 8, 4, 24, 19); T('#111', 10, 23, 4, 3); T('#111', 26, 23, 4, 3);
    }
    if (id === 'tom') {
      // couette de dreadlocks : attachée derrière la tête, elle pend dans le dos et bouge avec le rythme
      const sway = lean + (bob ? 1 : 0);
      [[10, 0, 0], [8, 3, 0], [6, 1, 1], [4, 2, 1], [2, 0, 2]].forEach(([x, k, out]) => {
        const len = 21 + k * 3;
        for (let y = 0; y < len; y++) {
          const dx = (y > 6 ? Math.round(sway * (y / len) * 2) : 0) - Math.round(out * y / 14);
          const knot = (y + k) % 4 === 0;
          const tip = y === len - 1;
          T(knot ? '#8a6534' : '#c39552', x + dx, 11 + y, 1, 1);          // reflet
          if (!tip) T(knot ? '#5e4321' : '#9a723a', x + dx + 1, 11 + y, 1, 1); // ombre
        }
      });
      T('#c39552', 5, 6, 8, 5); T('#e0b56c', 6, 6, 2, 1); T('#e0b56c', 9, 7, 2, 1);
      T('#8a6534', 7, 7, 1, 4); T('#8a6534', 10, 6, 1, 5); T('#5e4321', 12, 7, 1, 4); // dreads rassemblées
      T('#c41e2a', 4, 10, 8, 2); T('#8a1018', 4, 11, 8, 1);                      // élastique
    }
    if (id === 'georg') {
      T('#3e2612', 9, 6, 22, 24); T('#6b4423', 10, 6, 20, 23);
      // pointes irrégulières dans le dos
      [10, 12, 14, 25, 27, 29].forEach((x, k) => T(k % 2 ? '#553519' : '#6b4423', x, 29, 2, 1 + (k % 3)));
    }

    /* --- jambes et chaussures --- */
    if (!drummer) {
      const top = 38 + crouch + jump;
      const pants = { bill: ['#1e1e1e', '#141414', '#2e2e2e'], tom: ['#566273', '#3f4957', '#6f7d90'], georg: ['#6f7f96', '#56657a', '#8a9ab0'] }[id];
      const w = id === 'tom' ? 7 : 5, xs = id === 'tom' ? [12, 21] : [14, 21];
      xs.forEach((x, k) => {
        const h = 59 - top;
        R(pants[0], x, top, w, h); R(k ? pants[1] : pants[2], k ? x + w - 1 : x, top, 1, h);
        if (id === 'tom') {
          // plis du jean large, qui s'entasse en bas
          [[44, 2, 3], [49, 1, 4], [53, 2, 3], [56, 0, 5]].forEach(([y, a, l]) => R(pants[1], x + a, y, l, 1));
          R(pants[2], x + 2, 46, 2, 1); R(pants[2], x + 1, 51, 3, 1);
          R(pants[0], x - 1, 55, w + 2, 4); R(pants[1], x - 1, 58, w + 2, 1);
        }
        if (id === 'georg') { R('#8fa0b8', x + 1, top + 3, 1, 6); R('#56657a', x + 2, 50, 2, 1); }
        // chaussures
        if (id === 'bill') { R('#151515', x - 1, 58 + jump, w + 2, 4); R('#000', x - 1, 62 + jump, w + 2, 1); R('#444', x, 59 + jump, 2, 1); }
        else if (id === 'tom') { R('#f4f4f4', x - 2, 59 + jump, w + 4, 3); R('#cfcfcf', x - 2, 61 + jump, w + 4, 1); R('#222', x + 1, 60 + jump, 3, 1); R('#c41e2a', x + w, 59 + jump, 1, 1); }
        else { R('#1a1a1a', x - 1, 59 + jump, w + 2, 3); R('#f2f2f2', x - 1, 61 + jump, w + 2, 1); R('#f2f2f2', x + 1, 59 + jump, 2, 1); }
      });
    }

    /* --- buste (t-shirt / veste) --- */
    T(SHIRT, 13, 23, 14, 15); T(SHIRT2, 13, 23, 1, 15); T(SHIRT2, 26, 23, 1, 15); T(SHIRT3, 14, 24, 1, 8);
    if (id === 'tom') {
      T(SHIRT, 11, 24, 18, 18); T(SHIRT2, 11, 24, 1, 18); T(SHIRT2, 28, 24, 1, 18);
      T('#3a3a3a', 17, 23, 6, 1); T('#3a3a3a', 12, 25, 2, 1); T('#3a3a3a', 26, 25, 2, 1);   // col + épaules
      T(SHIRT2, 15, 34, 1, 7); T(SHIRT2, 24, 35, 1, 6); T(SHIRT2, 19, 38, 2, 1);          // plis
      T('#333', 11, 41, 18, 1);                                                            // ourlet
    }
    if (id === 'bill') {
      T('#151515', 13, 23, 14, 16);
      T(F, 18, 23, 4, 2); T(F, 19, 25, 2, 2);                       // col en V
      [[17, 24], [18, 26], [19, 27], [20, 27], [21, 26], [22, 24]].forEach(([x, y]) => T('#e6e6e6', x, y)); // collier
      [[14, 24], [25, 24], [14, 27], [25, 27]].forEach(([x, y]) => T('#bdbdbd', x, y)); // clous
      T('#3a3a3a', 13, 36, 14, 2); T('#d8d8d8', 18, 36, 4, 2); T('#151515', 19, 36, 2, 1); // ceinture
    } else if (id === 'tom') {
      // grosse étoile blanche
      [[19, 27, 2, 1], [18, 28, 4, 1], [16, 29, 8, 1], [17, 30, 6, 1], [17, 31, 2, 1], [21, 31, 2, 1], [16, 32, 2, 1], [22, 32, 2, 1]].forEach((r) => T('#e8e8e8', ...r));
    } else if (id === 'georg') {
      T('#4a3020', 13, 37, 14, 1); T('#c9c9c9', 19, 37, 2, 1);   // ceinture
      T('#3a3a3a', 17, 23, 6, 1);
      T('#9a9a9a', 16, 27, 8, 1); T('#9a9a9a', 17, 28, 2, 3); T('#9a9a9a', 21, 28, 2, 3); T('#9a9a9a', 16, 31, 8, 1); T('#cfcfcf', 19, 29, 2, 1);
    } else {
      T('#e0e0e0', 18, 27, 4, 4); T(SHIRT, 19, 28, 2, 2); T('#e0e0e0', 17, 31, 1, 1); T('#e0e0e0', 22, 31, 1, 1); T('#e0e0e0', 17, 26, 1, 1); T('#e0e0e0', 22, 26, 1, 1);
    }
    T(F, 18, 21, 4, 2); // cou

    /* --- grosse tête --- */
    T(F, 13, 7, 14, 14); T(F, 12, 9, 16, 10); T(F, 14, 21, 12, 1);
    T(F2, 26, 10, 1, 9); T(F2, 15, 21, 10, 1);
    // yeux noirs 2x2 (Bill : maquillé)
    const blink = !singing && !missing && Math.floor(now * 1.3 + (id.length)) % 7 === 0 && ((now * 1.3) % 1) < 0.12;
    const ey = 13;
    if (blink) { T('#111', 15, ey + 2, 3, 1); T('#111', 22, ey + 2, 3, 1); }
    else {
      T('#111', 15, ey, 3, 3); T('#111', 22, ey, 3, 3); T('#ffffff', 15, ey, 1, 1); T('#ffffff', 22, ey, 1, 1);
      if (id === 'bill') { T('#000', 14, ey - 1, 5, 1); T('#000', 21, ey - 1, 5, 1); T('#000', 13, ey, 1, 1); T('#000', 26, ey, 1, 1); }
    }
    if (id === 'tom' || id === 'georg') { T('#f2b3a3', 13, 17, 2, 1); T('#f2b3a3', 25, 17, 2, 1); }
    else { T(F2, 13, 17, 2, 1); T(F2, 25, 17, 2, 1); } // joues
    // bouche
    const open = singing ? (age < 0.1 ? 2 : 1) : (recent && lane === 2 && id !== 'bill') ? 1 : 0;
    if (missing) { T('#6b3a2a', 18, 19, 4, 1); T('#6b3a2a', 17, 20, 1, 1); T('#6b3a2a', 22, 20, 1, 1); T('#8fd3ff', 27, 10, 1, 2); }
    else if (open === 2) { T('#4a1414', 18, 18, 4, 3); T('#d86a6a', 19, 20, 2, 1); }
    else if (open === 1) { T('#4a1414', 19, 18, 2, 2); }
    else if (id === 'tom' || id === 'georg') { T('#6b3a2a', 18, 18, 1, 1); T('#6b3a2a', 19, 19, 2, 1); T('#6b3a2a', 21, 18, 1, 1); }
    else T('#6b3a2a', 19, 19, 2, 1);
    if (id === 'tom') T('#cfcfcf', 21, 20, 1, 1); // piercing

    /* --- cheveux devant / bonnet / lunettes --- */
    if (id === 'bill') {
      const H = '#111', HI = '#3a3a3a';
      const hb = bob ? 1 : 0;
      T(H, 11, 3, 18, 8); T(H, 12, 11, 4, 1); T(H, 23, 11, 5, 1); T(H, 26, 12, 2, 2);
      T(H, 9, 8, 4, 16); T(H, 27, 8, 4, 16);
      // mèches en pics tout autour
      [[6, 6], [5, 12], [6, 18], [8, 1], [12, -2], [17, -3], [22, -3], [27, -1], [31, 2], [33, 8], [34, 14], [33, 20]].forEach(([tx, ty], k) => {
        const pts = linePts(20, 9, tx, ty - (ty < 4 ? hb : 0));
        pts.forEach(([x, y], i) => { const w = i / pts.length < 0.6 ? 3 : 2; T(k % 3 ? H : '#1c1c1c', x - 1, y - 1, w, w); });
      });
      T(HI, 15, 3, 1, 4); T(HI, 22, 2, 1, 3); T(HI, 10, 10, 1, 4); T(HI, 29, 12, 1, 4); T(HI, 18, 0 - hb, 2, 1);
    }
    if (id === 'tom') {
      // bonnet noir
      T('#1b1b1b', 15, 1, 10, 1); T('#1b1b1b', 13, 2, 14, 1); T('#1b1b1b', 12, 3, 16, 2); T('#1b1b1b', 11, 5, 18, 4);
      T('#3a3a3a', 15, 2, 4, 1); T('#3a3a3a', 13, 3, 2, 1); T('#333', 12, 4, 1, 3);           // reflet
      T('#121212', 26, 4, 2, 4);                                                               // ombre
      T('#262626', 11, 9, 18, 3);                                                              // revers côtelé
      for (let x = 12; x < 29; x += 2) T('#3c3c3c', x, 9, 1, 3);
      T('#e6e6e6', 23, 10, 3, 1); T('#c41e2a', 24, 10, 1, 1);                                // petite étiquette
      // quelques dreads qui dépassent du bonnet, tirées vers la couette
      T('#b58a4a', 12, 12, 1, 3); T('#7a5a2e', 12, 13, 1, 1); T('#b58a4a', 27, 12, 1, 2);
    }
    if (id === 'georg') {
      const H = '#6b4423', D = '#4a2e16', HI = '#8f6038', SH = '#b07d4c';
      T(H, 14, 2, 12, 1); T(H, 12, 3, 16, 4); T(H, 11, 7, 5, 3); T(H, 24, 7, 5, 3);
      T(D, 19, 2, 2, 5);                                         // raie au milieu
      T(H, 16, 7, 3, 1); T(H, 21, 7, 3, 1); T(H, 14, 10, 2, 1); T(H, 24, 10, 2, 1);   // mèches qui encadrent
      T(H, 10, 9, 4, 22); T(H, 26, 9, 4, 22); T(H, 13, 11, 1, 5); T(H, 26, 11, 1, 5);
      // reflet brillant en arc sur le dessus
      T(SH, 14, 4, 4, 1); T(SH, 22, 4, 4, 1); T(HI, 13, 5, 2, 1); T(HI, 25, 5, 2, 1); T(HI, 16, 3, 2, 1); T(HI, 22, 3, 2, 1);
      // mèches sur les côtés
      T(HI, 11, 10, 1, 19); T(HI, 28, 10, 1, 19); T(D, 12, 14, 1, 15); T(D, 27, 14, 1, 15); T(D, 13, 16, 1, 12); T(D, 26, 16, 1, 12);
      // pointes irrégulières
      [[10, 31, 2], [12, 30, 1], [26, 30, 2], [28, 31, 1]].forEach(([x, y, l]) => T(H, x, y, 2, l));
    }
    if (id === 'gustav') {
      const H = '#e2c26a', D = '#b8963f', HI = '#f5e09a';
      T(H, 12, 4, 16, 5); T(H, 12, 9, 2, 2); T(H, 26, 9, 2, 2);
      [13, 16, 19, 22, 25].forEach((x, k) => T(k % 2 ? D : H, x, 1 + (k % 2) - (bob && k === 2 ? 1 : 0), 2, 3));
      T(HI, 15, 4, 8, 1); T(D, 13, 8, 14, 1);
      // lunettes noires
      T('#111', 13, 12, 6, 1); T('#111', 21, 12, 6, 1); T('#111', 13, 16, 6, 1); T('#111', 21, 16, 6, 1);
      T('#111', 13, 12, 1, 5); T('#111', 18, 12, 1, 5); T('#111', 21, 12, 1, 5); T('#111', 26, 12, 1, 5);
      T('#111', 19, 13, 2, 1); T('#111', 12, 13, 1, 1); T('#111', 27, 13, 1, 1);
    }

    /* --- instruments et bras --- */
    const shL = [13 + ux, 25 + uy], shR = [26 + ux, 25 + uy];
    if (id === 'tom' || id === 'georg') {
      const bass = id === 'georg';
      const B = (c, x, y, w, h) => R(c, x + ux, y + uy, w, h);
      const ROWS = [[33, 15, 7], [34, 14, 9], [35, 14, 9], [36, 15, 8], [37, 14, 10], [38, 13, 12], [39, 13, 12], [40, 13, 12], [41, 13, 12], [42, 14, 10], [43, 15, 8], [44, 16, 6]];
      if (bass) {
        ROWS.forEach(([y, x, w]) => { B('#151515', x, y, w, 1); B('#3a3a3a', x + w - 1, y, 1, 1); });
        B('#e8e8e8', 15, 37, 3, 4);
        B('#2a2a2a', 17, 36, 4, 1); B('#2a2a2a', 17, 39, 4, 1); B('#bdbdbd', 17, 41, 4, 1);
        B('#d4af37', 22, 41, 1, 1); B('#d4af37', 23, 39, 1, 1);
      } else {
        // guitare électrique « cherry sunburst » : bord foncé, centre orangé, micros chromés
        B('#1a1a1a', 14, 24, 1, 1); linePts(14 + ux, 24 + uy, 24 + ux, 34 + uy).forEach(([x, y]) => R('#1a1a1a', x, y, 1, 1)); // sangle
        ROWS.forEach(([y, x, w]) => {
          B('#f2f2f2', x, y, w, 1);                        // filet blanc
          if (w > 2) B('#5a0a0a', x + 1, y, w - 2, 1);
          if (w > 5) B('#b8321a', x + 2, y, w - 4, 1);
          if (w > 8 && y > 36 && y < 43) B('#e0762a', x + 4, y, w - 8, 1);
        });
        B('#d8d8d8', 16, 36, 5, 2); B('#9a9a9a', 17, 36, 3, 1);   // micro manche
        B('#d8d8d8', 16, 39, 5, 2); B('#9a9a9a', 17, 39, 3, 1);   // micro chevalet
        B('#1c1c1c', 16, 42, 5, 1);                                // chevalet
        B('#d4af37', 22, 40, 1, 1); B('#d4af37', 23, 42, 1, 1); B('#d4af37', 21, 43, 1, 1); // boutons
        B('#f2f2f2', 14, 35, 1, 1);                                // sélecteur
        // câble jusqu'à l'ampli
        linePts(23 + ux, 44 + uy, 26 + ux, 50 + uy).concat(linePts(26 + ux, 50 + uy, 22, 62)).forEach(([x, y]) => R('#111', x, y, 1, 1));
      }
      let ne = bass ? [41, 27] : [37, 29];
      if (recent && lane === 2) ne = bass ? [38, 20] : [35, 22];
      if (recent && lane === 1) ne = bass ? [41, 31] : [38, 33];
      if (missing) ne = [36, 39];
      const n0 = [23 + ux, 37 + uy], n1 = [ne[0] + ux, ne[1] + uy];
      linePts(n0[0], n0[1], n1[0], n1[1]).forEach(([x, y], i) => { R('#3b2414', x, y, 1, 2); if (i % 3 === 1) R('#e8d8b0', x, y, 1, 1); });
      R('#1a1a1a', n1[0] - 1, n1[1] - 2, 3, 3); R('#cfcfcf', n1[0] - 2, n1[1] - 1, 1, 1); R('#cfcfcf', n1[0] + 2, n1[1] - 1, 1, 1);
      // main qui gratte : monte / descend à chaque note
      let sh = [18 + ux, 38 + uy];
      if (age >= 0 && age < 0.12) sh = [18 + ux, 38 + uy + (st.count % 2 ? 3 : -3)];
      if (recent && lane === 0 && age > 0.08) sh = [9 + ux, 33 + uy];
      if (missing) sh = [17 + ux, 42 + uy];
      // main sur le manche : glisse selon la note jouée
      const p = 0.35 + pitch * 0.55;
      const fh = [Math.round(lerp(n0[0], n1[0], p)), Math.round(lerp(n0[1], n1[1], p)) + 1];
      arm(-1, shL[0], shL[1], sh[0], sh[1], SHIRT);
      arm(1, shR[0], shR[1], fh[0], fh[1], SHIRT);
      if (age >= 0 && age < 0.1) { R('#fff7c0', sh[0] - 3, sh[1], 1, 1); R('#fff7c0', sh[0] + 3, sh[1] - 1, 1, 1); }
    }

    if (id === 'bill') {
      // micro près de la bouche quand il chante, baissé sinon
      const quiet = age > 1.6 || age < 0;
      let mh = quiet ? [27 + ux, 35 + uy] : [23 + ux, 23 + uy];
      if (recent && lane === 3) mh = [35 + ux, 23 + uy];
      if (missing) mh = [26 + ux, 37 + uy];
      let fh = [11 + ux, 36 + uy];
      if (singing) fh = [6 + ux, Math.round(34 - pitch * 16) + uy];
      if (recent && lane === 0) fh = [3 + ux, 23 + uy];
      if (recent && lane === 2) fh = [8 + ux, 3 + uy];
      arm(-1, shL[0], shL[1], fh[0], fh[1], '#151515');
      arm(1, shR[0], shR[1], mh[0], mh[1], '#151515');
      R('#1a1a1a', mh[0] - 2, mh[1] - 1, 1, 3);
      R('#9a9a9a', mh[0] - 4, mh[1] - 3, 3, 2); R('#6a6a6a', mh[0] - 4, mh[1] - 2, 3, 1);
      if (singing && age < 0.25) { T('#ffffff', 30, 12 - Math.round(age * 20), 1, 1); T(st.count % 2 ? '#ffd400' : '#ff4fa3', 32, 10 - Math.round(age * 24), 1, 1); }
    }

    if (drummer) {
      const d = st.drums;
      const ago = (k) => (d[k] === undefined ? 99 : now - d[k]);
      const K = (c, x, y, w, h) => R(c, x, y, w, h);
      const kick = ago('kick') < 0.08 ? 1 : 0;
      const crashW = ago('crash') < 0.35 ? (Math.floor(ago('crash') * 20) % 2 ? 1 : -1) : 0;
      const hatD = Math.min(ago('hat'), ago('open')) < 0.08 ? 1 : 0;
      K('#777', 4, 41, 1, 21); K('#d4af37', 0, 38 + hatD, 10, 1); K('#b8962c', 1, 39 + hatD, 8, 1); K('#d4af37', 0, 41, 10, 1);
      K('#777', 34, 35, 1, 27); K('#e0b83a', 28, 33 + crashW, 13, 1); K('#c09a2a', 30, 34 + crashW, 9, 1);
      K('#8b1a1a', 29, 47, 9, 9); K('#eeeeee', 29, 46, 9, 1); K('#c0c0c0', 29, 49, 9, 1); K('#777', 30, 56, 1, 6); K('#777', 36, 56, 1, 6);
      const r = 9 + kick * 0.6;
      for (let y = -9; y <= 9; y++) {
        const w = Math.round(Math.sqrt(Math.max(0, r * r - y * y)));
        K('#8b1a1a', 20 - w, 53 + y, w * 2, 1);
        if (Math.abs(y) < 8) { const w2 = Math.round(Math.sqrt(Math.max(0, 64 - y * y))); K(kick ? '#ffffff' : '#ececec', 20 - w2, 53 + y, w2 * 2, 1); }
      }
      K('#c0c0c0', 11, 53, 1, 1); K('#c0c0c0', 28, 53, 1, 1);
      K('#111', 15, 50, 4, 1); K('#111', 16, 51, 2, 5); K('#111', 21, 50, 1, 6); K('#111', 24, 50, 1, 6); K('#111', 22, 52, 2, 1);
      K('#8b1a1a', 16, 42, 8, 3); K('#eeeeee', 16, 41, 8, 1);
      K('#b0b0b0', 4, 45, 9, 3); K('#eeeeee', 4, 44, 9, 1); K('#777', 5, 46, 1, 1); K('#777', 11, 46, 1, 1); K('#777', 8, 48, 1, 14);
      const hitPos = (ages, targets, rest) => {
        let best = null;
        ages.forEach((a, i) => { if (a < 0.18 && (!best || a < best.a)) best = { a, p: targets[i] }; });
        if (!best) return rest;
        const k = best.a < 0.06 ? 0 : clamp((best.a - 0.06) / 0.12, 0, 1);
        return [lerp(best.p[0], rest[0], k), lerp(best.p[1], rest[1], k)];
      };
      const restL = [12 + ux, 36 + uy - (bob ? 1 : 0)], restR = [28 + ux, 36 + uy - (bob ? 1 : 0)];
      let hl = hitPos([Math.min(ago('hat'), ago('open')), ago('snare')], [[6, 36], [9, 42]], restL);
      let hr = hitPos([ago('crash'), ago('tom')], [[31, 31], [32, 44]], restR);
      if (recent && lane === 2) { hl = [9 + ux, 14 + uy]; hr = [30 + ux, 14 + uy]; }
      if (missing) { hl = [12, 43]; hr = [27, 43]; }
      arm(-1, shL[0], shL[1], hl[0], hl[1], SHIRT);
      arm(1, shR[0], shR[1], hr[0], hr[1], SHIRT);
      const stick = (h, side) => {
        const down = h[1] > 37 + uy;
        linePts(h[0], h[1], h[0] + side * (down ? 4 : 2), h[1] + (down ? 3 : -6)).forEach(([x, y]) => R('#e8cf9a', x, y, 1, 1));
      };
      stick(hl, -1); stick(hr, 1);
    }
  }

  // le personnage avec un contour sombre (plus net sur la scène)
  const spr = document.createElement('canvas'), sil = document.createElement('canvas'), out = document.createElement('canvas');
  [spr, sil, out].forEach((c) => { c.width = SPR_W; c.height = SPR_H; });
  const sprG = spr.getContext('2d'), silG = sil.getContext('2d'), outG = out.getContext('2d');
  function renderMember(id, st, now, bob) {
    sprG.clearRect(0, 0, SPR_W, SPR_H);
    drawMember(sprG, id, st, now, bob);
    silG.globalCompositeOperation = 'source-over';
    silG.clearRect(0, 0, SPR_W, SPR_H);
    silG.drawImage(spr, 0, 0);
    silG.globalCompositeOperation = 'source-in';
    silG.fillStyle = '#07060a'; silG.fillRect(0, 0, SPR_W, SPR_H);
    outG.clearRect(0, 0, SPR_W, SPR_H);
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([x, y]) => outG.drawImage(sil, x, y));
    outG.drawImage(spr, 0, 0);
    return out;
  }

  /* ---------------- flèches en pixel art ---------------- */
  const ARROW = [
    '......#......',
    '.....###.....',
    '....#####....',
    '...#######...',
    '..#########..',
    '.###########.',
    '#############',
    '....#####....',
    '....#####....',
    '....#####....',
    '....#####....',
    '....#####....'
  ];
  // ← rose · ↓ bleu · ↑ vert · → jaune
  const LANE_COLORS = ['#ff4fa3', '#2f8bff', '#2ee07a', '#ffd400'];
  const LANE_ROT = [-Math.PI / 2, Math.PI, 0, Math.PI / 2];
  const LANE_KEYS = { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3, KeyD: 0, KeyF: 1, KeyJ: 2, KeyK: 3 };
  const arrowCache = new Map();
  function arrowImg(lane, style) { // style : note, receptor, flash
    const key = lane + style;
    if (arrowCache.has(key)) return arrowCache.get(key);
    const S = 2, W = 13, H = 12, pad = 2;
    const base = document.createElement('canvas');
    base.width = (W + pad * 2) * S; base.height = (W + pad * 2) * S;
    const g = base.getContext('2d');
    const col = style === 'receptor' ? '#3a3a46' : style === 'flash' ? '#ffffff' : LANE_COLORS[lane];
    const oy = Math.floor((W - H) / 2);
    const plot = (c, dx, dy) => {
      g.fillStyle = c;
      ARROW.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') g.fillRect((x + pad + dx) * S, (y + pad + oy + dy) * S, S, S); }));
    };
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach((d) => plot(style === 'receptor' ? LANE_COLORS[lane] : '#0b0b10', d[0], d[1]));
    plot(col, 0, 0);
    if (style === 'note') { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect((6 + pad) * S, (1 + pad + oy) * S, S, S * 4); }
    const o = document.createElement('canvas');
    o.width = base.width; o.height = base.height;
    const og = o.getContext('2d');
    og.translate(o.width / 2, o.height / 2);
    og.rotate(LANE_ROT[lane]);
    og.drawImage(base, -base.width / 2, -base.height / 2);
    arrowCache.set(key, o);
    return o;
  }

  /* ---------------- les chansons (originales, composées par le jeu) ---------------- */
  // vraies chansons (tes MP3) : seulement sur ton ordinateur, jamais en ligne (droits d'auteur)
  const ON_MY_COMPUTER = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
  // toutes les chansons du Lecteur qui ont un MP3 (js/config.js > pistes) deviennent jouables
  const niceTitle = (s) => String(s || '').toLowerCase().replace(/(^|[\s(\-'’])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\bDen\b/g, 'den').replace(/\bDer\b(?!\s*$)/g, (m, o, str) => (o === 0 ? m : 'der')).replace(/\bOf The\b/g, 'of the').replace(/\bAnd\b/g, 'and');
  const TITLES = { 'durch-den-monsun': 'Durch den Monsun', 'schrei': 'Schrei', 'spring-nicht': 'Spring nicht', 'ubers-ende-der-welt': 'Übers Ende der Welt',
    'der-letzte-tag': 'Der letzte Tag', 'ready-set-go': 'Ready, Set, Go!', 'monsoon': 'Monsoon', 'dont-jump': 'Don’t Jump', 'darkside-of-the-sun': 'Darkside of the Sun',
    '1000-meere': '1000 Meere', 'hurricanes-and-suns': 'Hurricanes and Suns',
    'rette-mich': 'Rette mich', 'an-deiner-seite': 'An deiner Seite (Ich bin da)', 'scream': 'Scream', 'automatic': 'Automatic',
    'world-behind-my-wall': 'World Behind My Wall', 'run-run-run': 'Run, Run, Run',
    'girl-got-a-gun': 'Girl Got a Gun', 'love-who-loves-you-back': 'Love Who Loves You Back', 'feel-it-all': 'Feel It All',
    'something-new': 'Something New', 'what-if': 'What If', 'boy-dont-cry': 'Boy Don’t Cry' };
  const REAL_SONGS = ((window.FAN_CENTER && window.FAN_CENTER.pistes) || [])
    .filter((p) => p && p.fichier && /\.(mp3|m4a|ogg|wav)$/i.test(p.fichier))
    .map((p) => {
      const slug = p.fichier.split('/').pop().replace(/\.[a-z0-9]+$/i, '');
      return { id: slug === 'durch-den-monsun' ? 'monsun' : slug === 'schrei' ? 'schrei' : 'mp3-' + slug, title: TITLES[slug] || niceTitle(p.titre), mp3: p.fichier, real: true };
    });
  const SONGS = [
    { id: 'rooftop', title: 'Rooftop Rain', bpm: 84, root: 55, verse: [0, 5, 3, 4], chorus: [5, 3, 0, 4], seed: 42, style: 'ballad', kick: 0 },
    { id: 'crystal', title: 'Crystal Rain', bpm: 92, root: 57, verse: [0, 3, 5, 4], chorus: [3, 4, 0, 5], seed: 128, style: 'ballad', kick: 0 },
    { id: 'storm', title: 'Stormy Night', bpm: 100, root: 52, verse: [0, 5, 6, 4], chorus: [5, 6, 0, 0], seed: 314, style: 'rock', kick: 1 },
    { id: 'heartbeat', title: 'Electric Heartbeat', bpm: 118, root: 53, verse: [0, 0, 5, 6], chorus: [3, 4, 5, 6], seed: 63, style: 'disco', kick: 0 },
    { id: 'pixel', title: 'Pixel Paradise', bpm: 122, root: 55, verse: [0, 6, 5, 6], chorus: [5, 6, 3, 4], seed: 256, style: 'disco', kick: 0 },
    { id: 'neon', title: 'Neon Midnight', bpm: 124, root: 57, verse: [0, 5, 2, 6], chorus: [5, 6, 0, 0], seed: 7, style: 'rock', kick: 0 },
    { id: 'static', title: 'Silver Static', bpm: 132, root: 59, verse: [0, 3, 6, 5], chorus: [5, 6, 0, 3], seed: 5, style: 'rock', kick: 2 },
    { id: 'velvet', title: 'Black Velvet Stars', bpm: 140, root: 52, verse: [0, 3, 5, 4], chorus: [5, 2, 6, 0], seed: 21, style: 'rock', kick: 1 },
    { id: 'lace', title: 'Black Lace Arena', bpm: 146, root: 50, verse: [0, 2, 3, 4], chorus: [5, 3, 0, 6], seed: 512, style: 'rock', kick: 2 },
    { id: 'train', title: 'Last Train 2007', bpm: 158, root: 50, verse: [0, 6, 5, 6], chorus: [3, 5, 6, 0], seed: 99, style: 'punk', kick: 2 },
    { id: 'rebel', title: 'Rebel Hearts', bpm: 166, root: 57, verse: [0, 5, 3, 6], chorus: [3, 0, 6, 5], seed: 1024, style: 'punk', kick: 0 },
    { id: 'glitter', title: 'Glitter Riot', bpm: 172, root: 52, verse: [0, 2, 6, 5], chorus: [0, 6, 5, 4], seed: 77, style: 'punk', kick: 1 }
  ];
  if (ON_MY_COMPUTER) SONGS.unshift(...REAL_SONGS);
  const SECTIONS = [['intro', 4], ['verse', 8], ['chorus', 8], ['bridge', 4], ['chorus', 8], ['outro', 2]];
  const SCALE = [0, 2, 3, 5, 7, 8, 10];
  const midiOf = (root, d) => root + SCALE[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
  const mod4 = (n) => ((n % 4) + 4) % 4;
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  const RHYTHMS = {
    verse: [
      [[0, .5], [.5, .5], [1, 1], [2, .5], [2.5, .5], [3, 1], [4.5, .5], [5, .5], [5.5, .5], [6, 1.5]],
      [[0, 1], [1, .5], [1.5, .5], [2, 1], [3, .5], [3.5, .5], [4, 1], [5, 1], [6, 2]],
      [[.5, .5], [1, .5], [1.5, 1], [2.5, .5], [3, 1], [4.5, .5], [5, .5], [5.5, .5], [6, .5], [6.5, 1.5]]
    ],
    chorus: [
      [[0, 1.5], [1.5, .5], [2, 1], [3, 1], [4, 1.5], [5.5, .5], [6, 2]],
      [[0, .5], [.5, 1], [1.5, .5], [2, 2], [4, .5], [4.5, 1], [5.5, .5], [6, 2]]
    ],
    bridge: [[[0, 2], [2, 2], [4, 2], [6, 2]]]
  };
  const KICKS = [[0, 2, 2.5], [0, 1.5, 2], [0, .5, 2, 2.75]];

  function compose(song) {
    const ev = [];
    const add = (part, beat, dur, extra) => ev.push(Object.assign({ part, beat, dur }, extra));
    const S = song.style;
    let bar = 0;
    SECTIONS.forEach(([sec, len]) => {
      const prog = sec === 'chorus' || sec === 'bridge' ? song.chorus : song.verse;
      const rnd = rng(song.seed * 31 + sec.length * 7 + (sec === 'chorus' ? 1000 : 0));
      const rhyList = S === 'ballad' && sec === 'verse' ? RHYTHMS.chorus : (RHYTHMS[sec] || null);
      let prev = sec === 'chorus' ? 9 : 7;
      for (let i = 0; i < len; i++, bar++) {
        const b0 = bar * 4;
        const c = prog[i % 4];
        const last = i === len - 1;
        const fill = last && len >= 4 && sec !== 'outro';
        const D = (beat, drum, lane, dur = .5) => add('drums', b0 + beat, dur, { drum, lane });

        /* batterie */
        if (sec === 'outro') {
          if (i === 0) { D(0, 'crash', 0, 1); D(0, 'kick', 1, 1); [1, 2, 3].forEach((b) => D(b, b % 2 ? 'snare' : 'kick', b % 2 ? 2 : 1)); }
          if (last) D(0, 'crash', 0, 2);
        } else if (sec === 'intro' && i < 2) {
          [0, 1, 2, 3].forEach((b) => D(b, 'hat', 3));
          if (S !== 'ballad') D(0, 'kick', 1, 1);
        } else {
          if (i === 0) D(0, 'crash', 0, 1);
          const chorus = sec === 'chorus';
          let kicks, snares, hats = [];
          if (S === 'ballad') {
            kicks = chorus ? [0, 1.5, 2.5] : [0, 2.5]; snares = chorus ? [1, 3] : [2];
            hats = chorus ? [0, .5, 1, 1.5, 2, 2.5, 3, 3.5] : [0, 1, 2, 3];
          } else if (S === 'disco') {
            kicks = [0, 1, 2, 3]; snares = [1, 3]; hats = [.5, 1.5, 2.5, 3.5];
          } else if (S === 'punk') {
            kicks = chorus ? [0, .5, 2, 2.5] : [0, 1, 2, 3]; snares = chorus ? [1, 3] : [.5, 1.5, 2.5, 3.5];
            hats = chorus ? [0, .5, 1, 1.5, 2, 2.5, 3, 3.5] : [];
          } else {
            kicks = chorus ? [0, 1, 2, 3] : KICKS[song.kick]; snares = [1, 3];
            hats = chorus ? [0, 1, 2, 3] : [0, .5, 1, 1.5, 2, 2.5, 3, 3.5];
          }
          kicks.forEach((k) => { if (!(fill && k >= 3)) D(k, 'kick', 1); });
          snares.forEach((s) => { if (!(fill && s >= 3)) D(s, 'snare', 2); });
          hats.forEach((h) => { if (!(fill && h >= 3)) D(h, (chorus && S !== 'ballad') || S === 'disco' ? 'open' : 'hat', 3, .25); });
          if (fill) [3, 3.25, 3.5, 3.75].forEach((f, k) => D(f, k < 2 ? 'snare' : 'tom', k < 2 ? 2 : 0, .25));
        }

        /* basse */
        const broot = song.root - 12;
        const B = (beat, d, dur, lane, oct = 0) => add('bass', b0 + beat, dur, { midi: midiOf(broot, d) + oct, lane });
        if (sec === 'intro' || sec === 'outro') {
          if (!(sec === 'intro' && i < 2)) B(0, c, sec === 'outro' ? 4 : 2, mod4(c));
          if (sec === 'intro' && i >= 2) B(2, c + 4, 2, mod4(c + 1));
        } else if (sec === 'bridge') {
          [0, 1, 2, 3].forEach((q) => B(q, c + [0, 2, 4, 2][q], 1, mod4(c + q)));
        } else if (S === 'ballad') {
          if (sec === 'chorus') [0, 1, 2, 3].forEach((q) => B(q, c + [0, 4, 7, 4][q], .9, mod4(c + q)));
          else { B(0, c, 2, mod4(c)); B(2, c + 4, 2, mod4(c + 1)); }
        } else {
          for (let e = 0; e < 8; e++) {
            const oct = (S === 'disco' || sec === 'chorus') && e % 2 === 1;
            const fifth = e === 7 && S !== 'disco';
            B(e / 2, fifth ? c + 4 : c, .45, oct ? mod4(c + 2) : fifth ? mod4(c + 1) : mod4(c), oct ? 12 : 0);
          }
        }

        /* guitare */
        const gmidi = midiOf(song.root - 12, c) + 12;
        const G = (beat, dur, lane, extra) => add('guitar', b0 + beat, dur, Object.assign({ midi: gmidi, lane }, extra));
        if (sec === 'intro') {
          if (i >= 2) [[0, .5], [.75, .5], [1.5, 1], [2.5, .5], [3, 1]].forEach(([s, d], k) => G(s, d, mod4(c + k)));
        } else if (S === 'ballad' && sec === 'verse') {
          [0, 2, 4, 7, 4, 2, 0, 2].forEach((d, e) => G(e / 2, .5, mod4(c + d), { midi: midiOf(song.root, c + d), clean: true }));
        } else if (sec === 'verse') {
          if (S === 'disco') [[.5, .2], [1.5, .2], [2.5, .2], [2.75, .2], [3.5, .2]].forEach(([s, d], k) => G(s, d, mod4(c + k), { mute: true }));
          else for (let e = 0; e < 8; e++) G(e / 2, .3, e % 2 ? mod4(c + 1) : mod4(c), { mute: S !== 'punk' });
        } else if (sec === 'chorus') {
          if (S === 'punk') for (let e = 0; e < 8; e++) G(e / 2, .4, mod4(c + (e >> 1)));
          else if (S === 'disco') [[0, .5], [.75, .5], [1.5, .5], [2.5, .5], [3.25, .5]].forEach(([s, d], k) => G(s, d, mod4(c + k)));
          else [[0, 1.5], [1.5, 1], [2.5, .5], [3, 1]].forEach(([s, d], k) => G(s, d, mod4(c + k)));
        } else {
          G(0, sec === 'outro' && last ? 4 : 2, mod4(c));
          if (!(sec === 'outro' && last)) G(2, 2, mod4(c + 2));
        }

        /* chant (mélodie), par phrases de 2 mesures */
        if (rhyList && i % 2 === 0) {
          const rhy = rhyList[Math.floor(rnd() * rhyList.length)];
          const lo = sec === 'chorus' ? 6 : 4, hi = sec === 'chorus' ? 13 : 11;
          rhy.forEach(([s, d], k) => {
            const ch = prog[(i + (s >= 4 ? 1 : 0)) % 4];
            const tones = [ch, ch + 2, ch + 4].map((x) => { let y = x; while (y < prev - 3) y += 7; while (y > prev + 3) y -= 7; return y; });
            let cand = (s % 1 === 0 || d >= 1) ? tones : tones.concat([prev - 1, prev + 1, prev]);
            if (k === rhy.length - 1) cand = [tones[0]];
            let d2 = cand[Math.floor(rnd() * cand.length)];
            d2 = clamp(d2, lo, hi);
            prev = d2;
            add('lead', b0 + s, d, { midi: midiOf(song.root, d2), lane: mod4(d2) });
          });
        }
      }
    });
    ev.sort((a, b) => a.beat - b.beat);
    return { events: ev, bars: bar };
  }

  // la partie à jouer pour un rôle, plus ou moins chargée selon la difficulté
  const DRUM_PRIO = { snare: 5, kick: 4, crash: 3, tom: 2, open: 1, hat: 0 };
  function chartFor(events, part, diff) {
    const gap = diff === 'easy' ? 1 : diff === 'normal' ? .5 : .25;
    const mine = events.filter((e) => e.part === part && !(part === 'drums' && diff !== 'hard' && (e.drum === 'hat' || e.drum === 'open')));
    const byBeat = new Map();
    mine.forEach((e) => {
      const cur = byBeat.get(e.beat);
      if (!cur || (part === 'drums' && DRUM_PRIO[e.drum] > DRUM_PRIO[cur.drum])) byBeat.set(e.beat, e);
    });
    const res = [];
    let lastBeat = -99;
    [...byBeat.values()].sort((a, b) => a.beat - b.beat).forEach((e) => {
      if (e.beat - lastBeat >= gap - 1e-6) { res.push(e); lastBeat = e.beat; }
    });
    return res;
  }

  /* ---------------- vraies chansons : le jeu « écoute » le MP3 et place les flèches ---------------- */
  const realCache = {};
  async function analyseSong(song) {
    if (realCache[song.id]) return realCache[song.id];
    const ctx = audioCtx();
    const r = await fetch(song.mp3);
    if (!r.ok) throw new Error(t('gameMp3Missing'));
    const data = await r.arrayBuffer();
    // décodage du MP3 (marche aussi avec les anciens Safari, qui n'acceptent que la version « callback »)
    const buf = await new Promise((res, rej) => {
      try {
        const p = ctx.decodeAudioData(data, res, () => rej(new Error(t('gameMp3Missing'))));
        if (p && p.then) p.then(res, () => rej(new Error(t('gameMp3Missing'))));
      } catch (e) { rej(e); }
    });
    // on mélange en mono et on réduit à ~11 kHz, puis on sépare graves / médiums / aigus avec de petits filtres
    const step = Math.max(1, Math.round(buf.sampleRate / 11025)), SR = buf.sampleRate / step;
    const chs = []; for (let c = 0; c < buf.numberOfChannels; c++) chs.push(buf.getChannelData(c));
    const total = Math.floor(chs[0].length / step), mono = new Float32Array(total);
    for (let i = 0; i < total; i++) { let v = 0; for (const ch of chs) v += ch[i * step]; mono[i] = v / chs.length; }
    const HOP = 256, hopT = HOP / SR, nF = Math.floor(total / HOP);
    const k = (fc) => 1 - Math.exp(-2 * Math.PI * fc / SR);
    const kLo = k(180), kMid = k(2000);
    let lo = 0, lm = 0;
    const acc = [new Float64Array(nF), new Float64Array(nF), new Float64Array(nF)];
    for (let i = 0; i < nF * HOP; i++) {
      const x = mono[i];
      lo += kLo * (x - lo); lm += kMid * (x - lm);
      const f = (i / HOP) | 0, mid = lm - lo, hi = x - lm;
      acc[0][f] += lo * lo; acc[1][f] += mid * mid; acc[2][f] += hi * hi;
    }
    const env = acc.map((a) => { const e = new Float32Array(nF); for (let i = 0; i < nF; i++) e[i] = Math.log(1e-7 + a[i] / HOP); return e; });
    const n = env[0].length, all = new Float32Array(n), onsets = [];
    env.forEach((e, b) => {
      const d = new Float32Array(n);
      for (let i = 1; i < n; i++) { d[i] = Math.max(0, e[i] - e[i - 1]); all[i] += d[i]; }
      const pre = new Float64Array(n + 1);
      for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + d[i];
      const W = Math.round(0.5 / hopT), L = Math.round(0.07 / hopT);
      for (let i = 1; i < n - 1; i++) {
        const a = Math.max(0, i - W), z = Math.min(n, i + W), mean = (pre[z] - pre[a]) / (z - a);
        if (d[i] < mean * 1.5 + 0.15) continue;
        let peak = true;
        for (let k = Math.max(0, i - L); k <= Math.min(n - 1, i + L); k++) if (d[k] > d[i]) { peak = false; break; }
        if (peak) onsets.push({ t: i * hopT, band: b, s: d[i] / (mean + 0.05) });
      }
    });
    onsets.sort((a, b) => a.t - b.t);
    // tempo : autocorrélation des coups entre 60 et 190 BPM
    let bestLag = 0, bestV = -1;
    for (let lag = Math.round(60 / 190 / hopT); lag <= Math.round(1 / hopT); lag++) {
      let v = 0;
      for (let i = lag; i < n; i += 2) v += all[i] * all[i - lag];
      if (v > bestV) { bestV = v; bestLag = lag; }
    }
    let bpm = 60 / (bestLag * hopT);
    while (bpm < 80) bpm *= 2;
    while (bpm > 170) bpm /= 2;
    return (realCache[song.id] = { buf, onsets, bpm: Math.round(bpm), duration: buf.duration });
  }
  // une note longue ne doit pas déborder sur la note suivante de la même flèche
  function fixHolds(notes) {
    const nextOnLane = [Infinity, Infinity, Infinity, Infinity];
    for (let i = notes.length - 1; i >= 0; i--) {
      const n = notes[i];
      if (n.len) { n.len = Math.min(n.len, nextOnLane[n.lane] - n.time - 0.15); if (n.len < 0.35) n.len = 0; }
      nextOnLane[n.lane] = n.time;
    }
  }
  // les autres membres « jouent » sur les coups trouvés : graves = batterie + basse, médiums = guitare, aigus = voix
  function bandEvent(o, part, spb) {
    const drum = o.band === 0 ? 'kick' : o.band === 2 ? 'hat' : 'snare';
    return { part, beat: o.t / spb, dur: o.band === 2 ? 0.6 : 0.3, lane: o.lane !== undefined ? o.lane : (o.band === 0 ? 1 : o.band === 2 ? 3 : 0),
      drum, midi: 40 + Math.round((o.s * 7 + o.t * 3) % 24) };
  }
  function realEvents(info, spb) {
    const ev = [], last = {};
    info.onsets.forEach((o) => {
      const parts = o.band === 0 ? ['drums', 'bass'] : o.band === 1 ? ['guitar', 'drums'] : ['lead'];
      parts.forEach((p) => {
        if (o.t - (last[p] || -9) < 0.14) return;
        last[p] = o.t;
        const e = bandEvent(o, p, spb);
        if (p === 'drums' && o.band === 1) e.drum = 'snare';
        ev.push(e);
      });
    });
    ev.sort((a, b) => a.beat - b.beat);
    return { events: ev.map((e) => Object.assign(e, { silent: true })), bars: 0 };
  }
  // les flèches : les coups les plus forts, espacés selon la difficulté
  function realChart(info, diff) {
    const gap = { easy: 0.42, normal: 0.24, hard: 0.15 }[diff];
    const perSec = { easy: 0.9, normal: 1.6, hard: 2.6 }[diff];
    const target = Math.round(info.duration * perSec);
    const cand = info.onsets.filter((o) => o.t > 1.5 && o.t < info.duration - 1).sort((a, b) => b.s - a.s);
    const taken = [];
    for (const o of cand) {
      if (taken.length >= target) break;
      if (taken.some((x) => Math.abs(x.t - o.t) < gap)) continue;
      taken.push(o);
    }
    taken.sort((a, b) => a.t - b.t);
    // notes longues : un son fort (voix, guitare) suivi d'un long moment sans autre coup
    const med = taken.map((o) => o.s).sort((a, b) => a - b)[Math.floor(taken.length / 2)] || 0;
    taken.forEach((o, i) => {
      const gapNext = (taken[i + 1] ? taken[i + 1].t : info.duration) - o.t;
      if (o.band !== 0 && o.s >= med && gapNext >= 0.95) o.len = Math.min(gapNext - 0.35, 1.6);
    });
    let mid = 0, prev = -1;
    return taken.map((o) => {
      let lane = o.band === 0 ? 1 : o.band === 2 ? 3 : (mid++ % 2 ? 2 : 0);
      if (lane === prev && o.band !== 1 && Math.random() < 0.35) lane = o.band === 0 ? 0 : 2;
      prev = lane;
      return { t: o.t, lane, band: o.band, s: o.s, len: o.len || 0 };
    });
  }

  /* ---------------- les sons (synthétiseur 8-bit) ---------------- */
  let ac = null, noiseBuf = null, distCurve = null;
  function audioCtx() {
    if (ac) return ac;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = new AC();
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    distCurve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; distCurve[i] = Math.tanh(x * 6); }
    return ac;
  }
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function env(gain, t0, peak, a, hold, rel) {
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peak, t0 + a);
    gain.gain.setValueAtTime(peak, t0 + a + hold);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + a + hold + rel);
    return t0 + a + hold + rel + 0.05;
  }
  function osc(type, f, t0, t1, dest) {
    const o = ac.createOscillator();
    o.type = type; o.frequency.setValueAtTime(f, t0);
    o.connect(dest); o.start(t0); o.stop(t1);
    return o;
  }
  function noise(t0, t1, dest) {
    const s = ac.createBufferSource();
    s.buffer = noiseBuf; s.connect(dest); s.start(t0, Math.random() * 0.5); s.stop(t1);
  }
  const SYNTH = {
    lead(e, t0, dur, outp) {
      const g = ac.createGain(); g.connect(outp);
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2600; f.connect(g);
      const end = env(g, t0, 0.16, 0.012, Math.max(0.02, dur * 0.8), 0.08);
      const a = osc('square', hz(e.midi), t0, end, f);
      const b = osc('square', hz(e.midi) * 1.004, t0, end, f);
      if (dur > 0.3) {
        const lfo = ac.createOscillator(), lg = ac.createGain();
        lfo.frequency.value = 5.5; lg.gain.value = hz(e.midi) * 0.012;
        lfo.connect(lg); lg.connect(a.frequency); lg.connect(b.frequency);
        lfo.start(t0 + 0.15); lfo.stop(end);
      }
    },
    guitar(e, t0, dur, outp) {
      const g = ac.createGain(); g.connect(outp);
      if (e.clean) {
        const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200; f.connect(g);
        const end = env(g, t0, 0.14, 0.004, 0.02, Math.max(0.2, dur * 1.4));
        osc('triangle', hz(e.midi), t0, end, f);
        const sq = ac.createGain(); sq.gain.value = 0.3; sq.connect(f);
        osc('square', hz(e.midi) * 2, t0, end, sq);
        return;
      }
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = e.mute ? 1100 : 2800; f.connect(g);
      const ws = ac.createWaveShaper(); ws.curve = distCurve; ws.connect(f);
      const pre = ac.createGain(); pre.gain.value = 0.5; pre.connect(ws);
      const end = env(g, t0, e.mute ? 0.11 : 0.09, 0.005, e.mute ? 0.05 : dur * 0.85, e.mute ? 0.06 : 0.15);
      [0, 7, 12].forEach((iv) => osc('sawtooth', hz(e.midi + iv), t0, end, pre));
    },
    bass(e, t0, dur, outp) {
      const g = ac.createGain(); g.connect(outp);
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(g);
      const end = env(g, t0, 0.3, 0.005, dur * 0.7, 0.06);
      osc('triangle', hz(e.midi), t0, end, f);
      const sq = ac.createGain(); sq.gain.value = 0.25; sq.connect(f);
      osc('square', hz(e.midi), t0, end, sq);
    },
    drums(e, t0, dur, outp) {
      const g = ac.createGain(); g.connect(outp);
      if (e.drum === 'kick') {
        const end = env(g, t0, 0.9, 0.002, 0.02, 0.22);
        const o = osc('sine', 150, t0, end, g);
        o.frequency.exponentialRampToValueAtTime(42, t0 + 0.14);
      } else if (e.drum === 'snare') {
        const end = env(g, t0, 0.42, 0.002, 0.01, 0.15);
        const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.7; bp.connect(g);
        noise(t0, end, bp);
        const tg = ac.createGain(); tg.gain.value = 0.5; tg.connect(g);
        osc('triangle', 190, t0, t0 + 0.08, tg);
      } else if (e.drum === 'tom') {
        const end = env(g, t0, 0.6, 0.002, 0.03, 0.2);
        const o = osc('sine', 160, t0, end, g);
        o.frequency.exponentialRampToValueAtTime(90, t0 + 0.2);
      } else {
        const long = e.drum === 'crash' ? 1.1 : e.drum === 'open' ? 0.22 : 0.035;
        const end = env(g, t0, e.drum === 'crash' ? 0.22 : e.drum === 'open' ? 0.12 : 0.1, 0.001, 0.005, long);
        const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = e.drum === 'crash' ? 4500 : 7000; hp.connect(g);
        noise(t0, end, hp);
      }
    }
  };

  /* ---------------- interface ---------------- */
  const ARROWS = ['←', '↓', '↑', '→'];
  panel.innerHTML = `
    <div class="game">
      <div class="game-menu">
        <h2 class="game-logo">TH <span>ROCK STAGE</span></h2>
        <p class="game-intro"></p>
        <div class="game-lbl" data-k="gamePick"></div>
        <div class="game-members" role="radiogroup"></div>
        <div class="game-lbl" data-k="gameSong"></div>
        <div class="game-songs" role="radiogroup"></div>
        <div class="game-lbl" data-k="gameDiff"></div>
        <div class="game-diffs" role="radiogroup"></div>
        <div class="game-lbl" data-k="gameMode"></div>
        <div class="game-modes" role="radiogroup"></div>
        <button type="button" class="btn game-play"></button>
        <button type="button" class="btn game-online" hidden></button>
        <div class="game-online-box" hidden></div>
        <p class="game-keys"></p>
        <p class="game-note"></p>
      </div>
      <div class="game-stage" hidden>
        <div class="game-bar">
          <span class="game-bar-title"></span>
          <button type="button" class="btn game-pause-btn"></button>
          <button type="button" class="btn game-stop-btn"></button>
        </div>
        <div class="game-screen">
          <canvas width="960" height="540" aria-label="TH Rock Stage"></canvas>
          <div class="game-over" hidden></div>
        </div>
        <div class="game-pads">
          ${ARROWS.map((a, l) => `<button type="button" class="game-pad" data-lane="${l}" aria-label="${a}" style="--c:${LANE_COLORS[l]}">${a}</button>`).join('')}
        </div>
      </div>
    </div>`;
  const q = (s) => panel.querySelector(s);
  const menuEl = q('.game-menu'), stageEl = q('.game-stage'), overEl = q('.game-over');
  const canvas = q('canvas'), g = canvas.getContext('2d');
  const pauseBtn = q('.game-pause-btn'), stopBtn = q('.game-stop-btn');
  panel.querySelectorAll('[data-k]').forEach((el) => { el.textContent = t(el.dataset.k); });
  q('.game-intro').textContent = t('gameIntro');
  q('.game-play').textContent = t('gamePlay');
  q('.game-keys').textContent = t('gameKeys');
  q('.game-note').textContent = t('gameNote');
  stopBtn.textContent = t('gameStop');

  const saved = store.get('thfc-game', {});
  const sel = {
    member: MEMBERS.some((m) => m.id === saved.member) ? saved.member : 'bill',
    song: SONGS.some((s) => s.id === saved.song) ? saved.song : 'neon',
    diff: ['easy', 'normal', 'hard'].includes(saved.diff) ? saved.diff : 'normal',
    mode: saved.mode === 'duel' ? 'duel' : 'classic'
  };
  const bests = () => store.get('thfc-game-best', {});
  const bestKey = () => sel.song + '|' + sel.member + '|' + sel.diff;

  function radio(container, items, key) {
    container.textContent = '';
    items.forEach((it) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'game-choice'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(sel[key] === it.id));
      it.fill(b);
      b.addEventListener('click', () => { sel[key] = it.id; store.set('thfc-game', sel); paintMenu(); });
      container.append(b);
    });
  }
  function portrait(id, chosen) {
    const c = document.createElement('canvas');
    c.width = SPR_W * 2; c.height = SPR_H * 2;
    const cg = c.getContext('2d'); cg.imageSmoothingEnabled = false;
    const st = newState();
    if (chosen) { st.last = 0; st.lane = 2; st.end = 0.3; st.midi = 62; st.count = 1; st.drums = { crash: 0, snare: 0 }; }
    cg.drawImage(renderMember(id, st, 0.03, 0), 0, 0, SPR_W * 2, SPR_H * 2);
    return c;
  }
  function paintMenu() {
    radio(q('.game-members'), MEMBERS.map((m) => ({
      id: m.id,
      fill(b) {
        b.classList.add('game-member');
        const n = document.createElement('b'); n.textContent = m.name;
        const r = document.createElement('small'); r.textContent = t(m.role);
        b.append(portrait(m.id, sel.member === m.id), n, r);
      }
    })), 'member');
    const best = bests();
    radio(q('.game-songs'), SONGS.map((s) => ({
      id: s.id,
      fill(b) {
        const n = document.createElement('b'); n.textContent = s.title;
        const r = document.createElement('small');
        const bs = best[s.id + '|' + sel.member + '|' + sel.diff];
        r.textContent = (s.real ? t('gameRealTag') : s.bpm + ' BPM') + (bs ? ' · ★ ' + bs : '');
        if (s.real) b.classList.add('game-real');
        b.append(n, r);
      }
    })), 'song');
    radio(q('.game-modes'), ['classic', 'duel'].map((d) => ({
      id: d,
      fill(b) {
        const n = document.createElement('b'); n.textContent = t(d === 'duel' ? 'gameModeDuel' : 'gameModeClassic');
        const r = document.createElement('small'); r.textContent = t(d === 'duel' ? 'gameModeDuelInfo' : 'gameModeClassicInfo');
        b.append(n, r);
      }
    })), 'mode');
    radio(q('.game-diffs'), ['easy', 'normal', 'hard'].map((d) => ({
      id: d,
      fill(b) { b.textContent = t({ easy: 'gameEasy', normal: 'gameNormal', hard: 'gameHard' }[d]); }
    })), 'diff');
  }
  paintMenu();

  /* ---------------- la partie ---------------- */
  let G = null;
  let raf = 0, sched = 0;
  const JUDGE = [[0.05, 'gamePerfect', 350, 1, '#fff36b'], [0.09, 'gameGreat', 200, 0.75, '#7dffb0'], [0.15, 'gameGood', 100, 0.5, '#8fd3ff']];
  const MISS_WIN = 0.15;

  function paintPauseBtn() { pauseBtn.textContent = G && G.paused ? t('gameResume') : '⏸ ' + t('gamePaused'); }

  let loading = false;
  async function startGame(opts) {
    const online = opts && opts.online ? opts.online : null;
    const ctx = audioCtx();
    if (!ctx) { alert(t('gameNoAudio')); return; }
    if (loading) return;
    if (window.thfcPauseMusic) { try { window.thfcPauseMusic(); } catch (e) { /* rien */ } }
    stopGame();
    if (ctx.state === 'suspended') ctx.resume();
    const song = SONGS.find((s) => s.id === sel.song) || SONGS[0];
    const member = MEMBERS.find((m) => m.id === sel.member);
    // vraie chanson : on écoute le MP3 une fois (quelques secondes), puis on joue dessus
    let real = null;
    if (song.real) {
      const btn = q('.game-play'), old = btn.textContent;
      loading = true; btn.disabled = true; btn.textContent = t('gameLoading');
      try { real = await analyseSong(song); }
      catch (e) { alert(e.message || t('gameMp3Missing')); return; }
      finally { loading = false; btn.disabled = false; btn.textContent = old; }
      if (ctx.state === 'suspended') ctx.resume();
    }
    const spb = 60 / (real ? real.bpm : song.bpm);
    const { events, bars } = real ? realEvents(real, spb) : compose(song);
    const bus = ctx.createGain(); bus.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor(); bus.connect(comp); comp.connect(ctx.destination);
    const parts = {};
    ['lead', 'guitar', 'bass', 'drums'].forEach((p) => { parts[p] = ctx.createGain(); parts[p].connect(bus); });
    parts.lead.gain.value = 0.9;
    const notes = real
      ? realChart(real, sel.diff).map((o) => ({ time: o.t, lane: o.lane, ev: bandEvent(o, member.part, spb), done: false, len: o.len || 0 }))
      : chartFor(events, member.part, sel.diff).map((e) => ({ time: e.beat * spb, lane: e.lane, ev: e, done: false,
          len: e.part !== 'drums' && e.dur * spb >= 0.55 ? Math.min(e.dur * spb * 0.85, 2.2) : 0 }));
    fixHolds(notes);
    const countIn = [-4, -3, -2, -1].map((b) => ({ part: 'drums', beat: b, dur: .2, drum: 'hat' }));
    G = {
      song, member, spb, bars, events: countIn.concat(events), notes, bus, parts,
      start: ctx.currentTime + (online ? Math.max(0.35 + 4 * spb, online.delay / 1000) : 0.35 + 4 * spb), next: 0,
      score: 0, combo: 0, maxCombo: 0, energy: 60, judged: 0, accSum: 0, misses: 0,
      judge: null, flashes: [0, 0, 0, 0], sparks: [], paused: false, over: false, frozen: -99,
      st: {}, idx: {}, endTime: real ? real.duration + 0.5 : bars * 4 * spb + 1.2, real: !!real,
      duel: sel.mode === 'duel', opp: member.id === 'bill' ? 'tom' : 'bill', oppFlash: [0, 0, 0, 0],
      hold: [null, null, null, null], oppHold: [null, null, null, null],
      theme: SONG_THEME[song.id] || 'club', graffiti: song.title.toUpperCase().slice(0, 14),
      online: online ? Object.assign({ opp: null }, online) : null
    };
    if (G.online) { G.duel = false; G.online.timer = setInterval(syncOnline, 700); }
    G.notes.forEach((n) => { n.who = G.duel && Math.floor(n.time / (8 * spb)) % 2 === 0 ? 'opp' : 'me'; });
    if (real) {
      // le vrai morceau démarre pile après le décompte
      const src = ctx.createBufferSource(); src.buffer = real.buf;
      const mg = ctx.createGain(); mg.gain.value = 1;
      src.connect(mg); mg.connect(bus); src.start(G.start);
      G.src = src; G.musicGain = mg;
    }
    G.partEvents = {};
    MEMBERS.forEach((m) => { G.st[m.id] = newState(); G.idx[m.part] = 0; G.partEvents[m.part] = events.filter((e) => e.part === m.part); });
    menuEl.hidden = true; stageEl.hidden = false; overEl.hidden = true;
    q('.game-bar-title').textContent = '♪ ' + song.title + ' · ' + member.name;
    paintPauseBtn();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    sched = setInterval(schedule, 25);
    schedule();
    raf = requestAnimationFrame(frame);
  }

  function stopGame() {
    clearInterval(sched); cancelAnimationFrame(raf);
    if (G && G.online) { clearInterval(G.online.timer); if (!G.over) sendOnline({ done: true, failed: true }); }
    if (G) {
      try { G.bus.gain.setTargetAtTime(0, ac.currentTime, 0.03); const b = G.bus, s = G.src; setTimeout(() => { b.disconnect(); if (s) try { s.stop(); } catch (e) { /* déjà arrêté */ } }, 300); } catch (e) { /* rien */ }
    }
    if (ac && ac.state === 'suspended') ac.resume();
    G = null;
  }

  function schedule() {
    if (!G || G.paused || G.over) return;
    const horizon = ac.currentTime + 0.2;
    while (G.next < G.events.length) {
      const e = G.events[G.next];
      const at = G.start + e.beat * G.spb;
      if (at > horizon) break;
      if (at >= ac.currentTime - 0.02 && !e.silent) SYNTH[e.part](e, Math.max(at, ac.currentTime), e.dur * G.spb, G.parts[e.part]);
      G.next++;
    }
  }

  const latency = () => (ac.outputLatency || 0) + (ac.baseLatency || 0);
  const songTime = () => ac.currentTime - G.start - latency();

  function setPartVolume(on) {
    // vraie chanson : on ne peut pas couper un seul instrument, alors tout le son baisse un peu
    if (G.real) { G.musicGain.gain.setTargetAtTime(on ? 1 : 0.4, ac.currentTime, 0.03); return; }
    const p = G.parts[G.member.part];
    p.gain.setTargetAtTime(on ? (G.member.part === 'lead' ? 0.9 : 1) : 0.08, ac.currentTime, 0.02);
  }
  // le membre « joue » une note : sert à animer ses mains, sa bouche, ses baguettes…
  function animate(st, e, at) {
    st.last = at; st.count++; st.lane = e.lane;
    if (e.midi) st.midi = e.midi;
    st.end = at + (e.dur || 0.25) * G.spb;
    if (e.drum) st.drums[e.drum] = at;
  }

  function press(lane) {
    if (!G || G.paused || G.over) return;
    const now = songTime();
    G.flashes[lane] = performance.now();
    let best = null;
    for (const n of G.notes) {
      if (n.done || n.lane !== lane || n.who === 'opp') continue;
      if (n.time - now > MISS_WIN) break;
      if (Math.abs(n.time - now) <= MISS_WIN && (!best || Math.abs(n.time - now) < Math.abs(best.time - now))) best = n;
    }
    const me = G.st[G.member.id];
    if (!best) { G.energy = Math.max(0, G.energy - 1); me.lane = lane; me.last = now; me.end = now; return; }
    best.done = true;
    if (best.len) { best.holding = true; G.hold[lane] = best; }
    animate(me, best.ev, now);
    const dt = Math.abs(best.time - now);
    const j = JUDGE.find((x) => dt <= x[0]) || JUDGE[2];
    G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    G.score += j[2] + Math.min(G.combo, 50) * 2;
    G.judged++; G.accSum += j[3];
    G.energy = Math.min(100, G.energy + (j[3] === 1 ? 3 : j[3] > 0.6 ? 2 : 1));
    G.judge = { text: t(j[1]), color: j[4], at: performance.now() };
    for (let k = 0; k < 6; k++) G.sparks.push({ lane, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 90, at: performance.now(), c: LANE_COLORS[lane] });
    setPartVolume(true);
  }

  // on lâche une flèche : si c'était une note longue pas finie, elle est ratée
  function release(lane) {
    if (!G || G.paused || G.over) return;
    const n = G.hold[lane];
    if (!n) return;
    G.hold[lane] = null;
    n.holding = false;
    if (songTime() < n.time + n.len - 0.12) {
      n.dropped = true;
      G.combo = 0;
      G.energy = Math.max(0, G.energy - 3);
      G.judge = { text: t('gameDropped'), color: '#ffb000', at: performance.now() };
      G.st[G.member.id].miss = songTime();
      setPartVolume(false);
    } else holdDone(n, lane);
  }
  function holdDone(n, lane) {
    n.holding = false;
    G.hold[lane] = null;
    G.score += 100 + Math.round(n.len * 120);
    G.judge = { text: t('gameHeld'), color: '#7dffb0', at: performance.now() };
    for (let k = 0; k < 8; k++) G.sparks.push({ lane, vx: (Math.random() - 0.5) * 140, vy: -50 - Math.random() * 100, at: performance.now(), c: LANE_COLORS[lane] });
  }

  function miss(n) {
    n.done = true;
    G.combo = 0; G.judged++; G.misses++;
    G.energy = Math.max(0, G.energy - (sel.diff === 'easy' ? 4 : 6));
    G.judge = { text: t('gameMiss'), color: '#ff5a5a', at: performance.now() };
    G.st[G.member.id].miss = songTime();
    setPartVolume(false);
  }

  function togglePause(force) {
    if (!G || G.over) return;
    if (G.online) return; // en duel en ligne, la partie ne s'arrête pas (on peut seulement quitter)
    const want = typeof force === 'boolean' ? force : !G.paused;
    if (want === G.paused) return;
    G.paused = want;
    if (want) { ac.suspend(); showOver('pause'); }
    else { overEl.hidden = true; ac.resume(); }
    paintPauseBtn();
  }

  function finish(failed) {
    G.over = true;
    clearInterval(sched);
    if (G.online) { G.online.failed = failed; sendOnline({ done: true, failed }); }
    if (failed) G.bus.gain.setTargetAtTime(0, ac.currentTime, 0.4);
    showOver(failed ? 'fail' : 'win');
  }

  function showOver(kind) {
    overEl.textContent = '';
    const box = document.createElement('div'); box.className = 'game-over-box';
    const h = document.createElement('h3');
    const btns = document.createElement('div'); btns.className = 'game-over-btns';
    const mk = (key, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = t(key); b.addEventListener('click', fn); btns.append(b); return b; };
    if (kind === 'pause') {
      h.textContent = '⏸ ' + t('gamePaused');
      box.append(h);
      const r = mk('gameResume', () => togglePause(false));
      mk('gameRetry', startGame);
      mk('gameStop', backToMenu);
      box.append(btns); overEl.append(box); overEl.hidden = false; r.focus();
      return;
    }
    const acc = G.judged ? G.accSum / G.judged : 0;
    const grade = kind === 'fail' ? '—' : acc >= 0.95 ? 'S' : acc >= 0.85 ? 'A' : acc >= 0.7 ? 'B' : acc >= 0.5 ? 'C' : 'D';
    h.textContent = t(kind === 'fail' ? 'gameFail' : 'gameWin');
    const gr = document.createElement('div'); gr.className = 'game-grade'; gr.textContent = grade;
    const st = document.createElement('dl'); st.className = 'game-stats';
    const row = (k, v) => { const dt = document.createElement('dt'); dt.textContent = t(k); const dd = document.createElement('dd'); dd.textContent = v; st.append(dt, dd); };
    row('gameScore', G.score);
    row('gameAcc', Math.round(acc * 100) + ' %');
    row('gameMaxCombo', G.maxCombo);
    const all = bests(), key = bestKey();
    let rec = null;
    if (kind === 'win' && G.score > (all[key] || 0)) {
      all[key] = G.score; store.set('thfc-game-best', all);
      rec = document.createElement('p'); rec.className = 'game-newbest'; rec.textContent = t('gameNewBest');
    } else if (all[key]) row('gameBest', all[key]);
    box.append(h, gr, st);
    if (rec) box.append(rec);
    if (G.online) {
      const vs = document.createElement('p'); vs.className = 'game-vs-result'; box.append(vs);
      const g0 = G;
      const paintVs = () => {
        const o = g0.online.opp;
        if (!o || !o.done) { vs.textContent = t('gameVsWait', { a: g0.online.oppName }); return false; }
        const mine = g0.online.failed ? -1 : g0.score, theirs = o.failed ? -1 : o.score;
        vs.textContent = (mine > theirs ? '🏆 ' + t('gameVsWin', { a: g0.online.oppName }) : mine < theirs ? t('gameVsLose', { a: g0.online.oppName }) : t('gameVsTie')) + ' (' + g0.score + ' – ' + o.score + ')';
        vs.classList.toggle('win', mine > theirs);
        return true;
      };
      if (!paintVs()) { let n = 0; const iv = setInterval(async () => { await syncOnline(g0); if (paintVs() || ++n > 30) clearInterval(iv); }, 1000); }
    }
    const r = mk('gameRetry', startGame);
    mk('gameMenu', backToMenu);
    box.append(btns); overEl.append(box); overEl.hidden = false; r.focus();
  }

  function backToMenu() {
    stopGame();
    stageEl.hidden = true; menuEl.hidden = false; overEl.hidden = true;
    paintMenu();
  }

  /* ---------------- dessin ---------------- */
  const CROWD = (() => { const r = rng(5), a = []; for (let i = 0; i < 46; i++) a.push({ x: Math.floor(r() * 288), y: 214 + Math.floor(r() * 50), s: r(), c: r() }); return a.sort((p, p2) => p.y - p2.y); })();
  const STAGE_X = [2, 72, 142, 212];
  const LX = 302, LW = 42, HIT_Y = 226;
  const accent = () => (getComputedStyle(document.body).getPropertyValue('--accent') || '#ff2d55').trim();

  // MODE DUEL : deux rangées de flèches qui montent (le rival à gauche, toi à droite), barre de vie au milieu
  const DW = 21, DTOP = 34;
  const duelX = (who, lane) => (who === 'opp' ? 300 : 392) + lane * DW + DW / 2;
  function headIcon(id, x, y, size, now) {
    const c = renderMember(id, G.st[id], now, 0);
    g.drawImage(c, OX + 9, OY + 0, 22, 23, x - size / 2, y - size / 2, size, size * 23 / 22);
  }
  /* ---------------- duel en ligne contre un ami ---------------- */
  const myClient = () => store.get('thfc-client', '');
  async function sapi(method, path, body) {
    const url = '/api/social/' + path + (method === 'GET' ? (path.includes('?') ? '&' : '?') + 'client=' + encodeURIComponent(myClient()) : '');
    const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(Object.assign({ clientId: myClient() }, body)) : undefined });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || String(r.status));
    return j;
  }
  function sendOnline(extra) {
    if (!G || !G.online) return Promise.resolve();
    const acc = G.judged ? Math.round(G.accSum / G.judged * 100) : 0;
    return sapi('POST', 'duel/' + G.online.oppUid, Object.assign({ action: 'score', id: G.online.id, score: G.score, combo: G.combo, energy: G.energy, acc, member: G.member.id }, extra || {})).catch(() => {});
  }
  async function syncOnline(game) {
    const g0 = game && game.online ? game : G;
    if (!g0 || !g0.online) return;
    if (g0 === G && !G.over) await sendOnline();
    try { const j = await sapi('GET', 'duels?id=' + encodeURIComponent(g0.online.id)); g0.online.opp = j.opp; } catch (e) { /* réseau */ }
  }
  function drawVsHud(now) {
    const o = G.online.opp || { score: 0 };
    const total = Math.max(1, G.score + o.score), k = G.score / total;
    g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(6, 52, 284, 26);
    g.fillStyle = '#d23a3a'; g.fillRect(10, 70, 276, 5);
    g.fillStyle = '#2ee07a'; g.fillRect(10, 70, Math.round(276 * (total === 1 ? 0.5 : k)), 5);
    g.font = '13px VT323, monospace'; g.textBaseline = 'middle';
    g.textAlign = 'left'; g.fillStyle = '#9fffc0'; g.fillText(t('gameYou') + ' ' + G.score, 10, 61);
    g.textAlign = 'right'; g.fillStyle = '#ff9a9a'; g.fillText(o.score + ' ' + G.online.oppName + (o.done ? ' ✓' : ''), 286, 61);
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('⚔', 148, 61);
    if (now < -4 * G.spb) {
      g.font = '18px VT323, monospace'; g.fillStyle = '#fff';
      g.fillText(t('gameVsStart', { a: G.online.oppName, n: Math.ceil(-now - 4 * G.spb) }), 148, 100);
    }
  }
  // invitations : je défie un ami / un ami me défie
  const onlineBtn = q('.game-online'), onlineBox = q('.game-online-box');
  onlineBtn.textContent = '⚔ ' + t('gameChallenge');
  let waiting = null, inviteSeen = new Set();
  async function openChallenge() {
    onlineBox.hidden = false;
    onlineBox.textContent = '…';
    const song = SONGS.find((s) => s.id === sel.song);
    if (song && song.real) { onlineBox.textContent = t('gameOnlineNoMp3'); return; }
    let friends = [];
    try { friends = (await sapi('GET', 'chat')).friends || []; } catch (e) { onlineBox.textContent = e.message === 'needAccount' ? t('authNeeded') : t('gameOnlineNeedServer'); return; }
    onlineBox.textContent = '';
    if (!friends.length) { onlineBox.textContent = t('gameOnlineNoFriends'); return; }
    const p = document.createElement('p'); p.className = 'game-online-title'; p.textContent = t('gameChallengeWho', { s: song.title }); onlineBox.append(p);
    friends.forEach((f) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn game-friend'; b.textContent = '⚔ ' + f.name;
      b.addEventListener('click', () => invite(f));
      onlineBox.append(b);
    });
  }
  async function invite(f) {
    try {
      const j = await sapi('POST', 'duel/' + f.uid, { action: 'invite', song: sel.song, diff: sel.diff });
      waiting = j.duel;
      onlineBox.textContent = '';
      const p = document.createElement('p'); p.className = 'game-online-title'; p.textContent = '⏳ ' + t('gameWaiting', { a: f.name }); onlineBox.append(p);
      const c = document.createElement('button'); c.type = 'button'; c.className = 'btn'; c.textContent = t('micCancel');
      c.addEventListener('click', () => { sapi('POST', 'duel/' + f.uid, { action: 'cancel', id: waiting.id }).catch(() => {}); waiting = null; onlineBox.hidden = true; });
      onlineBox.append(c);
      const iv = setInterval(async () => {
        if (!waiting) return clearInterval(iv);
        try {
          const s = await sapi('GET', 'duels?id=' + encodeURIComponent(waiting.id));
          if (s.duel.state === 'ready') { clearInterval(iv); const d = s.duel; waiting = null; onlineBox.hidden = true; beginOnline(d, s.serverNow); }
          else if (s.duel.state === 'closed') { clearInterval(iv); waiting = null; p.textContent = t('gameDeclined', { a: f.name }); c.remove(); }
        } catch (e) { clearInterval(iv); waiting = null; onlineBox.textContent = t('gameDeclined', { a: f.name }); }
      }, 1500);
    } catch (e) { onlineBox.textContent = e.message === 'notFriend' ? t('gameOnlineNoFriends') : e.message; }
  }
  function beginOnline(d, serverNow) {
    const offset = serverNow - Date.now();
    if (!SONGS.some((s) => s.id === d.song)) { alert(t('gameOnlineNoMp3')); return; }
    sel.song = d.song; sel.diff = d.diff; sel.mode = 'classic';
    if (location.hash !== '#jeu') location.hash = '#jeu';
    startGame({ online: { id: d.id, oppUid: d.opp.uid, oppName: d.opp.name, delay: d.startAt - (Date.now() + offset) } });
  }
  onlineBtn.addEventListener('click', openChallenge);
  // un ami me défie : petite notification avec « Accepter » / « Refuser »
  async function pollInvites() {
    if (document.hidden || !/^https?:$/.test(location.protocol)) return;
    let j;
    try { j = await sapi('GET', 'duels'); } catch (e) { return; }
    onlineBtn.hidden = false;
    (j.duels || []).forEach((d) => {
      if (d.mine || d.state !== 'pending' || inviteSeen.has(d.id)) return;
      inviteSeen.add(d.id);
      const box = document.getElementById('toasts');
      if (!box) return;
      const song = SONGS.find((s) => s.id === d.song);
      const el = document.createElement('div'); el.className = 'toast toast-duel';
      const tx = document.createElement('div'); tx.className = 'toast-open';
      const b = document.createElement('b'); b.textContent = '⚔ ' + t('gameInvited', { a: d.opp.name });
      const s2 = document.createElement('span'); s2.className = 'toast-prev'; s2.textContent = (song ? song.title : d.song) + ' · ' + t({ easy: 'gameEasy', normal: 'gameNormal', hard: 'gameHard' }[d.diff]);
      const txt = document.createElement('span'); txt.className = 'toast-txt'; txt.append(b, s2); tx.append(txt);
      const acts = document.createElement('div'); acts.className = 'toast-acts';
      const ok = document.createElement('button'); ok.type = 'button'; ok.className = 'btn btn-accent'; ok.textContent = t('gameAccept');
      const no = document.createElement('button'); no.type = 'button'; no.className = 'btn'; no.textContent = t('gameRefuse');
      ok.addEventListener('click', async () => { el.remove(); try { const r = await sapi('POST', 'duel/' + d.opp.uid, { action: 'accept', id: d.id }); beginOnline(r.duel, r.serverNow); } catch (e) { alert(e.message); } });
      no.addEventListener('click', () => { el.remove(); sapi('POST', 'duel/' + d.opp.uid, { action: 'decline', id: d.id }).catch(() => {}); });
      acts.append(ok, no);
      el.append(tx, acts);
      box.prepend(el);
      setTimeout(() => el.remove(), 60000);
    });
  }
  setInterval(pollInvites, 4000);
  setTimeout(pollInvites, 1500);

  /* ---------------- décors : chaque chanson a sa salle (ambiance de leurs clips) ---------------- */
  const SONG_THEME = {
    monsun: 'rain', 'mp3-monsoon': 'rain', rooftop: 'rain', crystal: 'rain', storm: 'rain',
    schrei: 'concrete', rebel: 'concrete', glitter: 'concrete',
    'mp3-spring-nicht': 'rooftop', 'mp3-dont-jump': 'rooftop',
    'mp3-ubers-ende-der-welt': 'city', neon: 'city', train: 'city',
    'mp3-der-letzte-tag': 'clouds',
    'mp3-ready-set-go': 'arena', lace: 'arena', velvet: 'arena',
    'mp3-darkside-of-the-sun': 'eclipse',
    'mp3-1000-meere': 'sea',
    'mp3-hurricanes-and-suns': 'desert',
    'mp3-rette-mich': 'concrete', 'mp3-scream': 'concrete', 'mp3-run-run-run': 'concrete',
    'mp3-girl-got-a-gun': 'static', 'mp3-love-who-loves-you-back': 'disco', 'mp3-feel-it-all': 'eclipse',
    'mp3-something-new': 'disco', 'mp3-what-if': 'city', 'mp3-boy-dont-cry': 'club',
    'mp3-an-deiner-seite': 'clouds', 'mp3-world-behind-my-wall': 'city', 'mp3-automatic': 'static',
    heartbeat: 'disco', pixel: 'disco',
    static: 'static'
  };
  const BD = (() => {
    const r = rng(77), stars = [], rain = [], bld = [], win = [];
    for (let i = 0; i < 60; i++) stars.push([r() * 296, r() * 120, r()]);
    for (let i = 0; i < 90; i++) rain.push([r() * 340, r() * 220, 0.6 + r() * 0.8]);
    let x = -6;
    while (x < 300) { const w = 18 + Math.floor(r() * 26), h = 40 + Math.floor(r() * 90); bld.push([x, w, h]); x += w + 2; }
    bld.forEach(([bx, w, h]) => { for (let yy = 202 - h + 6; yy < 196; yy += 7) for (let xx = bx + 3; xx < bx + w - 3; xx += 6) if (r() < 0.45) win.push([xx, yy, r()]); });
    return { stars, rain, bld, win };
  })();
  function stageLights(beat, beatF, acc, cols, alpha) {
    g.fillStyle = '#2b2b33'; g.fillRect(0, 4, 296, 5);
    for (let i = 0; i < 7; i++) {
      const on = (i + beat) % 2 === 0 || beatF < 0;
      const lx = 18 + i * 42;
      g.fillStyle = on ? cols[(i + Math.floor(beat / 4)) % cols.length] : '#444';
      g.fillRect(lx, 9, 8, 5);
      if (on && beatF >= 0) {
        g.globalAlpha = alpha;
        g.beginPath(); g.moveTo(lx, 14); g.lineTo(lx + 8, 14); g.lineTo(lx + 30, 205); g.lineTo(lx - 22, 205); g.closePath(); g.fill();
        g.globalAlpha = 1;
      }
    }
  }
  function grad(c1, c2) { const s = g.createLinearGradient(0, 0, 0, 205); s.addColorStop(0, c1); s.addColorStop(1, c2); g.fillStyle = s; g.fillRect(0, 0, 296, 270); }
  function banner(txt, col, y) {
    g.font = '26px VT323, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#000'; g.fillText(txt, 149, (y || 40) + 2);
    g.fillStyle = col; g.fillText(txt, 148, y || 40);
  }
  function skyline(col, winCol, now) {
    BD.bld.forEach(([x, w, h]) => { g.fillStyle = col; g.fillRect(x, 202 - h, w, h); });
    BD.win.forEach(([x, y, k]) => { if ((k * 10 + Math.floor(now / 3)) % 7 > 1) { g.fillStyle = winCol; g.fillRect(x, y, 2, 3); } });
  }
  function amps() {
    [[14, 150], [236, 150]].forEach(([x, y]) => {
      g.fillStyle = '#1a1a1a'; g.fillRect(x, y, 44, 52);
      g.fillStyle = '#2d2d2d'; for (let k = 0; k < 6; k++) g.fillRect(x + 4, y + 6 + k * 7, 36, 3);
      g.fillStyle = '#c9a227'; g.fillRect(x + 4, y + 2, 6, 2);
    });
  }
  function floor(c1, c2, c3) {
    g.fillStyle = '#0a090e'; g.fillRect(0, 212, 296, 58); // la fosse du public reste sombre
    g.fillStyle = c1; g.fillRect(0, 202, 296, 10);
    g.fillStyle = c2; g.fillRect(0, 202, 296, 2);
    g.fillStyle = c3; for (let x = 0; x < 296; x += 24) g.fillRect(x, 204, 1, 8);
  }
  function drawBackdrop(theme, now, beat, beatF, acc) {
    const tt = Math.max(0, now);
    if (theme === 'rain') {
      // nuit d'orage, pluie qui tombe, éclairs (Durch den Monsun / Monsoon)
      grad('#04070f', '#0d1a2e');
      const flash = (Math.floor(tt / 5.3) % 3 === 0) && (tt % 5.3) < 0.18;
      if (flash) { g.fillStyle = 'rgba(200,220,255,.35)'; g.fillRect(0, 0, 296, 205); }
      g.fillStyle = '#0a1220'; g.fillRect(20, 40, 256, 140);
      g.fillStyle = '#16243a'; for (let k = 0; k < 4; k++) g.fillRect(36 + k * 62, 56, 46, 70);
      g.strokeStyle = 'rgba(150,190,255,.45)'; g.lineWidth = 1;
      g.beginPath();
      BD.rain.forEach(([x, y, sp]) => { const yy = (y + tt * 220 * sp) % 220, xx = (x - tt * 40 * sp) % 340; const px = xx < 0 ? xx + 340 : xx; g.moveTo(px - 20, yy); g.lineTo(px - 23, yy + 8); });
      g.stroke();
      banner('TOKIO HOTEL', '#7fb6ff', 26);
      amps();
      floor('#0e1a2a', '#3a5a80', '#071018');
      g.fillStyle = 'rgba(120,170,255,.12)'; g.fillRect(0, 212, 296, 6);
      return;
    }
    if (theme === 'concrete') {
      // mur de béton tagué (Schrei)
      grad('#4a4a4e', '#2a2a2e');
      g.fillStyle = 'rgba(0,0,0,.18)';
      for (let y = 20; y < 200; y += 30) g.fillRect(0, y, 296, 1);
      for (let x = 0; x < 296; x += 48) g.fillRect(x + ((x / 48) % 2) * 24, 0, 1, 205);
      g.save(); g.translate(148, 92); g.rotate(-0.06);
      g.font = 'bold 40px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#000'; g.fillText(G.graffiti, 3, 3);
      g.fillStyle = '#d4101e'; g.fillText(G.graffiti, 0, 0);
      g.restore();
      g.fillStyle = '#d4101e'; [60, 92, 131, 178, 210, 236].forEach((x, k) => g.fillRect(x, 108, 2, 8 + ((k * 7 + Math.floor(tt * 2)) % 14)));
      stageLights(beat, beatF, acc, ['#ffffff', '#d4101e'], 0.07);
      amps();
      floor('#2a2a2a', '#555', '#151515');
      return;
    }
    if (theme === 'rooftop') {
      // toit d'immeuble la nuit (Spring nicht / Don't Jump)
      grad('#02030a', '#141a3a');
      BD.stars.forEach(([x, y, k]) => { g.fillStyle = k > 0.5 ? '#fff' : '#8aa'; if ((Math.floor(tt * 2 + k * 10)) % 5) g.fillRect(x, y, 1, 1); });
      g.fillStyle = '#f2f0d8'; g.beginPath(); g.arc(238, 40, 14, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#141a3a'; g.beginPath(); g.arc(244, 36, 12, 0, Math.PI * 2); g.fill();
      skyline('#070a18', '#ffd86b', tt);
      g.fillStyle = '#555'; g.fillRect(0, 178, 296, 2); for (let x = 4; x < 296; x += 16) g.fillRect(x, 178, 2, 24);
      floor('#2b2b30', '#4a4a52', '#1a1a1e');
      return;
    }
    if (theme === 'city') {
      // ville en feu, ciel rouge, projecteurs (Übers Ende der Welt)
      grad('#3a0505', '#e0501a');
      for (let k = 0; k < 3; k++) {
        const a = Math.sin(tt * 0.8 + k * 2) * 0.5;
        g.save(); g.translate(60 + k * 90, 205); g.rotate(a); g.globalAlpha = 0.12; g.fillStyle = '#fff5c0';
        g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.lineTo(30, -220); g.lineTo(-30, -220); g.closePath(); g.fill(); g.restore();
      }
      g.globalAlpha = 1;
      skyline('#140404', '#ffb347', tt);
      banner('TOKIO HOTEL', '#ffe08a', 30);
      floor('#2a1508', '#6a3a18', '#150a04');
      return;
    }
    if (theme === 'clouds') {
      // ciel gris, nuages qui passent (Der letzte Tag)
      grad('#5a6270', '#1e2228');
      g.fillStyle = 'rgba(220,225,235,.25)';
      for (let k = 0; k < 9; k++) { const x = ((k * 53 + tt * (8 + k)) % 380) - 60, y = 20 + (k % 4) * 26; g.beginPath(); g.ellipse(x, y, 40 + (k % 3) * 14, 12, 0, 0, Math.PI * 2); g.fill(); }
      stageLights(beat, beatF, acc, ['#ffffff', '#bcd'], 0.06);
      banner('TOKIO HOTEL', '#e8eef5', 40);
      amps();
      floor('#30343a', '#5a6068', '#1a1c20');
      return;
    }
    if (theme === 'arena') {
      // grande salle de concert : écrans géants et lasers (Ready, Set, Go!)
      grad('#05020f', '#1a0730');
      g.fillStyle = '#0a0a12'; g.fillRect(60, 20, 176, 100);
      const sc = g.createLinearGradient(64, 24, 232, 116); sc.addColorStop(0, acc); sc.addColorStop(1, '#2f8bff');
      g.globalAlpha = 0.35 + 0.25 * Math.abs(Math.sin(tt * 2)); g.fillStyle = sc; g.fillRect(64, 24, 168, 92); g.globalAlpha = 1;
      banner('TOKIO HOTEL', '#fff', 70);
      for (let k = 0; k < 6; k++) {
        const a = Math.sin(tt * 1.3 + k) * 0.9;
        g.strokeStyle = k % 2 ? 'rgba(46,224,122,.55)' : 'rgba(255,79,163,.55)'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(148, 200); g.lineTo(148 + Math.sin(a) * 260, 200 - Math.cos(a) * 260); g.stroke();
      }
      amps();
      floor('#111', '#333', '#000');
      return;
    }
    if (theme === 'eclipse') {
      // éclipse : soleil noir avec couronne (Darkside of the Sun)
      grad('#000000', '#1a0a00');
      const pulse = 1 + Math.sin(tt * 2) * 0.06;
      const cg = g.createRadialGradient(148, 80, 20, 148, 80, 70 * pulse);
      cg.addColorStop(0, 'rgba(255,200,80,.95)'); cg.addColorStop(0.45, 'rgba(255,120,20,.35)'); cg.addColorStop(1, 'rgba(255,80,0,0)');
      g.fillStyle = cg; g.beginPath(); g.arc(148, 80, 70 * pulse, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#000'; g.beginPath(); g.arc(148, 80, 30, 0, Math.PI * 2); g.fill();
      BD.stars.forEach(([x, y, k]) => { if (k > 0.6) { g.fillStyle = '#aa8'; g.fillRect(x, y, 1, 1); } });
      amps();
      floor('#1a0d04', '#4a2a10', '#0a0502');
      return;
    }
    if (theme === 'sea') {
      // mer la nuit, vagues et reflet de la lune (1000 Meere)
      grad('#020818', '#0a2848');
      BD.stars.forEach(([x, y, k]) => { g.fillStyle = '#cde'; if (k > 0.3) g.fillRect(x, y * 0.7, 1, 1); });
      g.fillStyle = '#eef'; g.beginPath(); g.arc(70, 40, 12, 0, Math.PI * 2); g.fill();
      for (let row = 0; row < 7; row++) {
        const y = 110 + row * 13;
        g.fillStyle = row % 2 ? '#0b3a66' : '#0e4a80';
        g.beginPath(); g.moveTo(0, 205);
        for (let x = 0; x <= 296; x += 8) g.lineTo(x, y + Math.sin(x / 18 + tt * 1.6 + row) * 3);
        g.lineTo(296, 205); g.closePath(); g.fill();
      }
      g.fillStyle = 'rgba(230,240,255,.5)'; for (let k = 0; k < 8; k++) g.fillRect(64 + Math.sin(tt * 2 + k) * 4, 116 + k * 10, 12 - k, 1);
      floor('#1a2a3a', '#4a6a8a', '#0a1520');
      return;
    }
    if (theme === 'desert') {
      // coucher de soleil sur les dunes (Hurricanes and Suns)
      grad('#ff7a3a', '#ffd27a');
      g.fillStyle = '#fff1b0'; g.beginPath(); g.arc(148, 120, 34, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,90,40,.35)'; for (let k = 0; k < 4; k++) g.fillRect(100, 104 + k * 9, 96, 3);
      [['#e08a3a', 150, 30], ['#c56a22', 170, 22], ['#9a4a14', 188, 16]].forEach(([c, y, a]) => {
        g.fillStyle = c; g.beginPath(); g.moveTo(0, 205);
        for (let x = 0; x <= 296; x += 6) g.lineTo(x, y - Math.sin(x / 40 + y) * a * 0.4);
        g.lineTo(296, 205); g.closePath(); g.fill();
      });
      floor('#7a3a10', '#c07030', '#4a2008');
      return;
    }
    if (theme === 'disco') {
      // boule à facettes et taches de lumière
      grad('#140022', '#3a0a40');
      for (let k = 0; k < 26; k++) {
        const a = k * 0.7 + tt * 0.9;
        g.fillStyle = ['#ff4fa3', '#2f8bff', '#2ee07a', '#ffd400'][k % 4];
        g.globalAlpha = 0.5;
        g.fillRect(148 + Math.cos(a) * (40 + (k % 5) * 25), 70 + Math.sin(a * 1.3) * (30 + (k % 4) * 18), 4, 3);
      }
      g.globalAlpha = 1;
      g.fillStyle = '#ccc'; g.beginPath(); g.arc(148, 34, 16, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#888'; for (let y = 22; y < 48; y += 4) for (let x = 134; x < 164; x += 4) if (((x + y) / 4 + Math.floor(tt * 6)) % 3 === 0) g.fillRect(x, y, 3, 3);
      g.fillStyle = '#555'; g.fillRect(147, 0, 2, 18);
      amps();
      floor('#2a0a30', '#7a2a80', '#140418');
      return;
    }
    if (theme === 'static') {
      // mur de vieilles télés qui grésillent
      grad('#101010', '#202020');
      const seed = Math.floor(tt * 20);
      for (let ty = 0; ty < 3; ty++) for (let tx = 0; tx < 5; tx++) {
        const x = 12 + tx * 56, y = 16 + ty * 44;
        g.fillStyle = '#333'; g.fillRect(x, y, 50, 38);
        for (let k = 0; k < 60; k++) { const v = ((seed * 31 + k * 17 + tx * 7 + ty * 13) * 2654435761 >>> 0) % 255; g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.fillRect(x + 3 + (k * 7) % 44, y + 3 + Math.floor(k / 6.3) * 3, 3, 2); }
      }
      amps();
      floor('#222', '#444', '#111');
      return;
    }
    // salle de concert par défaut
    grad('#120818', '#2a1030');
    stageLights(beat, beatF, acc, [acc, '#ffd400', '#2f8bff', '#2ee07a'], 0.09);
    banner('TOKIO HOTEL', acc, 40);
    amps();
    floor('#3a2716', '#5a3d22', '#24180d');
  }

  // queue d'une note longue (on doit garder la flèche appuyée jusqu'au bout)
  function drawTail(x, y1, y2, lane, w, active) {
    const top = Math.min(y1, y2), h = Math.abs(y2 - y1);
    if (h < 1) return;
    g.fillStyle = '#0b0b10'; g.fillRect(Math.round(x - w / 2 - 1), Math.round(top), w + 2, Math.round(h));
    g.globalAlpha = active ? 0.95 : 0.7;
    g.fillStyle = LANE_COLORS[lane]; g.fillRect(Math.round(x - w / 2), Math.round(top), w, Math.round(h));
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(Math.round(x - w / 2 + 2), Math.round(top), 2, Math.round(h));
    g.globalAlpha = 1;
    // bout arrondi
    g.fillStyle = LANE_COLORS[lane];
    const capY = y1 < y2 ? top : top + h;
    g.beginPath(); g.arc(x, capY, w / 2, 0, Math.PI * 2); g.fill();
  }
  function drawDuel(now, speed, acc) {
    const pnow = performance.now();
    g.fillStyle = '#07070b'; g.fillRect(296, 0, 184, 270);
    ['opp', 'me'].forEach((who) => {
      for (let l = 0; l < 4; l++) { g.fillStyle = who === 'me' ? 'rgba(255,255,255,.05)' : 'rgba(255,90,90,.05)'; g.fillRect(duelX(who, l) - DW / 2 + 1, 0, DW - 2, 240); }
      for (let l = 0; l < 4; l++) {
        const flash = pnow - (who === 'me' ? G.flashes[l] : G.oppFlash[l]) < 110;
        g.drawImage(arrowImg(l, flash ? 'flash' : 'receptor'), duelX(who, l) - 10, DTOP - 10, 20, 20);
      }
    });
    g.font = '11px VT323, monospace'; g.textAlign = 'center'; g.fillStyle = '#ff8a8a';
    g.fillText(t('gameRival').toUpperCase(), 342, 12);
    g.fillStyle = '#9fffc0'; g.fillText(t('gameYou'), 434, 12);
    for (const n of G.notes) {
      if (n.done && !n.holding) continue;
      const y = n.holding ? DTOP : DTOP + (n.time - now) * speed;
      if (y > 236) break;
      if (n.len) {
        const ye = DTOP + (n.time + n.len - now) * speed;
        drawTail(duelX(n.who, n.lane), Math.min(236, ye), y, n.lane, 7, n.holding);
      }
      if (y < -20 || n.holding) continue;
      g.drawImage(arrowImg(n.lane, 'note'), duelX(n.who, n.lane) - 10, y - 10, 20, 20);
    }
    G.sparks = G.sparks.filter((s) => pnow - s.at < 400);
    G.sparks.forEach((s) => {
      const k = (pnow - s.at) / 1000;
      g.fillStyle = s.c;
      g.fillRect(Math.round(duelX('me', s.lane) + s.vx * k * 0.6), Math.round(DTOP - s.vy * k * 0.5 + 120 * k * k), 2, 2);
    });
    // barre de vie : rouge = le rival, vert = toi ; les têtes se poussent
    const bx = 304, bw = 168, by = 248, share = G.energy / 100;
    g.fillStyle = '#000'; g.fillRect(bx - 1, by - 1, bw + 2, 9);
    g.fillStyle = '#d23a3a'; g.fillRect(bx, by, bw, 7);
    g.fillStyle = '#2ee07a'; g.fillRect(bx + bw * (1 - share), by, bw * share, 7);
    const mx = bx + bw * (1 - share);
    headIcon(G.opp, mx - 11, by + 3, 22, now);
    headIcon(G.member.id, mx + 11, by + 3, 22, now);
    g.font = '12px VT323, monospace'; g.textAlign = 'right'; g.fillStyle = '#fff';
    g.fillText(String(G.score).padStart(7, '0'), 474, 236);
    g.fillStyle = '#222'; g.fillRect(296, 268, 184, 2);
    g.fillStyle = acc; g.fillRect(296, 268, clamp(now / G.endTime, 0, 1) * 184, 2);
    g.textAlign = 'center';
    if (G.judge && pnow - G.judge.at < 600) {
      const k = (pnow - G.judge.at) / 600;
      g.globalAlpha = 1 - k * k;
      g.font = '20px VT323, monospace';
      g.fillStyle = '#000'; g.fillText(G.judge.text, 435, 151 - k * 8);
      g.fillStyle = G.judge.color; g.fillText(G.judge.text, 434, 150 - k * 8);
      g.globalAlpha = 1;
    }
    if (G.combo >= 5) {
      g.font = '26px VT323, monospace'; g.fillStyle = '#fff'; g.fillText(G.combo, 434, 112);
      g.font = '11px VT323, monospace'; g.fillStyle = '#aaa'; g.fillText('COMBO', 434, 128);
    }
    const beatF = now / G.spb;
    if (beatF < 0 && beatF >= -4) {
      const n = -Math.floor(beatF);
      const txt = n === 1 ? t('gameGo') : String(n - 1);
      g.font = '44px VT323, monospace';
      g.fillStyle = '#000'; g.fillText(txt, 390, 132);
      g.fillStyle = acc; g.fillText(txt, 388, 130);
    }
    // à qui de jouer ?
    const turnMe = Math.floor(Math.max(0, now) / (8 * G.spb)) % 2 === 1;
    if (beatF >= 0) {
      g.font = '12px VT323, monospace'; g.fillStyle = turnMe ? '#9fffc0' : '#ff8a8a';
      g.fillText(turnMe ? '▶ ' + t('gameYourTurn') : '◀ ' + t('gameRivalTurn'), 388, 222);
    }
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!G) return;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.imageSmoothingEnabled = false;
    const now = G.paused ? G.frozen : songTime();
    if (!G.paused) G.frozen = now;
    const spb = G.spb;
    const beatF = now / spb;
    const beat = Math.floor(beatF);
    const bob = beatF > -4 && ((beatF % 1) + 1) % 1 < 0.35 ? 1 : 0;
    const speed = { easy: 150, normal: 190, hard: 240 }[sel.diff];

    if (!G.paused && !G.over) {
      for (const n of G.notes) {
        if (n.time > now + 0.5) break;
        if (n.done) continue;
        if (n.who === 'opp') {
          // le rival joue ses flèches tout seul
          if (n.time <= now) { n.done = true; G.oppFlash[n.lane] = performance.now(); animate(G.st[G.opp], n.ev, n.time); if (n.len) { n.holding = true; G.oppHold[n.lane] = n; } }
        } else if (n.time < now - MISS_WIN) miss(n);
      }
      for (let l = 0; l < 4; l++) {
        const h = G.hold[l];
        if (h) {
          if (now >= h.time + h.len) holdDone(h, l);
          else { G.flashes[l] = performance.now(); if (now - G.st[G.member.id].last > 0.16) animate(G.st[G.member.id], h.ev, now); G.score += 1; }
        }
        const o = G.oppHold[l];
        if (o) {
          if (now >= o.time + o.len) { o.holding = false; G.oppHold[l] = null; }
          else { G.oppFlash[l] = performance.now(); if (now - G.st[G.opp].last > 0.16) animate(G.st[G.opp], o.ev, now); }
        }
      }
      // les autres membres jouent leur partie tout seuls (et on voit leurs mains bouger)
      MEMBERS.forEach((m) => {
        const list = G.partEvents[m.part];
        let i = G.idx[m.part];
        while (i < list.length && list[i].beat * spb <= now) {
          if (m.id !== G.member.id && !(G.duel && m.id === G.opp)) animate(G.st[m.id], list[i], list[i].beat * spb);
          i++;
        }
        G.idx[m.part] = i;
      });
      if (G.energy <= 0) finish(true);
      else if (now > G.endTime) finish(false);
    }

    /* fond de scène : une salle différente selon la chanson */
    const acc = accent();
    drawBackdrop(G.theme, now, beat, beatF, acc);

    const myI = MEMBERS.findIndex((m) => m.id === G.member.id);
    const cx = STAGE_X[myI] + 39;
    g.globalAlpha = 0.16; g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(cx - 6, 0); g.lineTo(cx + 6, 0); g.lineTo(cx + 40, 206); g.lineTo(cx - 40, 206); g.closePath(); g.fill();
    g.globalAlpha = 1;

    // le groupe (1 pixel du personnage = 1,5 pixel de la scène)
    MEMBERS.forEach((m, i) => {
      g.drawImage(renderMember(m.id, G.st[m.id], now, bob), STAGE_X[i], 105, SPR_W * 1.5, SPR_H * 1.5);
    });
    g.font = '16px VT323, monospace';
    g.fillStyle = acc;
    g.fillText('▼ ' + t('gameYou'), cx, 96 + bob);
    if (G.duel) {
      const ox = STAGE_X[MEMBERS.findIndex((m) => m.id === G.opp)] + 39;
      g.fillStyle = '#ff5a5a';
      g.fillText('▼ ' + t('gameRival'), ox, 96 + bob);
    }

    // public
    const hype = G.energy / 100;
    CROWD.forEach((p, i) => {
      const jump = (p.s < hype && (beat + i) % 2 === 0 && beatF >= 0) ? -3 : 0;
      const y = p.y + jump;
      g.fillStyle = p.c < 0.5 ? '#0c0a10' : '#151019';
      g.fillRect(p.x, y, 9, 9); g.fillRect(p.x - 1, y + 9, 11, 30);
      if (p.s < hype + 0.15) { g.fillRect(p.x - 3, y - 8 + (jump ? -2 : 0), 2, 12); g.fillRect(p.x + 10, y - 8 + (jump ? -2 : 0), 2, 12); }
      g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(p.x, y, 9, 1);
    });

    if (G.online) drawVsHud(now);
    if (G.duel) { drawDuel(now, speed, acc); return; }
    /* zone des flèches */
    g.fillStyle = '#07070b'; g.fillRect(296, 0, 184, 270);
    for (let l = 0; l < 4; l++) {
      g.fillStyle = 'rgba(255,255,255,.045)'; g.fillRect(LX + l * LW + 2, 0, LW - 4, 270);
    }
    g.fillStyle = '#222'; g.fillRect(304, 8, 166, 7);
    g.fillStyle = G.energy > 35 ? '#2ee07a' : '#ff5a5a'; g.fillRect(305, 9, Math.round(164 * hype), 5);
    g.font = '12px VT323, monospace'; g.textAlign = 'left'; g.fillStyle = '#bbb';
    g.fillText(t('gameCrowd'), 304, 22);
    g.textAlign = 'right'; g.fillStyle = '#fff';
    g.fillText(String(G.score).padStart(7, '0'), 472, 22);
    g.fillStyle = '#222'; g.fillRect(296, 268, 184, 2);
    g.fillStyle = acc; g.fillRect(296, 268, clamp(now / G.endTime, 0, 1) * 184, 2);

    const pnow = performance.now();
    for (let l = 0; l < 4; l++) {
      const x = LX + l * LW + LW / 2 - 17;
      const flash = pnow - G.flashes[l] < 110;
      g.drawImage(arrowImg(l, flash ? 'flash' : 'receptor'), x, HIT_Y - 17, 34, 34);
    }
    for (const n of G.notes) {
      if (n.done && !n.holding) continue;
      const y = n.holding ? HIT_Y : HIT_Y - (n.time - now) * speed;
      if (y < -30) break;
      if (n.len) {
        const ye = HIT_Y - (n.time + n.len - now) * speed;
        drawTail(LX + n.lane * LW + LW / 2, Math.max(-10, ye), y, n.lane, 10, n.holding);
      }
      if (y > 290) continue;
      if (!n.holding) g.drawImage(arrowImg(n.lane, 'note'), LX + n.lane * LW + LW / 2 - 17, y - 17, 34, 34);
    }
    G.sparks = G.sparks.filter((s) => pnow - s.at < 400);
    G.sparks.forEach((s) => {
      const k = (pnow - s.at) / 1000;
      g.fillStyle = s.c;
      g.fillRect(Math.round(LX + s.lane * LW + LW / 2 + s.vx * k), Math.round(HIT_Y + s.vy * k + 200 * k * k), 3, 3);
    });

    g.textAlign = 'center';
    if (G.judge && pnow - G.judge.at < 600) {
      const k = (pnow - G.judge.at) / 600;
      g.globalAlpha = 1 - k * k;
      g.font = '22px VT323, monospace';
      g.fillStyle = '#000'; g.fillText(G.judge.text, 387, 167 - k * 8);
      g.fillStyle = G.judge.color; g.fillText(G.judge.text, 386, 166 - k * 8);
      g.globalAlpha = 1;
    }
    if (G.combo >= 5) {
      g.font = '30px VT323, monospace'; g.fillStyle = '#fff';
      g.fillText(G.combo, 386, 120);
      g.font = '12px VT323, monospace'; g.fillStyle = '#aaa';
      g.fillText('COMBO', 386, 138);
    }
    if (beatF < 0 && beatF >= -4) {
      const n = -beat;
      const txt = n === 1 ? t('gameGo') : String(n - 1);
      g.font = '48px VT323, monospace';
      g.fillStyle = '#000'; g.fillText(txt, 388, 112);
      g.fillStyle = acc; g.fillText(txt, 386, 110);
    }
    if (beatF < 4) {
      g.globalAlpha = clamp((4 - beatF) / 2, 0, 1);
      g.font = '16px VT323, monospace'; g.fillStyle = '#fff';
      g.fillText('♪ ' + G.song.title, 148, 62);
      g.globalAlpha = 1;
    }
  }

  /* ---------------- commandes ---------------- */
  q('.game-play').addEventListener('click', startGame);
  if (/[?&]debug=1/.test(location.search)) window.__thGame = () => G; // tests uniquement
  pauseBtn.addEventListener('click', () => togglePause());
  stopBtn.addEventListener('click', backToMenu);
  window.addEventListener('keydown', (e) => {
    if (!G || panel.hidden || stageEl.hidden) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
      if (G.over) return;
      e.preventDefault(); e.stopPropagation(); togglePause(); return;
    }
    const lane = e.code in LANE_KEYS ? LANE_KEYS[e.code] : (e.key in LANE_KEYS ? LANE_KEYS[e.key] : undefined);
    if (lane === undefined || G.over || G.paused) return;
    e.preventDefault(); e.stopPropagation();
    if (!e.repeat) press(lane);
  }, true);
  window.addEventListener('keyup', (e) => {
    if (!G) return;
    const lane = e.code in LANE_KEYS ? LANE_KEYS[e.code] : (e.key in LANE_KEYS ? LANE_KEYS[e.key] : undefined);
    if (lane !== undefined) release(lane);
  }, true);
  panel.querySelectorAll('.game-pad').forEach((b) => {
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => b.addEventListener(ev, () => release(Number(b.dataset.lane))));
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (er) { /* rien */ } press(Number(b.dataset.lane)); });
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  document.addEventListener('tabshown', (e) => { if (e.detail !== 'jeu' && G && !G.over && !G.online) togglePause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.over) togglePause(true); });
})();
