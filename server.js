/* ==========================================================
   SERVEUR DU FAN CENTER
   Sert le site et garde le fil d'actu partagé entre tous les visiteurs.
   Aucun module à installer : il suffit de Node.

   Lancer :   node server.js
   Puis ouvrir http://localhost:8000
   (Autre port : PORT=3000 node server.js)
   ========================================================== */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8000;
// dossier des données : DATA_DIR (disque permanent chez l'hébergeur), sinon ./data
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, 'data');
// en ligne (PUBLIC=1) : les MP3 ne sont jamais servis (droits d'auteur), la musique passe par YouTube
const PUBLIC = process.env.PUBLIC === '1';
const DATA_FILE = path.join(DATA_DIR, 'posts.json');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');
const SOCIAL_FILE = path.join(DATA_DIR, 'social.json');
const ACCOUNTS_FILE = path.join(DATA_DIR, 'accounts.json'); // identifiants + mots de passe (chiffrés)
const STATS_FILE = path.join(DATA_DIR, 'stats.json');       // nombre de visites (visible seulement par la créatrice)
const MAX_VIDEO = 30 * 1024 * 1024;                           // vidéo / edit dans un post : 30 Mo max

const MAX_TEXT = 280;      // longueur max d'un post
const MAX_NAME = 24;       // longueur max d'un pseudo
const MAX_BIO = 300;       // longueur max d'une bio
const MAX_IMG = 700000;    // image d'un post, déjà réduite par le navigateur (~500 Ko)
const MAX_GIF = 4300000;   // GIF animé envoyé tel quel (~3 Mo)
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const VOICE_DIR = path.join(DATA_DIR, 'voice');   // messages vocaux du chat
const MAX_VOICE = 1024 * 1024;                     // 1 Mo max par vocal (≈ 1 à 2 minutes)
const VOICE_TYPES = { webm: 'audio/webm', ogg: 'audio/ogg', m4a: 'audio/mp4', mp3: 'audio/mpeg' };
function saveVoice(dataUrl) {
  if (typeof dataUrl !== 'string' || dataUrl.length > MAX_VOICE * 1.4) return null;
  const m = /^data:audio\/(webm|ogg|mp4|mpeg|aac|x-m4a)(?:;[^,;]*)*;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!m) return null;
  const buf = Buffer.from(m[2], 'base64');
  if (!buf.length || buf.length > MAX_VOICE) return null;
  const ext = { webm: 'webm', ogg: 'ogg', mp4: 'm4a', aac: 'm4a', 'x-m4a': 'm4a', mpeg: 'mp3' }[m[1]];
  const name = crypto.randomUUID() + '.' + ext;
  fs.mkdirSync(VOICE_DIR, { recursive: true });
  fs.writeFileSync(path.join(VOICE_DIR, name), buf);
  return name;
}
const dropVoice = (m) => { if (m && m.voice) fs.unlink(path.join(VOICE_DIR, m.voice), () => {}); };
// clé de modération : variable ADMIN_KEY, sinon créée une fois et gardée dans data/admin.key
let ADMIN_KEY = process.env.ADMIN_KEY || '';
if (!ADMIN_KEY) {
  try { ADMIN_KEY = fs.readFileSync(path.join(DATA_DIR, 'admin.key'), 'utf8').trim(); } catch (e) { /* pas encore */ }
  if (!ADMIN_KEY) {
    ADMIN_KEY = crypto.randomBytes(9).toString('base64url');
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(path.join(DATA_DIR, 'admin.key'), ADMIN_KEY);
  }
}

/* ---------- vérification automatique d'un post signalé ---------- */
// mots qui entraînent la suppression immédiate (insultes graves, haine, menaces). Liste à compléter.
const BANNED = [
  'connard', 'connasse', 'salope', 'pute', 'encule', 'enculé', 'nique ta', 'ntm', 'fdp', 'fils de pute', 'pd', 'tapette',
  'negro', 'bougnoule', 'youpin', 'bitch', 'whore', 'slut', 'faggot', 'nigger', 'nigga', 'retard', 'kys', 'kill yourself',
  'suicide-toi', 'va te suicider', 'crève', 'creve', 'je vais te tuer', 'hurensohn', 'fotze', 'schlampe', 'puta', 'maricón', 'gilipollas'
];
const normalize = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[0@]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/\$/g, 's');
const BANNED_RE = new RegExp('(^|[^a-z])(' + BANNED.map((w) => normalize(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?=$|[^a-z])');
function autoCheck(p) {
  const txt = normalize(p.text);
  if (BANNED_RE.test(txt)) return { remove: true, why: 'mots interdits' };
  const links = (p.text.match(/https?:\/\//g) || []).length;
  if (links >= 4) return { remove: true, why: 'spam de liens' };
  if (/(.)\1{14,}/.test(txt)) return { remove: true, why: 'spam' };
  return { remove: false };
}
const REPORTS_TO_HIDE = 3; // à partir de 3 signalements, le post est masqué en attendant la modération

function removePost(p) {
  const gone = posts.filter((q) => q.id === p.id || q.repostOf === p.id || q.replyTo === p.id);
  posts = posts.filter((q) => !gone.includes(q));
  gone.forEach((q) => { if (q.image) fs.unlink(path.join(UPLOAD_DIR, q.image), () => {}); });
}

/* ---------- images des posts : vérifiées puis enregistrées dans data/uploads ---------- */
function saveImage(dataUrl) {
  const m = /^data:image\/(jpeg|png|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
  if (!m || dataUrl.length > (m[1] === 'gif' ? MAX_GIF : MAX_IMG)) return null;
  const buf = Buffer.from(m[2], 'base64');
  // on vérifie le vrai contenu du fichier (pas seulement son nom) : seules de vraies images passent
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8;
  const isPng = buf.slice(0, 4).toString('hex') === '89504e47';
  const isWebp = buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP';
  const isGif = /^GIF8[79]a$/.test(buf.slice(0, 6).toString());
  if (!(isJpg || isPng || isWebp || isGif)) return null;
  const name = crypto.randomUUID() + (isJpg ? '.jpg' : isPng ? '.png' : isWebp ? '.webp' : '.gif');
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.writeFileSync(path.join(UPLOAD_DIR, name), buf);
  return name;
}
const MAX_AVATAR = 90000;  // photo de profil déjà réduite par le navigateur (~60 Ko)
const MAX_BANNER = 520000; // bannière du profil (1200 × 400, déjà réduite par le navigateur)
const STORY_TIME = 24 * 3600 * 1000; // une story reste en haut du fil 24 h (elle n'est jamais effacée)
const STORY_BGS = ['pink', 'violet', 'black', 'blue', 'sunset', 'mint'];
// profil envoyé avec le fil : sans la bannière (trop lourde), elle vient avec la page de profil
const pubProf = (p) => { if (!p) return p; const { banner, highlights, ...rest } = p; return Object.assign(rest, { hasBanner: !!banner }); };

/* ---------- stockage ---------- */
let posts = [];
try { posts = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (e) { posts = []; }
if (!Array.isArray(posts)) posts = [];

// profils : { uid: { name, bio, avatar, at } }
let profiles = {};
try { profiles = JSON.parse(fs.readFileSync(PROFILES_FILE, 'utf8')); } catch (e) { profiles = {}; }
if (!profiles || typeof profiles !== 'object' || Array.isArray(profiles)) profiles = {};

function writeJSON(file, value) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(value));
  fs.renameSync(tmp, file);
}
// abonnements, amis, demandes d'ami, messages du chat
let social = {};
try { social = JSON.parse(fs.readFileSync(SOCIAL_FILE, 'utf8')); } catch (e) { social = {}; }
if (!social || typeof social !== 'object') social = {};
['follows', 'friends', 'requests', 'messages', 'blocks', 'bans'].forEach((k) => { if (!Array.isArray(social[k])) social[k] = []; });
// stories « à la une » d'un fan, avec les posts partagés dedans
function highlightsOf(uid, clientId) {
  const prof = profiles[uid];
  if (!prof || !Array.isArray(prof.highlights)) return [];
  return prof.highlights.map((h) => {
    const stories = h.items.map((id) => posts.find((p) => p.id === id && p.story && (!p.hidden || p.clientId === clientId))).filter(Boolean).map((p) => publicPost(p, clientId));
    const quoted = {};
    stories.forEach((p) => { if (p.quoteOf) { const q = posts.find((x) => x.id === p.quoteOf); if (q) quoted[q.id] = publicPost(q, clientId); } });
    return { id: h.id, title: h.title, stories, quoted };
  }).filter((h) => h.stories.length);
}
// duels en cours (en mémoire : ils durent quelques minutes)
const duels = new Map();
function duelView(d, me) {
  const oppU = d.from === me ? d.to : d.from;
  return { id: d.id, song: d.song, diff: d.diff, state: d.state, startAt: d.startAt, mine: d.from === me,
    opp: { uid: oppU, name: (profiles[oppU] && profiles[oppU].name) || 'Fan' } };
}
// fans bannis par la créatrice : plus le droit d'écrire, et leurs posts disparaissent pour tout le monde
const isBanned = (uid) => social.bans.some((b) => b.uid === uid);
if (!social.readAt || typeof social.readAt !== 'object') social.readAt = {};

// comptes : identifiant (en minuscules) -> { clientId, salt, hash, at }
// le mot de passe n'est jamais enregistré tel quel : seulement une empreinte « scrypt » salée
let accounts = {};
try { accounts = JSON.parse(fs.readFileSync(ACCOUNTS_FILE, 'utf8')); } catch (e) { accounts = {}; }
if (!accounts || typeof accounts !== 'object' || Array.isArray(accounts)) accounts = {};

let stats = {};
try { stats = JSON.parse(fs.readFileSync(STATS_FILE, 'utf8')); } catch (e) { stats = {}; }
if (!stats || typeof stats !== 'object') stats = {};
stats.visits = Number(stats.visits) || 0;
if (!stats.visitors || typeof stats.visitors !== 'object') stats.visitors = {};
if (!stats.days || typeof stats.days !== 'object') stats.days = {};

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { writeJSON(DATA_FILE, posts); writeJSON(PROFILES_FILE, profiles); writeJSON(SOCIAL_FILE, social); writeJSON(ACCOUNTS_FILE, accounts); writeJSON(STATS_FILE, stats); }, 200);
}

// la créatrice du site : son identifiant public, enregistré une fois via la modération (badge vérifié)
const CREATOR_FILE = path.join(DATA_DIR, 'creator.json');
let CREATOR = '';
try { CREATOR = JSON.parse(fs.readFileSync(CREATOR_FILE, 'utf8')).uid || ''; } catch (e) { CREATOR = ''; }

// identifiant public d'un visiteur : dérivé de son identifiant secret, sans pouvoir remonter à lui
const uidOf = (clientId) => crypto.createHash('sha256').update('thfc:' + clientId).digest('hex').slice(0, 16);

/* ---------- petite protection anti-spam : 1 post toutes les 5 s par visiteur ---------- */
const lastPost = new Map();

/* ---------- ce qu'on renvoie au navigateur (jamais les identifiants des autres) ---------- */
function publicPost(p, clientId) {
  const reposts = posts.filter((q) => q.repostOf === p.id);
  return {
    id: p.id,
    uid: uidOf(p.clientId),
    // le pseudo affiché suit toujours le pseudo actuel du profil (s'il a été changé après le post)
    author: (profiles[uidOf(p.clientId)] && profiles[uidOf(p.clientId)].name) || p.author,
    text: p.text,
    at: p.at,
    repostOf: p.repostOf || null,
    replyTo: p.replyTo || null,
    quoteOf: p.quoteOf || null,
    replies: posts.filter((q) => q.replyTo === p.id).length,
    quotes: posts.filter((q) => q.quoteOf === p.id).length,
    likes: p.likes.length,
    liked: !!clientId && p.likes.includes(clientId),
    dislikes: (p.dislikes || []).length,
    disliked: !!clientId && (p.dislikes || []).includes(clientId),
    shares: (p.shares || []).length,
    // une image n'est visible par tous qu'une fois vérifiée par la modération (son auteur la voit tout de suite)
    image: p.image && (p.imageStatus !== 'pending' || p.clientId === clientId) ? '/api/img/' + p.image : null,
    imagePending: !!p.image && p.imageStatus === 'pending',
    hidden: !!p.hidden,
    reportedByMe: !!clientId && (p.reports || []).some((r) => r.c === clientId),
    favs: (p.favs || []).length,
    faved: !!clientId && (p.favs || []).includes(clientId),
    reposts: reposts.length,
    reposted: !!clientId && reposts.some((q) => q.clientId === clientId),
    mine: !!clientId && p.clientId === clientId,
    story: !!p.story,
    bg: p.bg || null,
    parentReply: p.parentReply || null
  };
}

const clean = (s, max) => String(s || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
const validClient = (c) => typeof c === 'string' && /^[\w-]{8,64}$/.test(c);

/* ---------- API ---------- */
function api(req, res, url) {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(obj));
  };
  const parts = url.pathname.split('/').filter(Boolean); // ['api','posts',':id','like']
  const clientId = url.searchParams.get('client');

  // stories des dernières 24 h (regroupées par fan)
  if (req.method === 'GET' && parts[2] === 'stories') {
    const meU = validClient(clientId) ? uidOf(clientId) : null;
    const cut = new Set(meU ? social.blocks.filter((b) => b[0] === meU || b[1] === meU).map((b) => (b[0] === meU ? b[1] : b[0])) : []);
    const since = Date.now() - STORY_TIME;
    const list = posts.filter((p) => p.story && p.at > since && (!p.hidden || p.clientId === clientId) && !cut.has(uidOf(p.clientId)) && !isBanned(uidOf(p.clientId)))
      .sort((a, b) => a.at - b.at).map((p) => publicPost(p, clientId));
    const quoted = {};
    list.forEach((p) => { if (p.quoteOf) { const q = posts.find((x) => x.id === p.quoteOf); if (q) quoted[q.id] = publicPost(q, clientId); } });
    const prof = {};
    list.concat(Object.values(quoted)).forEach((p) => { if (profiles[p.uid]) prof[p.uid] = pubProf(profiles[p.uid]); });
    return send(200, { stories: list, quoted, profiles: prof, me: meU });
  }
  if (req.method === 'GET' && parts.length === 2) {
    // posts masqués (signalés, en attente de vérification) : seul leur auteur les voit encore
    // + les fans que j'ai bloqués (ou qui m'ont bloqué) disparaissent de mon fil
    const meU = validClient(clientId) ? uidOf(clientId) : null;
    const cut = new Set(meU ? social.blocks.filter((b) => b[0] === meU || b[1] === meU).map((b) => (b[0] === meU ? b[1] : b[0])) : []);
    const visible = (p) => (!p.hidden || p.clientId === clientId) && !(cut.size && cut.has(uidOf(p.clientId))) && !isBanned(uidOf(p.clientId));
    const top = posts.filter((p) => !p.replyTo && !p.story && visible(p)).sort((a, b) => b.at - a.at).slice(0, 300);
    // posts republiés ou cités (même si ce sont des réponses ou des posts plus anciens)
    const inTop = new Set(top.map((p) => p.id));
    const targets = new Set();
    top.forEach((p) => { if (p.repostOf) targets.add(p.repostOf); if (p.quoteOf) targets.add(p.quoteOf); });
    const extra = posts.filter((p) => targets.has(p.id) && !inTop.has(p.id));
    const shown = top.concat(extra);
    const ids = new Set(shown.map((p) => p.id));
    const replies = posts.filter((p) => p.replyTo && ids.has(p.replyTo) && !inTop.has(p.id) && !targets.has(p.id) && visible(p));
    const list = shown.concat(replies).map((p) => publicPost(p, clientId));
    // profils des auteurs affichés (+ le mien)
    const me = validClient(clientId) ? uidOf(clientId) : null;
    const prof = {};
    list.forEach((p) => { if (profiles[p.uid]) prof[p.uid] = pubProf(profiles[p.uid]); });
    if (me && profiles[me]) prof[me] = pubProf(profiles[me]);
    return send(200, { posts: list, profiles: prof, me, creator: CREATOR || null });
  }

  let body = '';
  req.on('data', (c) => { body += c; if (body.length > 4500000) req.destroy(); });
  req.on('end', () => {
    let data = {};
    try { data = JSON.parse(body || '{}'); } catch (e) { return send(400, { error: 'JSON invalide' }); }
    if (!validClient(data.clientId)) return send(400, { error: 'Visiteur inconnu' });
    // poster, liker, republier… : il faut être inscrit (pseudo + mot de passe)
    if (req.method === 'POST' && !accountOf(data.clientId)) return send(401, { error: 'needAccount' });
    if (req.method !== 'GET' && isBanned(uidOf(data.clientId))) return send(403, { error: 'banned' });

    // modifier son profil (pseudo, bio, photo)
    if (req.method === 'PUT' && parts[1] === 'profile') {
      const uid = uidOf(data.clientId);
      const cur = profiles[uid] || {};
      const next = {
        name: clean(data.name !== undefined ? data.name : cur.name, MAX_NAME),
        bio: clean(data.bio !== undefined ? data.bio : cur.bio, MAX_BIO),
        avatar: cur.avatar || null,
        banner: cur.banner || null,
        at: Date.now()
      };
      if (cur.since) next.since = cur.since;
      if (Array.isArray(cur.highlights)) next.highlights = cur.highlights;
      if (data.banner === null) next.banner = null;
      else if (data.banner !== undefined) {
        if (typeof data.banner !== 'string' || data.banner.length > MAX_BANNER ||
            !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data.banner)) {
          return send(400, { error: 'Bannière non valide ou trop lourde.' });
        }
        next.banner = data.banner;
      }
      if (data.avatar === null) next.avatar = null;
      else if (data.avatar !== undefined) {
        if (typeof data.avatar !== 'string' || data.avatar.length > MAX_AVATAR ||
            !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data.avatar)) {
          return send(400, { error: 'Photo non valide ou trop lourde.' });
        }
        next.avatar = data.avatar;
      }
      profiles[uid] = next;
      save();
      return send(200, { me: uid, profile: pubProf(next) });
    }

    // nouveau post ou repost
    if (req.method === 'POST' && parts.length === 2) {
      const now = Date.now();
      const author = clean(data.author, MAX_NAME) || 'Fan anonyme';
      let p;
      if (data.repostOf) {
        const orig = posts.find((q) => q.id === data.repostOf);
        if (!orig) return send(404, { error: 'Post introuvable' });
        const target = orig.repostOf ? orig.repostOf : orig.id; // on reposte toujours l'original
        const existing = posts.find((q) => q.repostOf === target && q.clientId === data.clientId);
        if (existing) { // déjà reposté : on annule le repost
          posts = posts.filter((q) => q !== existing);
          save();
          return send(200, { removed: true });
        }
        p = { id: crypto.randomUUID(), author, text: '', at: now, repostOf: target, likes: [], clientId: data.clientId };
      } else {
        const text = clean(data.text, MAX_TEXT);
        const hasImg = !!data.image && !data.replyTo;
        const isStory = data.story === true && !data.replyTo;
        if (!text && !hasImg && !(data.video && !data.replyTo) && !(isStory && data.quoteOf)) return send(400, { error: 'Le post est vide.' });
        // réponse (commentaire) : toujours rattachée au post d'origine
        let replyTo = null;
        if (data.replyTo) {
          const parent = posts.find((q) => q.id === data.replyTo);
          if (!parent || parent.repostOf) return send(404, { error: 'Post introuvable' });
          replyTo = parent.replyTo || parent.id;
        }
        // réponse à un commentaire (les gens discutent entre eux sous un post)
        let parentReply = null;
        if (replyTo && data.replyToComment) {
          const c = posts.find((q) => q.id === data.replyToComment && q.replyTo === replyTo);
          if (c) parentReply = c.id;
        }
        if (now - (lastPost.get(data.clientId) || 0) < 3000) return send(429, { error: 'Attends quelques secondes avant de poster à nouveau.' });
        lastPost.set(data.clientId, now);
        // citation : on republie un post avec son propre commentaire
        let quoteOf = null;
        if (data.quoteOf && !replyTo) {
          const q = posts.find((x) => x.id === data.quoteOf);
          if (!q) return send(404, { error: 'Post introuvable' });
          quoteOf = q.repostOf || q.id;
        }
        let image = null;
        // vidéo / edit envoyé juste avant par /api/upload : même vérification par la modération qu'une image
        if (data.video !== undefined && !data.replyTo) {
          const v = String(data.video || '');
          if (!/^[0-9a-f-]{36}\.(mp4|webm|mov)$/.test(v) || videoOwner.get(v) !== data.clientId || !fs.existsSync(path.join(UPLOAD_DIR, v))) return send(400, { error: 'Vidéo introuvable, renvoie-la.' });
          videoOwner.delete(v);
          image = v;
        }
        if (hasImg) {
          image = saveImage(data.image);
          if (!image) return send(400, { error: 'Image non valide ou trop lourde.' });
        }
        p = { id: crypto.randomUUID(), author, text, at: now, repostOf: null, replyTo, quoteOf, image, imageStatus: image ? 'pending' : null, likes: [], clientId: data.clientId };
        if (parentReply) p.parentReply = parentReply;
        if (isStory) { p.story = true; p.bg = STORY_BGS.includes(data.bg) ? data.bg : 'pink'; }
      }
      posts.push(p);
      // le pseudo du profil suit celui utilisé pour poster
      const uid = uidOf(data.clientId);
      profiles[uid] = Object.assign({ bio: '', avatar: null }, profiles[uid], { name: author, at: now });
      save();
      return send(201, { post: publicPost(p, data.clientId) });
    }

    const p = posts.find((q) => q.id === parts[2]);
    if (!p) return send(404, { error: 'Post introuvable' });

    // like / unlike et « pas aimer » : on ne peut pas faire les deux à la fois
    if (req.method === 'POST' && (parts[3] === 'like' || parts[3] === 'dislike')) {
      if (!Array.isArray(p.dislikes)) p.dislikes = [];
      const mine = parts[3] === 'like' ? p.likes : p.dislikes;
      const other = parts[3] === 'like' ? p.dislikes : p.likes;
      const i = mine.indexOf(data.clientId);
      if (i >= 0) mine.splice(i, 1);
      else {
        mine.push(data.clientId);
        const j = other.indexOf(data.clientId);
        if (j >= 0) other.splice(j, 1);
      }
      save();
      return send(200, { post: publicPost(p, data.clientId) });
    }

    // favoris : chacun garde les posts qu'il veut retrouver
    if (req.method === 'POST' && parts[3] === 'fav') {
      if (!Array.isArray(p.favs)) p.favs = [];
      const i = p.favs.indexOf(data.clientId);
      if (i >= 0) p.favs.splice(i, 1); else p.favs.push(data.clientId);
      save();
      return send(200, { post: publicPost(p, data.clientId) });
    }

    // partage : compté une fois par visiteur
    if (req.method === 'POST' && parts[3] === 'share') {
      if (!Array.isArray(p.shares)) p.shares = [];
      if (!p.shares.includes(data.clientId)) { p.shares.push(data.clientId); save(); }
      return send(200, { post: publicPost(p, data.clientId) });
    }

    // suppression de son propre post (et de ses reposts)
    if (req.method === 'DELETE' && parts.length === 3) {
      if (p.clientId !== data.clientId) return send(403, { error: "Ce n'est pas ton post." });
      removePost(p);
      save();
      return send(200, { removed: true });
    }

    // signaler un post : il est revérifié tout de suite par le système
    if (req.method === 'POST' && parts[3] === 'report') {
      if (p.clientId === data.clientId) return send(400, { error: 'Tu ne peux pas signaler ton propre post.' });
      if (!Array.isArray(p.reports)) p.reports = [];
      if (!p.reports.some((r) => r.c === data.clientId)) {
        p.reports.push({ c: data.clientId, reason: clean(data.reason, 40) || 'autre', at: Date.now() });
      }
      const verdict = autoCheck(p);
      if (verdict.remove) {
        removePost(p);
        save();
        console.log('[modération] post supprimé automatiquement (' + verdict.why + ') : ' + p.id);
        return send(200, { result: 'removed' });
      }
      if (p.reports.length >= REPORTS_TO_HIDE && !p.reviewed) p.hidden = true;
      p.reviewed = false;
      save();
      return send(200, { result: p.hidden ? 'hidden' : 'kept' });
    }

    send(404, { error: 'Inconnu' });
  });
}


/* ==========================================================
   ABONNEMENTS, AMIS ET CHAT
   ========================================================== */
const MAX_MSG = 500;
const lastMsg = new Map();
const validUid = (u) => typeof u === 'string' && /^[0-9a-f]{16}$/.test(u);
const uidExists = (u) => !!profiles[u] || posts.some((p) => uidOf(p.clientId) === u);
const pairKey = (a, b) => (a < b ? a + ':' + b : b + ':' + a);
const isFriend = (a, b) => social.friends.some((f) => pairKey(f[0], f[1]) === pairKey(a, b));
const blocked = (a, b) => social.blocks.some((x) => x[0] === a && x[1] === b);       // a a bloqué b
const anyBlock = (a, b) => blocked(a, b) || blocked(b, a);
const follows = (a, b) => social.follows.some((f) => f[0] === a && f[1] === b);
function relation(me, other) {
  if (anyBlock(me, other)) return 'blocked';
  if (isFriend(me, other)) return 'friends';
  if (social.requests.some((r) => r[0] === me && r[1] === other)) return 'sent';
  if (social.requests.some((r) => r[0] === other && r[1] === me)) return 'received';
  return 'none';
}
function card(uid) {
  const p = profiles[uid] || {};
  let name = p.name;
  if (!name) { const last = posts.filter((q) => uidOf(q.clientId) === uid).pop(); name = last ? last.author : 'Fan'; }
  return { uid, name, avatar: p.avatar || null, creator: !!CREATOR && uid === CREATOR };
}

function socialApi(req, res, url) {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(obj));
  };
  const parts = url.pathname.split('/').filter(Boolean); // ['api','social','profile',':uid']

  const handle = (clientId, data) => {
    if (!validClient(clientId)) return send(400, { error: 'Visiteur inconnu' });
    const me = uidOf(clientId);
    const what = parts[2], other = parts[3];
    if (other !== undefined && !validUid(other)) return send(404, { error: 'Fan introuvable' });

    // --- profil complet d'un fan : stats, abonnement, amitié ---
    if (req.method === 'GET' && what === 'profile' && other) {
      const theirs = posts.filter((p) => uidOf(p.clientId) === other && !p.repostOf && !p.replyTo);
      return send(200, {
        uid: other, me,
        posts: theirs.length,
        likes: theirs.reduce((n, p) => n + p.likes.length, 0),
        followers: social.follows.filter((f) => f[1] === other).length,
        following: social.follows.filter((f) => f[0] === other).length,
        friends: social.friends.filter((f) => f[0] === other || f[1] === other).length,
        creator: !!CREATOR && other === CREATOR,
        blocked: blocked(me, other),
        iFollow: follows(me, other),
        relation: other === me ? 'me' : relation(me, other),
        banner: (profiles[other] && profiles[other].banner) || null,
        banned: isBanned(other),
        highlights: blocked(other, me) || isBanned(other) ? [] : highlightsOf(other, clientId),
        hasStory: !isBanned(other) && posts.some((p) => p.story && uidOf(p.clientId) === other && !p.hidden && Date.now() - p.at < STORY_TIME),
        // page de profil complète : depuis quand, tous ses posts, ses amis
        since: Math.min(...[profiles[other] && profiles[other].since, ...Object.values(accounts).filter((a) => uidOf(a.clientId) === other).map((a) => a.at), ...posts.filter((p) => uidOf(p.clientId) === other).map((p) => p.at)].filter(Boolean), Date.now()),
        postsList: blocked(other, me) || isBanned(other) ? [] : theirs.filter((p) => !p.story).slice().sort((a, b) => b.at - a.at).slice(0, 90).map((p) => publicPost(p, clientId)).filter((p) => !p.hidden),
        friendsList: social.friends.filter((f) => f[0] === other || f[1] === other).map((f) => (f[0] === other ? f[1] : f[0]))
          .filter((u) => !anyBlock(me, u)).slice(0, 30).map(card)
      });
    }

    // --- bloquer / débloquer un fan : on ne se voit plus, plus d'abonnement, d'amitié ni de messages ---
    if (req.method === 'POST' && what === 'block' && other) {
      if (other === me) return send(400, { error: 'Impossible.' });
      if (!uidExists(other)) return send(404, { error: 'Fan introuvable' });
      const was = blocked(me, other);
      if (was) social.blocks = social.blocks.filter((x) => !(x[0] === me && x[1] === other));
      else {
        social.blocks.push([me, other]);
        const pair = (a, b) => pairKey(a, b) === pairKey(me, other);
        social.follows = social.follows.filter((f) => !pair(f[0], f[1]));
        social.friends = social.friends.filter((f) => !pair(f[0], f[1]));
        social.requests = social.requests.filter((r) => !pair(r[0], r[1]));
      }
      save();
      return send(200, { blocked: !was });
    }

    // --- supprimer toutes mes données (posts, profil, amis, messages, j'aime…) ---
    if (req.method === 'POST' && what === 'erase' && !other) {
      posts.filter((p) => p.clientId === clientId).forEach(removePost);
      posts.forEach((p) => {
        ['likes', 'dislikes', 'favs', 'shares'].forEach((k) => { if (Array.isArray(p[k])) p[k] = p[k].filter((c) => c !== clientId); });
        if (Array.isArray(p.reports)) p.reports = p.reports.filter((r) => r.c !== clientId);
      });
      delete profiles[me];
      Object.keys(accounts).forEach((u) => { if (accounts[u].clientId === clientId) delete accounts[u]; });
      const mine = (a, b) => a === me || b === me;
      ['follows', 'friends', 'requests', 'blocks'].forEach((k) => { social[k] = social[k].filter((x) => !mine(x[0], x[1])); });
      social.messages.filter((m) => mine(m.from, m.to)).forEach(dropVoice);
      social.messages = social.messages.filter((m) => !mine(m.from, m.to));
      delete social.readAt[me];
      Object.values(social.readAt).forEach((r) => { if (r) delete r[me]; });
      if (CREATOR === me) { CREATOR = ''; writeJSON(CREATOR_FILE, { uid: '' }); }
      save();
      return send(200, { erased: true });
    }

    // --- s'abonner / se désabonner ---
    if (req.method === 'POST' && what === 'follow' && other) {
      if (other === me) return send(400, { error: 'Tu ne peux pas t’abonner à toi-même.' });
      if (anyBlock(me, other)) return send(403, { error: 'Action impossible.' });
      if (!uidExists(other)) return send(404, { error: 'Fan introuvable' });
      const i = social.follows.findIndex((f) => f[0] === me && f[1] === other);
      if (i >= 0) social.follows.splice(i, 1); else social.follows.push([me, other]);
      save();
      return send(200, { iFollow: i < 0 });
    }

    // --- amis : demander, annuler, accepter, refuser, enlever ---
    if (req.method === 'POST' && what === 'friend' && other) {
      if (other === me) return send(400, { error: 'Impossible.' });
      if (anyBlock(me, other)) return send(403, { error: 'Action impossible.' });
      if (!uidExists(other)) return send(404, { error: 'Fan introuvable' });
      const rel = relation(me, other);
      const dropReq = (from, to) => { social.requests = social.requests.filter((r) => !(r[0] === from && r[1] === to)); };
      switch (data.action) {
        case 'request': if (rel === 'none') social.requests.push([me, other]); break;
        case 'cancel': dropReq(me, other); break;
        case 'accept':
          if (rel === 'received') { dropReq(other, me); social.friends.push([me, other]); }
          break;
        case 'decline': dropReq(other, me); break;
        case 'remove': social.friends = social.friends.filter((f) => pairKey(f[0], f[1]) !== pairKey(me, other)); break;
        default: return send(400, { error: 'Action inconnue' });
      }
      save();
      return send(200, { relation: relation(me, other) });
    }

    // --- duels en ligne entre amis (jeu TH Rock Stage) : invitation, départ synchronisé, scores en direct ---
    if (what === 'duels' && req.method === 'GET') {
      const now = Date.now();
      for (const [id, d] of duels) if (now - d.at > 30 * 60 * 1000) duels.delete(id);
      const id = url.searchParams.get('id');
      if (id) {
        const d = duels.get(id);
        if (!d || (d.from !== me && d.to !== me)) return send(404, { error: 'Duel introuvable' });
        const oppU = d.from === me ? d.to : d.from;
        return send(200, { duel: duelView(d, me), opp: d.stats[oppU] || null, serverNow: now });
      }
      const list = [...duels.values()].filter((d) => (d.to === me || d.from === me) && (d.state === 'pending' || d.state === 'ready'));
      return send(200, { duels: list.map((d) => duelView(d, me)), serverNow: now });
    }
    if (what === 'duel' && other && req.method === 'POST') {
      const now = Date.now();
      if (data.action === 'invite') {
        if (!isFriend(me, other)) return send(403, { error: 'notFriend' });
        if (!/^[a-z0-9-]{2,40}$/.test(String(data.song || ''))) return send(400, { error: 'Chanson inconnue' });
        // une seule invitation en cours entre deux personnes
        for (const [k, d] of duels) if (d.state === 'pending' && ((d.from === me && d.to === other) || (d.from === other && d.to === me))) duels.delete(k);
        const d = { id: crypto.randomUUID(), from: me, to: other, song: String(data.song), diff: ['easy', 'normal', 'hard'].includes(data.diff) ? data.diff : 'normal', state: 'pending', at: now, startAt: 0, stats: {} };
        duels.set(d.id, d);
        return send(201, { duel: duelView(d, me), serverNow: now });
      }
      const d = duels.get(String(data.id || ''));
      if (!d || (d.from !== me && d.to !== me) || (other !== d.from && other !== d.to)) return send(404, { error: 'Duel introuvable' });
      if (data.action === 'accept' && d.to === me && d.state === 'pending') { d.state = 'ready'; d.startAt = now + 7000; d.at = now; }
      else if (data.action === 'decline' || data.action === 'cancel') { d.state = 'closed'; }
      else if (data.action === 'score') {
        d.stats[me] = { score: Math.max(0, Math.round(Number(data.score) || 0)), combo: Math.round(Number(data.combo) || 0), energy: Math.round(Number(data.energy) || 0),
          acc: Math.round(Number(data.acc) || 0), done: !!data.done, failed: !!data.failed, member: String(data.member || '').slice(0, 10), at: now };
      }
      return send(200, { duel: duelView(d, me), serverNow: now });
    }

    // --- stories à la une (comme sur TikTok / Instagram) ---
    if (what === 'mystories' && req.method === 'GET') {
      const mine = posts.filter((p) => p.story && p.clientId === clientId).sort((a, b) => b.at - a.at).slice(0, 200).map((p) => publicPost(p, clientId));
      const quoted = {};
      mine.forEach((p) => { if (p.quoteOf) { const q = posts.find((x) => x.id === p.quoteOf); if (q) quoted[q.id] = publicPost(q, clientId); } });
      return send(200, { stories: mine, quoted });
    }
    if (what === 'highlight' && req.method === 'POST') {
      const prof = profiles[me] || (profiles[me] = { name: '', bio: '', avatar: null, at: Date.now() });
      if (!Array.isArray(prof.highlights)) prof.highlights = [];
      const myStory = (id) => posts.some((p) => p.id === id && p.story && p.clientId === clientId);
      if (data.action === 'create') {
        const ids = (Array.isArray(data.stories) ? data.stories : []).map(String).filter(myStory).slice(0, 50);
        if (!ids.length) return send(400, { error: 'Choisis au moins une story.' });
        if (prof.highlights.length >= 20) return send(400, { error: '20 « à la une » maximum.' });
        prof.highlights.push({ id: crypto.randomUUID(), title: clean(data.title || '', 20) || '★', items: ids, at: Date.now() });
      } else {
        const h = prof.highlights.find((x) => x.id === data.id);
        if (!h) return send(404, { error: 'Introuvable' });
        if (data.action === 'delete') prof.highlights = prof.highlights.filter((x) => x !== h);
        else if (data.action === 'rename') h.title = clean(data.title || '', 20) || h.title;
        else if (data.action === 'add') { const ids = (Array.isArray(data.stories) ? data.stories : []).map(String).filter(myStory); h.items = [...new Set(h.items.concat(ids))].slice(0, 50); }
        else if (data.action === 'removeItem') h.items = h.items.filter((x) => x !== String(data.story));
      }
      save();
      return send(200, { highlights: highlightsOf(me, clientId) });
    }

    // --- bannir / débannir un fan : réservé à la créatrice de l'app ---
    if (what === 'ban') {
      if (!CREATOR || me !== CREATOR) return send(403, { error: 'Réservé à la créatrice.' });
      if (req.method === 'GET' && !other) {
        return send(200, { bans: social.bans.slice().sort((a, b) => b.at - a.at).map((b) => Object.assign(card(b.uid), { at: b.at, reason: b.reason || '' })) });
      }
      if (req.method === 'POST' && other) {
        if (other === me) return send(400, { error: 'Impossible.' });
        social.bans = social.bans.filter((b) => b.uid !== other);
        if (data.action === 'ban') {
          social.bans.push({ uid: other, at: Date.now(), reason: clean(data.reason || '', 200) });
          // plus d'amitié, de demandes ni d'abonnements avec la créatrice
          social.friends = social.friends.filter((f) => !(f.includes(other) && f.includes(me)));
        }
        save();
        return send(200, { banned: isBanned(other) });
      }
    }

    // --- activité : réponses, mentions, citations, reposts et stories de mes posts ---
    if (what === 'activity' && !other) {
      if (!social.activityRead || typeof social.activityRead !== 'object') social.activityRead = {};
      if (req.method === 'POST') { social.activityRead[me] = Date.now(); save(); return send(200, { ok: true }); }
      const mineIds = new Set(posts.filter((p) => p.clientId === clientId).map((p) => p.id));
      const names = new Set();
      if (profiles[me] && profiles[me].name) names.add(profiles[me].name.replace(/\s+/g, '').toLowerCase());
      const acc = accountOf(clientId); if (acc) names.add(acc.toLowerCase());
      const cutA = new Set(social.blocks.filter((b) => b[0] === me || b[1] === me).map((b) => (b[0] === me ? b[1] : b[0])));
      const items = [];
      posts.forEach((p) => {
        if (p.clientId === clientId || p.hidden || isBanned(uidOf(p.clientId))) return;
        const from = uidOf(p.clientId);
        if (cutA.has(from)) return;
        const base = { from, name: (profiles[from] && profiles[from].name) || p.author, at: p.at, postId: p.id, text: String(p.text || '').slice(0, 120) };
        if (p.parentReply && mineIds.has(p.parentReply)) items.push(Object.assign({ type: 'replyComment', target: p.replyTo }, base));
        else if (p.replyTo && mineIds.has(p.replyTo)) items.push(Object.assign({ type: 'reply', target: p.replyTo }, base));
        else if (p.repostOf && mineIds.has(p.repostOf)) items.push(Object.assign({ type: 'repost', target: p.repostOf }, base));
        else if (p.quoteOf && mineIds.has(p.quoteOf)) items.push(Object.assign({ type: p.story ? 'story' : 'quote', target: p.quoteOf }, base));
        else if (p.text && names.size) {
          const ms = (p.text.match(/@([\p{L}\p{N}_.-]+)/gu) || []).map((m) => m.slice(1).toLowerCase());
          if (ms.some((m) => names.has(m))) items.push(Object.assign({ type: 'mention', target: p.replyTo || p.id }, base));
        }
      });
      items.sort((a, b) => b.at - a.at);
      return send(200, { items: items.slice(0, 100), lastRead: social.activityRead[me] || 0 });
    }

    // --- liste du chat : amis (avec messages non lus) et demandes reçues ---
    if (req.method === 'GET' && what === 'chat' && !other) {
      const friends = social.friends.filter((f) => f[0] === me || f[1] === me).map((f) => (f[0] === me ? f[1] : f[0]));
      const read = social.readAt[me] || {};
      const list = friends.map((u) => {
        const msgs = social.messages.filter((m) => (m.from === me && m.to === u) || (m.from === u && m.to === me));
        const last = msgs[msgs.length - 1] || null;
        return Object.assign(card(u), {
          unread: msgs.filter((m) => m.from === u && m.at > (read[u] || 0)).length,
          last: last ? { text: last.voice ? '🎤' : last.text, voice: !!last.voice, at: last.at, mine: last.from === me } : null
        });
      }).sort((a, b) => ((b.last && b.last.at) || 0) - ((a.last && a.last.at) || 0));
      return send(200, {
        me,
        friends: list,
        requests: social.requests.filter((r) => r[1] === me).map((r) => card(r[0])),
        sent: social.requests.filter((r) => r[0] === me).map((r) => card(r[1]))
      });
    }

    // --- une conversation ---
    if (what === 'chat' && other) {
      if (!isFriend(me, other)) return send(403, { error: 'Vous devez être amis pour discuter.' });
      if (req.method === 'GET') {
        const since = Number(url.searchParams.get('since')) || 0;
        const msgs = social.messages
          .filter((m) => ((m.from === me && m.to === other) || (m.from === other && m.to === me)) && m.at > since)
          .map((m) => ({ id: m.id, text: m.text, at: m.at, mine: m.from === me, voice: !!m.voice, dur: m.dur || 0 }));
        social.readAt[me] = Object.assign(social.readAt[me] || {}, { [other]: Date.now() });
        save();
        return send(200, { messages: msgs, friend: card(other) });
      }
      if (req.method === 'POST') {
        const now = Date.now();
        if (now - (lastMsg.get(me) || 0) < 700) return send(429, { error: 'Doucement !' });
        let text = '', voice = null, dur = 0;
        if (data.voice !== undefined) {
          voice = saveVoice(data.voice);
          if (!voice) return send(400, { error: 'Message vocal invalide ou trop long.' });
          dur = Math.max(0, Math.min(180, Math.round(Number(data.dur) || 0)));
        } else {
          text = clean(data.text, MAX_MSG);
          if (!text) return send(400, { error: 'Message vide.' });
        }
        lastMsg.set(me, now);
        const m = { id: crypto.randomUUID(), from: me, to: other, text, at: now };
        if (voice) { m.voice = voice; m.dur = dur; }
        social.messages.push(m);
        save();
        return send(201, { message: { id: m.id, text, at: now, mine: true, voice: !!voice, dur } });
      }
    }

    // --- mes favoris ---
    if (req.method === 'GET' && what === 'favorites') {
      const favs = posts.filter((p) => (p.favs || []).includes(clientId)).sort((a, b) => b.at - a.at).map((p) => publicPost(p, clientId));
      const prof = {};
      favs.forEach((p) => { if (profiles[p.uid]) prof[p.uid] = pubProf(profiles[p.uid]); });
      return send(200, { posts: favs, profiles: prof });
    }

    send(404, { error: 'Inconnu' });
  };

  if (req.method === 'GET') return handle(url.searchParams.get('client'), {});
  let body = '';
  // assez grand pour un message vocal
  req.on('data', (c) => { body += c; if (body.length > MAX_VOICE * 1.4 + 2000) req.destroy(); });
  req.on('end', () => {
    let data = {};
    try { data = JSON.parse(body || '{}'); } catch (e) { return send(400, { error: 'JSON invalide' }); }
    // écrire (amis, abonnements, chat…) : il faut être inscrit ; s'effacer reste toujours possible
    if (parts[2] !== 'erase' && validClient(data.clientId) && !accountOf(data.clientId)) return send(401, { error: 'needAccount' });
    if (parts[2] !== 'erase' && validClient(data.clientId) && isBanned(uidOf(data.clientId))) return send(403, { error: 'banned' });
    handle(data.clientId, data);
  });
}

/* ==========================================================
   MODÉRATION : liste des posts signalés, garder ou supprimer (clé admin)
   ========================================================== */
function modApi(req, res, url) {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(obj));
  };
  const okKey = (k) => typeof k === 'string' && k.length === ADMIN_KEY.length &&
    crypto.timingSafeEqual(Buffer.from(k), Buffer.from(ADMIN_KEY));
  if (req.method === 'GET') {
    if (!okKey(url.searchParams.get('key'))) return send(403, { error: 'Clé de modération incorrecte.' });
    // à vérifier : les posts signalés + toutes les images pas encore validées
    const list = posts.filter((p) => ((p.reports || []).length && !p.reviewed) || p.imageStatus === 'pending')
      .sort((a, b) => (b.reports || []).length - (a.reports || []).length || a.at - b.at)
      .map((p) => Object.assign(publicPost(p, null), {
        image: p.image ? '/api/img/' + p.image : null,
        reportCount: (p.reports || []).length,
        reasons: [...new Set((p.reports || []).map((r) => r.reason))]
      }));
    return send(200, { posts: list, creator: CREATOR || null });
  }
  let body = '';
  req.on('data', (c) => { body += c; if (body.length > 5000) req.destroy(); });
  req.on('end', () => {
    let data = {};
    try { data = JSON.parse(body || '{}'); } catch (e) { return send(400, { error: 'JSON invalide' }); }
    if (!okKey(data.key)) return send(403, { error: 'Clé de modération incorrecte.' });
    const id = url.pathname.split('/').filter(Boolean)[2];
    // « c'est moi la créatrice » : le badge vérifié va sur le profil de ce navigateur, et à personne d'autre
    if (id === 'creator') {
      if (data.action === 'unclaim') CREATOR = '';
      else if (validClient(data.clientId)) CREATOR = uidOf(data.clientId);
      else return send(400, { error: 'Visiteur inconnu' });
      writeJSON(CREATOR_FILE, { uid: CREATOR });
      return send(200, { creator: CREATOR || null });
    }
    const p = posts.find((q) => q.id === id);
    if (!p) return send(404, { error: 'Post introuvable' });
    if (data.action === 'delete') removePost(p);
    else if (data.action === 'keep') { p.hidden = false; p.reviewed = true; p.reports = []; if (p.image) p.imageStatus = 'ok'; }
    else if (data.action === 'removeImage') {
      if (p.image) fs.unlink(path.join(UPLOAD_DIR, p.image), () => {});
      p.image = null; p.imageStatus = null;
      if (!p.text) removePost(p);
    }
    else return send(400, { error: 'Action inconnue' });
    save();
    send(200, { ok: true });
  });
}

/* ---------- comptes : identifiant + mot de passe ---------- */
const USER_RE = /^[\p{L}\p{N}_.-]{3,20}$/u;
const hashPass = (pass, salt) => new Promise((res, rej) => crypto.scrypt(pass, salt, 64, { N: 16384, r: 8, p: 1 }, (e, k) => (e ? rej(e) : res(k))));
const accountOf = (clientId) => Object.keys(accounts).find((u) => accounts[u].clientId === clientId) || null;
// anti-devinette : 10 essais ratés max par quart d'heure (par adresse et par identifiant)
const authFails = new Map();
const failKey = (k) => { const f = authFails.get(k); return f && Date.now() - f.t < 15 * 60 * 1000 ? f.n : 0; };
const addFail = (k) => { const n = failKey(k) + 1; authFails.set(k, { n, t: Date.now() }); };
const clientIp = (req) => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '?';

function authApi(req, res, url) {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(obj));
  };
  const what = url.pathname.split('/')[3];
  if (req.method === 'GET' && what === 'me') {
    const c = url.searchParams.get('client');
    return send(200, { username: validClient(c) ? accountOf(c) : null });
  }
  if (req.method !== 'POST') return send(405, { error: 'Méthode' });
  let body = '';
  req.on('data', (c) => { body += c; if (body.length > 4000) req.destroy(); });
  req.on('end', async () => {
    let data = {};
    try { data = JSON.parse(body || '{}'); } catch (e) { return send(400, { error: 'JSON invalide' }); }
    const username = String(data.username || '').trim().normalize('NFC');
    const key = username.toLowerCase();
    const pass = typeof data.password === 'string' ? data.password : '';
    const ip = clientIp(req);
    try {
      // --- se connecter depuis n'importe quel appareil ---
      if (what === 'login') {
        if (failKey('ip:' + ip) >= 10 || failKey('u:' + key) >= 10) return send(429, { error: 'tooMany' });
        const acc = accounts[key];
        // on calcule toujours une empreinte, même si l'identifiant n'existe pas (temps de réponse identique)
        const h = await hashPass(pass, acc ? acc.salt : 'x'.repeat(32));
        if (!acc || !crypto.timingSafeEqual(h, Buffer.from(acc.hash, 'hex'))) {
          addFail('ip:' + ip); addFail('u:' + key);
          return send(401, { error: 'badLogin' });
        }
        const uid = uidOf(acc.clientId);
        if (isBanned(uid)) return send(403, { error: 'banned' });
        return send(200, { clientId: acc.clientId, username: acc.name || key, name: (profiles[uid] && profiles[uid].name) || '' });
      }
      if (!validClient(data.clientId)) return send(400, { error: 'Visiteur inconnu' });
      const mine = accountOf(data.clientId);
      // --- créer ses identifiants pour le compte actuel (on garde posts, likes, amis…) ---
      if (what === 'register') {
        if (mine) return send(409, { error: 'already' });
        if (!USER_RE.test(username)) return send(400, { error: 'badUser' });
        if (pass.length < 6 || pass.length > 100) return send(400, { error: 'badPass' });
        if (accounts[key]) return send(409, { error: 'taken' });
        if (failKey('reg:' + ip) >= 20) return send(429, { error: 'tooMany' });
        addFail('reg:' + ip);
        const salt = crypto.randomBytes(16).toString('hex');
        const h = await hashPass(pass, salt);
        accounts[key] = { name: username, clientId: data.clientId, salt, hash: h.toString('hex'), at: Date.now() };
        // le pseudo choisi devient aussi le nom affiché (s'il n'y en avait pas encore)
        const uid = uidOf(data.clientId);
        if (!profiles[uid] || !profiles[uid].name) profiles[uid] = Object.assign({ bio: '', avatar: null }, profiles[uid], { name: username.slice(0, MAX_NAME), at: Date.now() });
        save();
        return send(201, { username });
      }
      // --- changer son mot de passe ---
      if (what === 'password') {
        if (!mine) return send(404, { error: 'noAccount' });
        if (failKey('pw:' + mine) >= 10) return send(429, { error: 'tooMany' });
        const acc = accounts[mine];
        const old = typeof data.old === 'string' ? data.old : '';
        const h = await hashPass(old, acc.salt);
        if (!crypto.timingSafeEqual(h, Buffer.from(acc.hash, 'hex'))) { addFail('pw:' + mine); return send(401, { error: 'badOld' }); }
        if (pass.length < 6 || pass.length > 100) return send(400, { error: 'badPass' });
        acc.salt = crypto.randomBytes(16).toString('hex');
        acc.hash = (await hashPass(pass, acc.salt)).toString('hex');
        save();
        return send(200, { ok: true });
      }
      send(404, { error: 'Inconnu' });
    } catch (e) { send(500, { error: 'Erreur serveur' }); }
  });
}

/* ---------- vidéos / edits des posts : envoyées telles quelles (30 Mo max) ---------- */
const videoOwner = new Map(); // nom du fichier -> visiteur qui l'a envoyé (pour le post qui suit)
function uploadApi(req, res, url) {
  const send = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); };
  const clientId = url.searchParams.get('client');
  if (req.method !== 'POST') return send(405, { error: 'Méthode' });
  if (!validClient(clientId)) return send(400, { error: 'Visiteur inconnu' });
  if (!accountOf(clientId)) return send(401, { error: 'needAccount' });
  if (isBanned(uidOf(clientId))) return send(403, { error: 'banned' });
  const len = Number(req.headers['content-length'] || 0);
  if (len > MAX_VIDEO) return send(413, { error: 'videoTooBig' });
  const chunks = []; let size = 0, aborted = false;
  req.on('data', (c) => {
    size += c.length;
    if (size > MAX_VIDEO) { aborted = true; send(413, { error: 'videoTooBig' }); req.destroy(); return; }
    chunks.push(c);
  });
  req.on('end', () => {
    if (aborted) return;
    const buf = Buffer.concat(chunks);
    // on vérifie le vrai contenu : MP4 / MOV (« ftyp ») ou WebM (en-tête EBML)
    const isMp4 = buf.slice(4, 8).toString() === 'ftyp';
    const isWebm = buf.slice(0, 4).toString('hex') === '1a45dfa3';
    if (!isMp4 && !isWebm) return send(400, { error: 'videoBad' });
    const brand = buf.slice(8, 12).toString();
    const ext = isWebm ? 'webm' : (brand === 'qt  ' ? 'mov' : 'mp4');
    const name = crypto.randomUUID() + '.' + ext;
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    fs.writeFileSync(path.join(UPLOAD_DIR, name), buf);
    videoOwner.set(name, clientId);
    send(201, { video: name });
  });
}

/* ---------- visites du site (seule la créatrice voit le total) ---------- */
function statsApi(req, res, url) {
  const send = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); };
  const today = new Date().toISOString().slice(0, 10);
  if (req.method === 'GET') {
    const c = url.searchParams.get('client');
    if (!CREATOR || !validClient(c) || uidOf(c) !== CREATOR) return send(403, { error: 'Réservé à la créatrice.' });
    const uniq = Object.keys(stats.visitors).filter((u) => u !== CREATOR).length;
    return send(200, { visits: stats.visits, visitors: uniq, today: stats.days[today] || 0 });
  }
  let body = '';
  req.on('data', (c) => { body += c; if (body.length > 500) req.destroy(); });
  req.on('end', () => {
    let data = {};
    try { data = JSON.parse(body || '{}'); } catch (e) { return send(400, {}); }
    if (!validClient(data.clientId)) return send(400, {});
    const uid = uidOf(data.clientId), now = Date.now();
    if (uid !== CREATOR) {
      // une visite = une venue (on ne recompte pas avant 30 minutes)
      if (now - (stats.visitors[uid] || 0) > 30 * 60 * 1000) {
        stats.visits++;
        stats.days[today] = (stats.days[today] || 0) + 1;
        const days = Object.keys(stats.days).sort();
        while (days.length > 120) delete stats.days[days.shift()];
      }
      stats.visitors[uid] = now;
      save();
    }
    send(200, { ok: true });
  });
}

// un vocal n'est envoyé qu'aux deux personnes de la conversation
function serveVoice(req, res, url) {
  const id = url.pathname.slice('/api/voice/'.length);
  const clientId = url.searchParams.get('client');
  const m = validClient(clientId) && social.messages.find((x) => x.id === id && x.voice);
  const me = m && uidOf(clientId);
  if (!m || (m.from !== me && m.to !== me)) { res.writeHead(404); return res.end(); }
  const file = path.join(VOICE_DIR, m.voice);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': VOICE_TYPES[m.voice.split('.').pop()] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff' });
    fs.createReadStream(file).pipe(res);
  });
}

function serveUpload(req, res, url) {
  const name = url.pathname.slice('/api/img/'.length);
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp|gif|mp4|webm|mov)$/.test(name)) { res.writeHead(404); return res.end(); }
  const file = path.join(UPLOAD_DIR, name);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end(); }
    const type = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime' }[name.split('.').pop()];
    const head = { 'Content-Type': type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff', 'Accept-Ranges': 'bytes' };
    // les vidéos se lisent par morceaux (obligatoire sur iPhone)
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {
      let start = m[1] ? Number(m[1]) : st.size - Number(m[2]);
      let end = m[1] && m[2] ? Number(m[2]) : st.size - 1;
      start = Math.max(0, start); end = Math.min(end, st.size - 1);
      if (start > end) { res.writeHead(416, { 'Content-Range': 'bytes */' + st.size }); return res.end(); }
      res.writeHead(206, Object.assign(head, { 'Content-Range': 'bytes ' + start + '-' + end + '/' + st.size, 'Content-Length': end - start + 1 }));
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, Object.assign(head, { 'Content-Length': st.size }));
    fs.createReadStream(file).pipe(res);
  });
}

/* ---------- fichiers du site ---------- */
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4',
  '.wav': 'audio/wav', '.webmanifest': 'application/manifest+json', '.ogg': 'audio/ogg', '.woff2': 'font/woff2', '.md': 'text/plain; charset=utf-8'
};

function serveFile(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(ROOT, rel));
  // on ne sert que les fichiers du site (jamais data/ ni server.js)
  const blocked = file.startsWith(DATA_DIR) || file === __filename || /^\.|node_modules|Dockerfile|package/.test(path.basename(file)) ||
    (PUBLIC && (file.startsWith(path.join(ROOT, 'assets', 'musique')) || file.startsWith(path.join(ROOT, 'assets', 'galerie', 'prive'))));
  if (!file.startsWith(ROOT + path.sep) || blocked) {
    res.writeHead(403); return res.end('Interdit');
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Introuvable'); }
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    // les MP3 doivent pouvoir être lus « par morceaux » pour la barre de progression
    const range = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (range) {
      const start = range[1] ? Number(range[1]) : 0;
      const end = range[2] ? Math.min(Number(range[2]), st.size - 1) : st.size - 1;
      if (start > end || start >= st.size) { res.writeHead(416, { 'Content-Range': 'bytes */' + st.size }); return res.end(); }
      res.writeHead(206, { 'Content-Type': type, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes' });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(file).pipe(res);
  });
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/posts' || url.pathname.startsWith('/api/posts/') || url.pathname === '/api/profile') return api(req, res, url);
  if (url.pathname.startsWith('/api/social/')) return socialApi(req, res, url);
  if (url.pathname.startsWith('/api/auth/')) return authApi(req, res, url);
  if (url.pathname === '/api/upload') return uploadApi(req, res, url);
  if (url.pathname === '/api/visit' || url.pathname === '/api/stats') return statsApi(req, res, url);
  if (url.pathname === '/api/mod' || url.pathname.startsWith('/api/mod/')) return modApi(req, res, url);
  if (url.pathname.startsWith('/api/img/') && req.method === 'GET') return serveUpload(req, res, url);
  if (url.pathname.startsWith('/api/voice/') && req.method === 'GET') return serveVoice(req, res, url);
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveFile(req, res, url);
}).listen(PORT, () => {
  console.log('Fan Center en ligne : http://localhost:' + PORT);
  console.log('Clé de modération (menu ? > Modération) : ' + ADMIN_KEY);
});
