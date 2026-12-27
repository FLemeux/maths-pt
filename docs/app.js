// Maths PT — version web (PWA). Même contenu et même logique que l'appli Android.
'use strict';

/* ================= stockage local ================= */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('mpt_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mpt_' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('mpt_' + k); } catch (e) {} },
};

/* ================= données ================= */
const D = {};
function charger(contenu) {
  D.version = contenu.version;
  D.themes = Object.keys(contenu.themes).sort().map(f => lireTheme(f, contenu.themes[f])).filter(t => t.exercices.length);
  D.chapQ = Object.keys(contenu.questions).sort().map(f => lireQuestions(f, contenu.questions[f])).filter(c => c.questions.length);
  D.questions = D.chapQ.flatMap(c => c.questions);
  D.parId = new Map(D.questions.map(q => [q.id, q]));
  D.sujets = Object.keys(contenu.annales).sort().map(f => { try { return lireAnnale(contenu.annales[f]); } catch (e) { return null; } })
    .filter(s => s).sort((a, b) => b.annee - a.annee || (a.epreuve < b.epreuve ? -1 : a.epreuve > b.epreuve ? 1 : 0));
  D.parties = D.sujets.flatMap(s => s.parties);
  const lex = lireLexique(contenu.lexique);
  const trier = l => l.filter(c => c.encadres.length).sort((a, b) => (/^\d/.test(a.id) ? 1 : 0) - (/^\d/.test(b.id) ? 1 : 0));
  D.formulaire = trier(Object.keys(contenu.formulaire).sort().map(f => lireFormulaire(f, contenu.formulaire[f])));
  D.astuces = trier(Object.keys(contenu.astuces).sort().map(f => lireFormulaire(f, contenu.astuces[f])));
  D.rechF = new Recherche(D.formulaire.flatMap(c => c.encadres), lex);
  D.rechA = new Recherche(D.astuces.flatMap(c => c.encadres), lex);
  D.ref = lireReferentiel(contenu.competences);
  D.devoirs = Object.keys(contenu.devoirs || {}).map(f => { try { return lireDevoir(contenu.devoirs[f]); } catch (e) { return null; } })
    .filter(d => d && d.code).sort((a, b) => estDM(a.code) - estDM(b.code) || b.ordre - a.ordre);
}
const intitule = code => (D.ref.find(c => c.code === code) || {}).intitule || 'Compétence ' + code;

/* ================= progression QCM (boîtes de Leitner) ================= */
const Prog = {
  b: LS.get('boites', {}), s: LS.get('stats', {}),
  boite(id) { return this.b[id] == null ? -1 : this.b[id]; },
  enregistrer(q, juste) {
    const b = this.boite(q.id);
    this.b[q.id] = juste ? (b < 0 ? 2 : Math.min(4, b + 1)) : 0;
    const s = this.s[q.chapitreId] || [0, 0]; s[0]++; if (juste) s[1]++; this.s[q.chapitreId] = s;
    this.r = this.r.filter(x => x !== q.id).concat([q.id]).slice(-300);
    LS.set('boites', this.b); LS.set('stats', this.s); LS.set('recentes', this.r);
  },
  r: LS.get('recentes', []),
  // Retire la moitié la plus récemment répondue (d'une séance à l'autre), jamais toute la liste.
  sansRecentes(l) {
    const ids = new Set(l.map(q => q.id));
    const rec = new Set(this.r.slice().reverse().filter(id => ids.has(id)).slice(0, Math.floor(l.length / 2)));
    const res = l.filter(q => !rec.has(q.id));
    return res.length ? res : l;
  },
  poids(id) { return ({ '-1': 4, 0: 6, 1: 4, 2: 3, 3: 2 })[this.boite(id)] || 1; },
  maitrise(ch) { return ch.questions.length ? ch.questions.filter(q => this.boite(q.id) >= 3).length / ch.questions.length : 0; },
};
function tirerPondere(liste) {
  if (!liste.length) return null;
  const total = liste.reduce((s, q) => s + Prog.poids(q.id), 0);
  let r = Math.floor(Math.random() * total);
  for (const q of liste) { r -= Prog.poids(q.id); if (r < 0) return q; }
  return liste[liste.length - 1];
}

/* ================= épingles, parties travaillées, profil ================= */
const Epingles = {
  l: LS.get('epingles', []),
  contient(k) { return this.l.includes(k); },
  basculer(k) { this.l = this.contient(k) ? this.l.filter(x => x !== k) : [k].concat(this.l); LS.set('epingles', this.l); return this.contient(k); },
};
const Faites = {
  l: LS.get('faites', []),
  contient(k) { return this.l.includes(k); },
  basculer(k) { this.l = this.contient(k) ? this.l.filter(x => x !== k) : this.l.concat([k]); LS.set('faites', this.l); return this.contient(k); },
};
const profil = () => lireProfil(LS.get('profil', null));

/* ================= colle (ColleViewModel) ================= */
const Colle = {
  selection: new Set(LS.get('selColle', [])),
  courante: null, ordre: [], reponse: -1, nbPosees: 0, nbJustes: 0, cascade: false,
  vues: new Set(), restriction: null, selectionLibre: null, cibles: [],
  get juste() { return this.reponse >= 0 && this.ordre[this.reponse] === 0; },
  garder() { LS.set('selColle', [...this.selection]); },
  demarrerChapitre(id) {
    this.selectionLibre = null; this.restriction = null; this.cibles = [];
    if (D.chapQ.some(c => c.id === id)) { this.selection = new Set([id]); this.garder(); }
    this.lancer();
  },
  demarrer() {
    if (this.selectionLibre) this.selection = this.selectionLibre;
    this.selectionLibre = null; this.restriction = null; this.cibles = [];
    this.lancer();
  },
  demarrerCompetences(codes) {
    const qs = D.questions.filter(q => q.competences.some(c => codes.includes(c)));
    if (!qs.length) return false;
    if (!this.selectionLibre) this.selectionLibre = this.selection;
    this.restriction = new Set(qs.map(q => q.id));
    this.cibles = codes;
    this.selection = new Set(qs.map(q => q.chapitreId));
    this.lancer();
    return true;
  },
  lancer() {
    this.vues.clear(); this.nbPosees = 0; this.nbJustes = 0;
    if (!this.selection.size) this.selection = new Set(D.chapQ.map(c => c.id));
    this.poser(tirerPondere(this.candidats()), false);
  },
  dansSeance(q) { return this.selection.has(q.chapitreId) && (!this.restriction || this.restriction.has(q.id)); },
  candidats() {
    let l = D.questions.filter(q => this.dansSeance(q) && !this.vues.has(q.id));
    if (!l.length) { this.vues.clear(); l = D.questions.filter(q => this.dansSeance(q)); }
    return Prog.sansRecentes(l);
  },
  poser(q, cascade) {
    this.courante = q; this.cascade = cascade; this.reponse = -1;
    if (q) { this.vues.add(q.id); this.ordre = melanger([...Array(q.fausses.length + 1).keys()]); }
  },
  repondre(pos) {
    const q = this.courante;
    if (!q || this.reponse >= 0 || pos < 0 || pos >= this.ordre.length) return;
    this.reponse = pos; this.nbPosees++;
    if (this.juste) this.nbJustes++;
    Prog.enregistrer(q, this.juste);
  },
  suivante() {
    const q = this.courante; if (!q) return;
    const pasVue = x => !this.vues.has(x.id);
    let s, cascade;
    if (this.juste) {
      const suites = q.suites.map(id => D.parId.get(id)).filter(x => x && pasVue(x) && this.dansSeance(x));
      s = auHasard(suites) || tirerPondere(this.candidats()); cascade = suites.length > 0;
    } else {
      const ch = D.chapQ.find(c => c.id === q.chapitreId);
      const meme = ch.questions.filter(x => pasVue(x) && this.dansSeance(x) && q.notion && x.notion === q.notion && x.niveau <= q.niveau);
      s = tirerPondere(meme) || tirerPondere(this.candidats()); cascade = meme.length > 0;
    }
    this.poser(s, cascade);
  },
};

/* ================= exercices (ExosViewModel) ================= */
const Exos = {
  selection: new Set(LS.get('selThemes', [])), nombre: LS.get('nombre', 3),
  tirage() { return (LS.get('tirage', [])).map(k => exoDeCle(k)).filter(x => x); },
  fixer(liste) { LS.set('tirage', liste.map(e => e.themeId + '#' + e.n)); },
  tirer() {
    const paquets = melanger(D.themes.filter(t => this.selection.has(t.id)).map(t => melanger(t.exercices)));
    const res = [];
    while (res.length < this.nombre && paquets.some(p => p.length)) {
      for (const p of paquets) { if (res.length >= this.nombre) break; if (p.length) res.push(p.shift()); }
    }
    this.fixer(res);
  },
  deCompetence(code) { return D.themes.flatMap(t => t.exercices).filter(e => e.competences.includes(code)); },
  tirerUn(themeId) {
    const t = D.themes.find(x => x.id === themeId);
    const ex = auHasard(t && t.exercices.length ? t.exercices : D.themes.flatMap(x => x.exercices));
    if (ex) this.fixer([ex]);
    return !!ex;
  },
};
function exoDeCle(k) {
  const [th, n] = k.split('#'); const t = D.themes.find(x => x.id === th);
  return t ? t.exercices[+n] || null : null;
}

/* ================= navigation ================= */
const pile = [];
let depuisApp = false;
function aller(h) { depuisApp = true; location.hash = h; }
function retour() { if (pile.length > 1) history.back(); else location.hash = '#/'; }
window.addEventListener('hashchange', () => {
  const h = location.hash || '#/';
  if (pile.length > 1 && pile[pile.length - 2] === h && !depuisApp) pile.pop(); else pile.push(h);
  depuisApp = false;
  router();
});
function router() {
  const h = decodeURIComponent((location.hash || '#/').slice(2));
  const [r, ...rest] = h.split('/');
  const arg = rest.join('/');
  window.scrollTo(0, 0);
  const vues = { '': vAccueil, themes: vThemes, tirage: vTirage, exo: vExo, 'colle-choix': vColleChoix, colle: vColle,
    formulaire: vFormulaire, astuces: vAstuces, annales: vAnnales, profil: vProfil, revision: vRevision,
    epingles: vEpingles, installer: vInstaller, devoir: vDevoir, competence: vCompetence };
  (vues[r] || vAccueil)(arg);
}

/* ================= gabarit d'écran ================= */
const $ = s => document.querySelector(s);
const OPTIONS_KATEX = {
  delimiters: [
    { left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true },
    { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false },
  ],
  macros: {
    '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\C': '\\mathbb{C}',
    '\\K': '\\mathbb{K}', '\\G': '\\mathbb{G}', '\\dd': '\\,\\mathrm{d}', '\\eps': '\\varepsilon',
    '\\Ker': '\\operatorname{Ker}', '\\Im': '\\operatorname{Im}', '\\iim': '\\operatorname{Im}', '\\im': '\\operatorname{Im}',
    '\\re': '\\operatorname{Re}', '\\Ree': '\\operatorname{Re}', '\\Imm': '\\operatorname{Im}', '\\ind': '\\perp\\!\\!\\!\\perp',
    '\\tr': '\\operatorname{Tr}', '\\rg': '\\operatorname{rg}', '\\id': '\\operatorname{id}', '\\vect': '\\operatorname{Vect}',
    '\\cov': '\\operatorname{cov}', '\\card': '\\operatorname{Card}', '\\ch': '\\operatorname{ch}', '\\sh': '\\operatorname{sh}',
    '\\po': '\\operatorname{o}', '\\go': '\\operatorname{O}',
    '\\iddots': '{\\kern3mu\\raisebox{7pt}{.}\\kern1mu\\raisebox{4pt}{.}\\kern1mu\\raisebox{1pt}{.}\\kern3mu}',
  },
  throwOnError: false,
};
function maths(el) { if (window.renderMathInElement && el) renderMathInElement(el, OPTIONS_KATEX); }
/** Formules centrées trop larges pour l'écran (devoirs) : on réduit la taille jusqu'à 75 %, puis on laisse défiler. */
function ajuster(racine) {
  if (!racine) return;
  racine.querySelectorAll('.katex-display').forEach(d => {
    if (!d.offsetParent) return;
    const k = d.firstElementChild; if (!k) return;
    k.style.fontSize = '';
    const r = d.clientWidth / d.scrollWidth;
    if (r < 1) k.style.fontSize = (1.05 * Math.max(0.75, r * 0.98)).toFixed(3) + 'em';
  });
}
document.addEventListener('toggle', ev => { if (ev.target.closest && ev.target.closest('.dv')) ajuster(ev.target); }, true);

/** Écran standard : barre du haut, contenu, barre du bas facultative. */
function ecran(o) {
  const app = $('#app');
  const actions = o.actions || '';
  const milieu = o.recherche != null
    ? '<input class="recherche" id="champ" type="search" enterkeyhint="search" autocomplete="off" placeholder="' + attr(o.placeholder || 'Rechercher') + '" value="' + attr(o.recherche) + '">'
    : '<div class="titres"><div class="t">' + echapper(o.titre || '') + '</div>' + (o.sousTitre ? '<div class="st">' + echapper(o.sousTitre) + '</div>' : '') + '</div>';
  app.innerHTML = '<div class="barre"><button class="icone" data-act="retour" aria-label="Retour">‹</button>' + milieu + actions + '</div>' +
    '<main id="page"' + (o.bas ? ' class="avecBas"' : '') + '>' + (o.html || '') + '</main>' +
    (o.bas ? '<div class="basFixe"><div class="interne">' + o.bas + '</div></div>' : '');
  maths($('#page'));
  if (o.bas) maths($('.basFixe'));
}
const points = n => '●'.repeat(n) + '○'.repeat(3 - n);
function boutonEpingle(k, retirer) {
  return '<a class="lien epingle" data-act="epingler" data-k="' + attr(k) + '"' + (retirer ? ' data-retirer="1"' : '') + '>' +
    (Epingles.contient(k) ? '★ Épinglé' : '☆ Épingler') + '</a>';
}
function iconeEpingle(k) {
  return '<button class="icone or" data-act="epinglerIcone" data-k="' + attr(k) + '" aria-label="Épingler">' + (Epingles.contient(k) ? '★' : '☆') + '</button>';
}

/* ================= actions (délégation des clics) ================= */
const ACT = {
  retour: retour,
  go: el => aller(el.dataset.h),
  epingler: el => {
    const on = Epingles.basculer(el.dataset.k);
    el.textContent = on ? '★ Épinglé' : '☆ Épingler';
    if (!on && el.dataset.retirer) { const c = el.closest('.carte'); if (c) c.remove(); }
  },
  epinglerIcone: el => { el.textContent = Epingles.basculer(el.dataset.k) ? '★' : '☆'; },
};
document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (el && ACT[el.dataset.act]) { ev.preventDefault(); ACT[el.dataset.act](el, ev); }
});

/* ================= accueil ================= */
function motifTaylor() {
  // sin x et ses polynômes de Taylor d'ordres 1, 3, 5, 7 (comme l'appli)
  const W = 400, xmin = -3.6, xmax = 3.6, e = W / (xmax - xmin), cy = 0.30 * 860;
  function chemin(f) {
    let d = '', leve = true;
    for (let i = 0; i <= 240; i++) {
      const x = xmin + (xmax - xmin) * i / 240, y = f(x);
      if (Math.abs(y) > 3.2) { leve = true; continue; }
      d += (leve ? 'M' : 'L') + ((x - xmin) * e).toFixed(1) + ',' + (cy - y * e).toFixed(1); leve = false;
    }
    return d;
  }
  const c = (f, a, w) => '<path d="' + chemin(f) + '" fill="none" stroke="' + a + '" stroke-width="' + w + '"/>';
  return '<svg class="fond" viewBox="0 0 400 860" preserveAspectRatio="xMidYMin slice">' +
    '<path d="M0,' + cy + 'H400M200,' + (cy - 3.3 * e) + 'V' + (cy + 3.3 * e) + '" stroke="rgba(255,255,255,.07)" stroke-width="1"/>' +
    c(x => x, 'rgba(255,255,255,.08)', 1) + c(x => x - x ** 3 / 6, 'rgba(255,255,255,.10)', 1) +
    c(x => x * (1 - x * x / 6 + x ** 4 / 120), 'rgba(255,255,255,.12)', 1) +
    c(x => x * (1 - x * x / 6 + x ** 4 / 120 - x ** 6 / 5040), 'rgba(255,255,255,.14)', 1) +
    c(Math.sin, 'rgba(210,176,122,.45)', 1.6) + '</svg>';
}
const estIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installee = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function vAccueil() {
  $('#app').innerHTML = '<div class="accueil">' + motifTaylor() + '<div class="col">' +
    '<div class="sur"><span>Classes préparatoires · filière PT</span>' +
    '<button class="icone or" data-act="go" data-h="#/profil" aria-label="Mon profil">👤︎</button>' +
    '<button class="icone or" data-act="go" data-h="#/epingles" aria-label="Mes épingles">★</button></div>' +
    '<div class="grand"></div>' +
    '<div class="ecusson"><div class="pt">PT</div><div class="pe">Physique<br>et Technologie</div></div>' +
    '<div class="titre">Maths en<br>CPGE <span>PT</span></div>' +
    '<div class="sous">Exercices corrigés, questions de colle en QCM et formulaire du cours, pour réviser les maths de PT.</div>' +
    '<div class="grand"></div>' +
    '<button class="btn plein" data-act="go" data-h="#/themes">Exercices →</button>' +
    '<button class="btn" data-act="go" data-h="#/colle-choix">Colle : questions en QCM</button>' +
    '<button class="btn" data-act="go" data-h="#/formulaire"><i>⌕</i> Formulaire et recherche</button>' +
    '<button class="btn" data-act="go" data-h="#/astuces"><i>✦</i> Astuces / exercices classiques (vidéo)</button>' +
    '<button class="btn" data-act="go" data-h="#/annales"><i>✎</i> Sujets de concours</button>' +
    (!installee() ? '<button class="installer" data-act="go" data-h="#/installer">Installer l\'appli sur mon téléphone</button>' : '') +
    '<div class="auteur">F. Lemeux</div></div></div>';
}
function vInstaller() {
  const ios = estIOS();
  const h = '<h1>Installer l\'appli</h1>' +
    '<p class="info">Une fois installée, l\'appli s\'ouvre en plein écran depuis son icône et fonctionne <b>sans connexion</b>.</p>' +
    (ios
      ? '<h2>Sur iPhone ou iPad</h2><ol class="etapes sans">' +
        '<li>Ouvre ce site dans <b>Safari</b>.</li>' +
        '<li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut). Sur les iPhone récents, il est parfois derrière le bouton <b>•••</b>.</li>' +
        '<li>Fais défiler et choisis <b>Sur l\'écran d\'accueil</b>, puis <b>Ajouter</b>.</li>' +
        '<li>Ouvre ensuite toujours l\'appli par son icône <b>Maths PT</b> : ta progression y est enregistrée.</li></ol>'
      : '<h2>Sur Android</h2><ol class="etapes sans"><li>Ouvre ce site dans <b>Chrome</b>.</li>' +
        '<li>Menu <b>⋮</b> puis <b>Ajouter à l\'écran d\'accueil</b> (ou <b>Installer l\'application</b>).</li></ol>' +
        '<p class="info">Sur Android, l\'appli native (APK) reste la plus complète : elle envoie aussi des questions en notification.</p>') +
    '<p class="note">Ta progression (QCM, épingles, profil) reste sur ton téléphone. Si tu effaces les données du navigateur, elle est perdue.</p>';
  ecran({ titre: 'Installer', html: h });
}

/* ================= exercices ================= */
function vThemes() {
  const s = Exos.selection, tous = s.size === D.themes.length;
  const h = D.themes.map(t =>
    '<div class="coche' + (s.has(t.id) ? ' on' : '') + '" data-act="basculerTheme" data-id="' + attr(t.id) + '"><div class="case">✓</div>' +
    '<div class="c"><div class="t">' + echapper(t.titre) + '</div>' + (t.description ? '<div class="d">' + echapper(t.description) + '</div>' : '') + '</div>' +
    '<div class="n">' + t.exercices.length + '</div></div>').join('');
  const bas = '<div class="sans" style="font-size:14px;font-weight:600;margin-bottom:6px">Nombre d\'exercices</div>' +
    '<div class="pastilles" id="nb">' + [1, 2, 3, 5].map(n => '<span data-act="nombre" data-n="' + n + '"' + (Exos.nombre === n ? ' class="on"' : '') + '>' + n + '</span>').join('') + '</div>' +
    '<button class="bouton plein" style="margin:2px 0 0" data-act="proposer"' + (s.size ? '' : ' disabled') + '>' + (s.size ? 'Proposer des exercices' : 'Sélectionnez au moins un thème') + '</button>';
  ecran({ titre: 'Choisir des thèmes', html: h, bas, actions: '<button class="lien" style="color:#fff;padding:0 10px" data-act="tousThemes">' + (tous ? 'Aucun' : 'Tous') + '</button>' });
}
ACT.basculerTheme = el => { const id = el.dataset.id; Exos.selection.has(id) ? Exos.selection.delete(id) : Exos.selection.add(id); LS.set('selThemes', [...Exos.selection]); vThemes(); };
ACT.tousThemes = () => { Exos.selection = Exos.selection.size === D.themes.length ? new Set() : new Set(D.themes.map(t => t.id)); LS.set('selThemes', [...Exos.selection]); vThemes(); };
ACT.nombre = el => { Exos.nombre = +el.dataset.n; LS.set('nombre', Exos.nombre); vThemes(); };
ACT.proposer = () => { Exos.tirer(); aller('#/tirage'); };

function vTirage() {
  const l = Exos.tirage();
  const h = l.map((e, i) => '<div class="exo" data-act="go" data-h="#/exo/' + i + '"><div class="rang">' + (i + 1) + '</div>' +
    '<div class="c"><div class="d">' + echapper(e.themeTitre) + ' · ' + points(e.niveau) + '</div><div class="t">' + echapper(e.titre) + '</div></div><div class="chevron">›</div></div>').join('')
    || '<p class="vide">Aucun exercice.</p>';
  ecran({ titre: 'Exercices proposés', html: h + '<button class="bouton" data-act="nouveauTirage">↻ Nouveau tirage</button>' });
}
ACT.nouveauTirage = () => { Exos.tirer(); vTirage(); };

function vExo(arg) {
  const l = Exos.tirage(); const i = Math.max(0, Math.min(l.length - 1, +arg || 0)); const e = l[i];
  if (!e) return ecran({ titre: 'Exercice', html: '<p class="vide">Aucun exercice.</p>' });
  let h = '<div class="meta">' + echapper(e.themeTitre) + ' · ' + points(e.niveau) + '</div><h1>' + echapper(e.titre) + '</h1>' +
    '<div class="enonce">' + versHtml(e.enonce) + '</div>';
  if (e.indication.trim()) h += '<details><summary>Indication</summary><div>' + versHtml(e.indication) + '</div></details>';
  if (e.corrige.trim()) h += '<details><summary>Corrigé</summary><div>' + versHtml(e.corrige) + '</div></details>';
  const bas = l.length > 1 ? '<div class="ligneBoutons"><button class="lien" data-act="remplacer" data-h="#/exo/' + (i - 1) + '"' + (i > 0 ? '' : ' disabled style="opacity:.4"') + '>‹ Précédent</button>' +
    '<div class="espace sans" style="text-align:center;color:var(--doux);font-size:13px">' + (i + 1) + ' / ' + l.length + '</div>' +
    '<button class="lien" data-act="remplacer" data-h="#/exo/' + (i + 1) + '"' + (i < l.length - 1 ? '' : ' disabled style="opacity:.4"') + '>Suivant ›</button></div>' : null;
  ecran({ titre: e.titre, sousTitre: e.themeTitre, html: h, bas, actions: iconeEpingle('e:' + e.themeId + '#' + e.n) });
}

/* ================= colle ================= */
function vColleChoix() {
  const s = Colle.selection, tous = s.size === D.chapQ.length;
  const h = '<p class="info">QCM de cours et d\'application. Après une bonne réponse, la colle approfondit ; après une erreur, elle revient sur la même notion.</p>' +
    D.chapQ.map(c => {
      const m = Prog.maitrise(c), st = Prog.s[c.id] || [0, 0];
      return '<div class="coche' + (s.has(c.id) ? ' on' : '') + '" data-act="basculerChap" data-id="' + attr(c.id) + '"><div class="case">✓</div>' +
        '<div class="c"><div class="t">' + echapper(c.titre) + '</div><div class="d">Maîtrisé : ' + Math.round(m * 100) + ' %' +
        (st[0] ? '  ·  réussite ' + Math.round(100 * st[1] / st[0]) + ' % sur ' + st[0] + ' réponses' : '') + '</div>' +
        '<div class="jauge"><div style="width:' + Math.round(m * 100) + '%"></div></div></div><div class="n">' + c.questions.length + ' q.</div></div>';
    }).join('');
  const bas = '<button class="bouton plein" style="margin:0" data-act="commencerColle"' + (s.size ? '' : ' disabled') + '>' + (s.size ? 'Commencer la colle' : 'Sélectionnez au moins un chapitre') + '</button>';
  ecran({ titre: 'Colle : questions', sousTitre: 'QCM de cours et d\'application', html: h, bas,
    actions: '<button class="lien" style="color:#fff;padding:0 10px" data-act="tousChap">' + (tous ? 'Aucun' : 'Tous') + '</button>' });
}
ACT.basculerChap = el => { const id = el.dataset.id; Colle.selection.has(id) ? Colle.selection.delete(id) : Colle.selection.add(id); Colle.garder(); vColleChoix(); };
ACT.tousChap = () => { Colle.selection = Colle.selection.size === D.chapQ.length ? new Set() : new Set(D.chapQ.map(c => c.id)); Colle.garder(); vColleChoix(); };
ACT.commencerColle = () => { Colle.demarrer(); aller('#/colle'); };

const libelleType = t => t === 'application' ? 'Application' : t === 'piege' ? 'Piège' : 'Cours';
function vColle() {
  if (!Colle.courante) Colle.demarrer();
  const q = Colle.courante;
  if (!q) return ecran({ titre: 'Colle', html: '<p class="vide">Aucune question</p>' });
  const textes = [q.bonne].concat(q.fausses);
  let h = '<div class="meta">' + echapper(q.chapitreTitre) + ' · ' + libelleType(q.type) + ' · ' + points(q.niveau) + (Colle.cascade ? ' · ↳ suite' : '') + '</div>' +
    '<div class="question">' + versHtml(q.enonce) + '</div>';
  Colle.ordre.forEach((k, pos) => {
    h += '<div class="choix" data-act="repondre" data-pos="' + pos + '"><span class="lettre">' + String.fromCharCode(65 + pos) + '</span><div>' + versHtml(textes[k]) + '</div></div>';
  });
  h += '<div class="expl" id="expl" style="display:none"><div class="verdict" id="verdict"></div>' + versHtml(q.explication) + '</div>';
  const score = Colle.nbPosees === 0 ? 'Question ' + (Colle.nbPosees + 1) : 'Score ' + Colle.nbJustes + ' / ' + Colle.nbPosees;
  const sous = Colle.cibles.length ? 'Révision ' + Colle.cibles.join(', ') + ' · ' + score : score;
  const bas = (q.chapitreId.startsWith('00') ? '' : '<button class="lien" style="display:block;width:100%;text-align:center;margin-bottom:6px" data-act="versExo" data-id="' + attr(q.chapitreId) + '">Je suis prêt à attaquer un exercice  ›</button>') +
    '<div class="ligneBoutons"><button class="bouton petit" data-act="terminerColle">Terminer</button><div class="espace"></div>' +
    '<button class="bouton petit plein" id="suivante" data-act="suivante" disabled>Choisissez une réponse</button></div>';
  ecran({ titre: q.chapitreTitre, sousTitre: sous, html: h, bas, actions: iconeEpingle('q:' + q.id) });
  if (Colle.reponse >= 0) marquerColle();
}
function marquerColle() {
  const bonne = Colle.ordre.indexOf(0);
  document.querySelectorAll('.choix').forEach((c, k) => c.classList.add(k === bonne ? 'ok' : k === Colle.reponse ? 'ko' : 'eteint'));
  const v = $('#verdict'); v.className = 'verdict ' + (Colle.juste ? 'ok' : 'ko');
  v.textContent = Colle.juste ? 'Bonne réponse' : 'Ce n\'est pas la bonne réponse';
  $('#expl').style.display = 'block';
  const b = $('#suivante'); b.disabled = false; b.textContent = Colle.juste ? 'Question suivante' : 'Continuer';
  const st = $('.barre .st'); if (st) { const sc = 'Score ' + Colle.nbJustes + ' / ' + Colle.nbPosees; st.textContent = Colle.cibles.length ? 'Révision ' + Colle.cibles.join(', ') + ' · ' + sc : sc; }
}
ACT.repondre = el => { if (Colle.reponse >= 0) return; Colle.repondre(+el.dataset.pos); marquerColle(); };
ACT.suivante = () => { Colle.suivante(); vColle(); window.scrollTo(0, 0); };
ACT.terminerColle = () => { Colle.courante = null; retour(); };
ACT.versExo = el => { if (Exos.tirerUn(el.dataset.id)) aller('#/exo/0'); };

/* ================= formulaire et astuces ================= */
const EXEMPLES = ['Cauchy-Schwarz', 'IPP', 'DL', 'primitives', 'trigo', 'lois usuelles', 'diagonalisable', 'rayon de convergence', 'Bayes',
  'dérivation sous l\'intégrale', 'variance d\'une somme', 'Frenet', 'théorème spectral', 'Gram-Schmidt'];
const Rech = { formulaire: '', astuces: '' };
function carte(e, avecChapitre, retirer) {
  const classe = (e.type === 'Définition' || e.type === 'Notation') ? 'carte defi' : e.type === 'Attention' ? 'carte attention' : e.type === 'Exercice classique' ? 'carte classique' : 'carte';
  const i = e.section.indexOf(' · '), sous = i >= 0 ? e.section.slice(i + 3) : '';
  const nom = e.nom || (avecChapitre ? e.section.split(' · ').pop() : sous);
  const lieu = avecChapitre ? e.chapitreTitre + (e.section ? ' · ' + e.section : '') : sous;
  const dossier = e.id.startsWith('a') ? 'astuces' : 'formulaire';
  const cle = (e.id.startsWith('a') ? 'a:' : 'f:') + e.id;
  let h = '<div class="' + classe + '" id="enc-' + attr(e.id) + '"><div class="entete">' + echapper(e.type) + '</div>';
  if (nom) h += '<div class="nom">' + echapper(nom) + '</div>';
  if (lieu && lieu !== nom) h += '<div class="lieu">' + echapper(lieu) + '</div>';
  if (e.quand) h += '<div class="quand"><b>Quand ?</b> ' + echapper(e.quand) + '</div>';
  h += '<div class="texte">' + versHtml(e.texte) + '</div>';
  if (e.exemple) h += '<details><summary>Voir l\'exemple</summary><div>' + versHtml(e.exemple) + '</div></details>';
  if (e.anim) h += '<div class="anim-zone"><a class="bouton-anim" data-act="animation" data-id="' + attr(e.anim) + '">▶ Voir l\'animation</a></div>';
  h += '<div class="actions sans"><span>' + boutonEpingle(cle, retirer) + '</span>';
  if (avecChapitre) {
    h += '<span><a class="lien" data-act="go" data-h="#/' + dossier + '/' + attr(e.chapitreId) + '/' + attr(e.id) + '">' + (estUsuel(e.chapitreId) ? 'Toute la fiche' : 'Dans le chapitre') + '</a>';
    if (!estUsuel(e.chapitreId)) h += '&nbsp;&nbsp;<a class="lien" data-act="colleChap" data-id="' + attr(e.chapitreId) + '">Colle ›</a>';
    h += '</span>';
  }
  return h + '</div></div>\n';
}
/* Exercices classiques : animation pas à pas (animations/), chargée à la demande. */
let moteurAnim = null;
function chargerScript(src) {
  return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
}
ACT.animation = el => {
  const id = el.dataset.id, zone = el.parentNode; let div = zone.querySelector('.anim');
  if (div) { div.remove(); el.textContent = '▶ Voir l\'animation'; return; }
  if (!document.querySelector('link[href^="animations/animation.css"]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'animations/animation.css'; document.head.appendChild(l);
  }
  moteurAnim = moteurAnim || chargerScript('animations/moteur.js');
  moteurAnim.then(() => (window.ANIMS && ANIMS[id]) ? null : chargerScript('animations/' + id + '.js')).then(() => {
    div = document.createElement('div'); zone.appendChild(div); Animation(div, ANIMS[id]);
    el.textContent = '■ Fermer l\'animation'; div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, () => { el.textContent = 'Animation indisponible'; });
};
ACT.colleChap = el => { Colle.demarrerChapitre(el.dataset.id); aller('#/colle'); };
ACT.annalesChap = el => { LS.set('filtreAnnales', { c: [el.dataset.id], e: ['A', 'B', 'C'], tous: false }); aller('#/annales'); };

function vFormulaire(arg) { vueRecherche('formulaire', arg); }
function vAstuces(arg) { vueRecherche('astuces', arg); }
function vueRecherche(dossier, arg) {
  const astuces = dossier === 'astuces';
  const chs = astuces ? D.astuces : D.formulaire;
  const [argCh, cible] = (arg || '').split('/');
  const ch = argCh ? chs.find(c => c.id === argCh) : null;
  if (ch) {
    let h = '<h1>' + echapper(ch.titre) + '</h1>';
    if (!estUsuel(ch.id)) {
      h += '<button class="bouton" data-act="colleChap" data-id="' + attr(ch.id) + '">S\'entraîner : colle sur ce chapitre</button>' +
        '<button class="bouton" data-act="annalesChap" data-id="' + attr(ch.id.slice(0, 2)) + '">Ce chapitre aux concours ›</button>';
    }
    let section = null;
    ch.encadres.forEach(e => {
      const s = e.section.split(' · ')[0];
      if (s !== section && s) { h += '<h2>' + echapper(s) + '</h2>'; section = s; }
      h += carte(e, false);
    });
    ecran({ titre: ch.titre, sousTitre: astuces ? 'Astuces / exercices classiques' : 'Formulaire', html: h });
    if (cible) viser($('#enc-' + CSS.escape(cible)));
    return;
  }
  ecran({ recherche: Rech[dossier], placeholder: astuces ? 'Chercher une astuce' : 'Théorème, formule, IPP, DL…', html: '<div id="contenu"></div>' });
  const champ = $('#champ');
  const maj = () => {
    Rech[dossier] = champ.value;
    const c = $('#contenu');
    c.innerHTML = champ.value.trim() ? resultats((astuces ? D.rechA : D.rechF).chercher(champ.value)) : accueilRecherche(dossier, chs);
    maths(c);
  };
  champ.addEventListener('input', maj);
  champ.addEventListener('keydown', ev => { if (ev.key === 'Enter') champ.blur(); });
  maj();
}
ACT.exemple = el => { const c = $('#champ'); c.value = el.dataset.q; c.dispatchEvent(new Event('input')); };
function accueilRecherche(dossier, chs) {
  const astuces = dossier === 'astuces';
  const ligne = (ch, num, unite) => '<div class="chap" data-act="go" data-h="#/' + dossier + '/' + attr(ch.id) + '"><span class="num">' + num + '</span><span class="t">' +
    echapper(ch.titre) + '</span><span class="n">' + ch.encadres.length + ' ' + unite + '</span></div>';
  const usuels = chs.filter(c => estUsuel(c.id)), cours = chs.filter(c => !estUsuel(c.id));
  let h;
  if (astuces) {
    h = '<p class="info">Méthodes et réflexes, chapitre par chapitre, puis les exercices classiques. Chaque astuce a un exemple : réfléchissez d\'abord, puis touchez <b>Voir l\'exemple</b>. Les exercices classiques ont une animation pas à pas (<b>▶ Voir l\'animation</b>).</p>';
    if (usuels.length) h += '<h2>Pour tous les chapitres</h2>' + usuels.map(c => ligne(c, '★', 'astuces')).join('');
    h += '<h2>Par chapitre</h2>' + cours.map(c => ligne(c, c.id.slice(0, 2), 'astuces')).join('');
  } else {
    h = '<p class="info">Tapez quelques mots en haut (par exemple un nom de théorème, une abréviation comme <b>IPP</b> ou <b>DL</b>), ou ouvrez un chapitre.</p>' +
      '<div class="exemples">' + EXEMPLES.map(e => '<span data-act="exemple" data-q="' + attr(e) + '">' + echapper(e) + '</span>').join('') + '</div>';
    if (usuels.length) h += '<h2>Formulaires usuels</h2>' + usuels.map(c => ligne(c, '∑', 'formules')).join('');
    h += '<h2>Chapitres du cours</h2>' + cours.map(c => ligne(c, c.id.slice(0, 2), 'encadrés')).join('');
  }
  return h;
}
function resultats(r) {
  if (!r.encadres.length) return '<p class="vide">Rien trouvé.<br>Essayez un autre mot, une abréviation (IPP, DL, CS, TAF…) ou parcourez les chapitres en effaçant la recherche.</p>';
  return '<p class="info">' + r.encadres.length + (r.encadres.length > 1 ? ' résultats' : ' résultat') +
    (!r.complet ? ' — aucun encadré ne contient tous les mots, voici les plus proches' : r.approche ? ' (orthographe approchée)' : '') + '</p>' +
    r.encadres.map(e => carte(e, true)).join('');
}

/* ================= sujets de concours ================= */
function vAnnales(arg) {
  if (arg) return vPartie(arg);
  const annees = [...new Set(D.sujets.map(s => s.annee))].sort((a, b) => a - b);
  const F = LS.get('filtreAnnales', null) || {};
  const etat = { c: F.c || [], e: F.e || ['A', 'B', 'C'], tous: !!F.tous, de: F.de || annees[0], a: F.a || annees[annees.length - 1] };
  let h = '<p class="info">Cochez des chapitres : l\'appli propose les <b>parties</b> de sujets de la banque PT qui les traitent. Chaque question a une indication et, souvent, le résultat à trouver.</p>' +
    '<h2>Chapitres</h2><div class="pastilles" id="ch">' + Object.keys(TITRES_CHAPITRES).sort().map(id => [id, TITRES_CHAPITRES[id]]).map(([id, t]) => '<span data-v="' + id + '">' + echapper(t) + '</span>').join('') + '</div>' +
    '<div class="pastilles" id="mode"><span data-v="0">Au moins un des chapitres</span><span data-v="1">Tous les chapitres cochés</span></div>' +
    '<h2>Épreuve</h2><div class="pastilles" id="ep"><span data-v="A">A</span><span data-v="B">B</span><span data-v="C">C</span></div>' +
    '<h2>Années</h2><div class="annees">de <select id="de">' + annees.map(a => '<option>' + a + '</option>').join('') + '</select> à <select id="a">' +
    annees.map(a => '<option>' + a + '</option>').join('') + '</select></div><p class="info" id="compte"></p><div id="liste"></div>';
  ecran({ titre: 'Sujets de concours', sousTitre: 'Banque PT, par parties', html: h });
  const choisis = id => [...document.querySelectorAll('#' + id + ' span.on')].map(x => x.dataset.v);
  const marquer = (id, vals) => document.querySelectorAll('#' + id + ' span').forEach(x => x.classList.toggle('on', vals.includes(x.dataset.v)));
  const lire = () => {
    etat.c = choisis('ch'); etat.e = choisis('ep');
    etat.tous = $('#mode span[data-v="1"]').classList.contains('on');
    etat.de = +$('#de').value; etat.a = +$('#a').value;
    LS.set('filtreAnnales', etat);
  };
  const garde = (s, p) => {
    if (!etat.e.includes(s.epreuve) || s.annee < etat.de || s.annee > etat.a) return false;
    if (!etat.c.length) return true;
    const n = etat.c.filter(c => p.chapitres.includes(c)).length;
    return etat.tous ? n === etat.c.length : n > 0;
  };
  const afficher = () => {
    const r = D.sujets.flatMap(s => s.parties.filter(p => garde(s, p)).map(p => [s, p]));
    $('#liste').innerHTML = r.map(([s, p]) => '<div class="partie" data-act="go" data-h="#/annales/' + encodeURIComponent(p.cle) + '"><div class="t">' +
      s.annee + ' · Épreuve ' + s.epreuve + ' · ' + echapper(p.nom) + (Faites.contient(p.cle) ? ' <span class="ok">✓</span>' : '') + '</div>' +
      '<div class="r">' + echapper(p.resume) + '</div><div class="pastilles fixes">' +
      p.chapitres.map(c => '<span' + (etat.c.includes(c) ? ' class="on"' : '') + '>' + echapper(TITRES_CHAPITRES[c] || c) + '</span>').join('') +
      '</div><div class="n">' + p.questions.length + ' questions</div></div>').join('') ||
      '<p class="vide">Aucune partie ne correspond.<br>Décochez un chapitre ou passez en « Au moins un des chapitres ».</p>';
    $('#compte').textContent = r.length + (r.length > 1 ? ' parties' : ' partie') + (etat.c.length ? '' : ' (aucun chapitre coché : tout est affiché)');
    maths($('#liste'));
  };
  marquer('ch', etat.c); marquer('ep', etat.e); marquer('mode', [etat.tous ? '1' : '0']);
  $('#de').value = etat.de; $('#a').value = etat.a;
  ['ch', 'ep'].forEach(id => $('#' + id).addEventListener('click', ev => { const s = ev.target.closest('span'); if (!s) return; s.classList.toggle('on'); lire(); afficher(); }));
  $('#mode').addEventListener('click', ev => { const s = ev.target.closest('span'); if (!s) return; marquer('mode', [s.dataset.v]); lire(); afficher(); });
  ['de', 'a'].forEach(id => $('#' + id).addEventListener('change', () => { lire(); afficher(); }));
  afficher();
}
function vPartie(cle) {
  const p = D.parties.find(x => x.cle === cle); const s = p && D.sujets.find(x => x.code === p.sujet);
  if (!p) return ecran({ titre: 'Sujet', html: '<p class="vide">Partie introuvable.</p>' });
  let h = '<div class="meta">' + echapper(s.titre) + '</div><h1>' + echapper(p.nom) + '</h1><div class="pastilles fixes">' +
    p.chapitres.map(c => '<span>' + echapper(TITRES_CHAPITRES[c] || c) + '</span>').join('') + '</div>';
  if (s.consigne && s.parties.length > 1) h += '<p class="note">' + echapper(s.consigne) + '</p>';
  if (p.texte) h += '<div class="texte">' + versHtml(p.texte) + '</div>';
  p.questions.forEach(q => {
    h += '<div class="q"><span class="num">' + echapper(numeroAnnale(q.num)) + '</span>' + versHtml(q.enonce);
    if (q.indication) h += '<details class="ind"><summary>Indication</summary><div>' + versHtml(q.indication) + '</div></details>';
    if (q.resultat) h += '<details class="res"><summary>Résultat à trouver</summary><div>' + versHtml(q.resultat) + '</div></details>';
    h += '</div>\n';
  });
  if (p.retirees) h += '<p class="note">' + echapper(p.retirees) + '</p>';
  h += '<div class="actions bas sans"><span>' + boutonEpingle('s:' + p.cle, false) + '</span><span><a class="lien fait" data-act="travaillee" data-k="' + attr(p.cle) + '">' +
    (Faites.contient(p.cle) ? '✓ Travaillée' : 'Marquer travaillée') + '</a></span></div>';
  if (s.parties.length > 1) {
    h += '<h2>Ce sujet</h2><div class="pastilles">' + s.parties.map(x => '<span' + (x.id === p.id ? ' class="on"' : ' data-act="remplacer" data-h="#/annales/' + encodeURIComponent(x.cle) + '"') + '>' + echapper(x.nom) + '</span>').join('') + '</div>';
  }
  ecran({ titre: s.annee + ' · Épreuve ' + s.epreuve, sousTitre: p.nom, html: h });
}
ACT.travaillee = el => { el.textContent = Faites.basculer(el.dataset.k) ? '✓ Travaillée' : 'Marquer travaillée'; };
ACT.remplacer = el => { pile.pop(); history.replaceState(null, '', el.dataset.h); pile.push(el.dataset.h); router(); };

/* ================= épingles ================= */
function vEpingles() {
  const l = Epingles.l;
  let h = '';
  for (const k of l) {
    const [t, id] = [k.slice(0, 1), k.slice(2)];
    if (t === 'f' || t === 'a') {
      const e = (t === 'a' ? D.astuces : D.formulaire).flatMap(c => c.encadres).find(x => x.id === id);
      if (e) h += carte(e, true, true);
    } else if (t === 'e') {
      const e = exoDeCle(id);
      if (e) h += '<div class="carte"><div class="entete">Exercice</div><div class="nom">' + echapper(e.titre) + '</div><div class="lieu">' + echapper(e.themeTitre) + ' · ' + points(e.niveau) + '</div>' +
        '<div class="actions sans"><span>' + boutonEpingle(k, true) + '</span><span><a class="lien" data-act="ouvrirExo" data-k="' + attr(id) + '">Ouvrir ›</a></span></div></div>';
    } else if (t === 's') {
      const p = D.parties.find(x => x.cle === id), s = p && D.sujets.find(x => x.code === p.sujet);
      if (p) h += '<div class="carte defi"><div class="entete">Sujet de concours</div><div class="nom">' + echapper(p.nom) + '</div><div class="lieu">' + echapper(s.titre) + '</div>' +
        '<div class="texte">' + echapper(p.resume) + '</div><div class="actions sans"><span>' + boutonEpingle(k, true) + '</span><span><a class="lien" data-act="go" data-h="#/annales/' + encodeURIComponent(p.cle) + '">Ouvrir ›</a></span></div></div>';
    } else if (t === 'q') {
      const q = D.parId.get(id);
      if (q) h += '<div class="carte"><div class="entete">Question de colle</div><div class="lieu">' + echapper(q.chapitreTitre) + '</div><div class="texte">' + versHtml(q.enonce) + '</div>' +
        '<details><summary>Réponse</summary><div>' + versHtml(q.bonne) + versHtml(q.explication) + '</div></details>' +
        '<div class="actions sans"><span>' + boutonEpingle(k, true) + '</span></div></div>';
    }
  }
  ecran({ titre: 'Mes épingles', html: h || '<p class="vide">Aucune épingle.<br>Touchez ☆ sur un encadré, une astuce, un exercice, une question de colle ou un sujet pour le retrouver ici.</p>' });
}
ACT.ouvrirExo = el => { const e = exoDeCle(el.dataset.k); if (e) { Exos.fixer([e]); aller('#/exo/0'); } };

/** Toutes les compétences du référentiel, chacune cliquable (fiche) ; jauge de maîtrise si elle a été évaluée. */
function listeCompetences(p) {
  const niv = c => p ? p.niveaux.find(x => x.code === c) : null;
  const pts = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
  const ligne = c => {
    const n = niv(c.code), col = n ? couleur(n.pourcent) : 'var(--doux)';
    return '<div class="comp lien-comp' + (n ? '' : ' nonEval') + '" data-act="go" data-h="#/competence/' + c.code + '"><span class="code" style="background:' + col + '">' + c.code + '</span>' +
      '<div class="c">' + echapper(c.intitule) +
      (n ? '<div class="jauge"><div style="width:' + n.pourcent + '%;background:' + col + '"></div></div><div class="d">sur ' + pts(n.bareme) + ' points évalués</div>'
         : '<div class="d">Pas encore évaluée en DS/DM</div>') +
      '</div>' + (n ? '<span class="pc" style="color:' + col + '">' + n.pourcent + ' %</span>' : '') + '<span class="chevron">›</span></div>';
  };
  let h = '<h2>Toutes les compétences</h2><p class="note">Touche une compétence pour ouvrir sa fiche : cours, QCM, exercices, DS/DM et sujets de concours.</p>';
  if (p) h += '<div class="pastilles"><span data-act="tri" data-v="0"' + (!triFaibles ? ' class="on"' : '') + '>Par chapitre</span><span data-act="tri" data-v="1"' +
    (triFaibles ? ' class="on"' : '') + '>À consolider d\'abord</span></div>';
  if (p && triFaibles) {
    const ev = D.ref.filter(c => niv(c.code)).sort((a, b) => niv(a.code).pourcent - niv(b.code).pourcent || niv(b.code).bareme - niv(a.code).bareme);
    return h + ev.map(ligne).join('') + '<h3 class="sousTitreListe">Pas encore évaluées</h3>' + D.ref.filter(c => !niv(c.code)).map(ligne).join('');
  }
  let chap = null;
  D.ref.forEach(c => { if (c.chapitre !== chap) { chap = c.chapitre; h += '<h3 class="sousTitreListe">' + echapper(chap) + '</h3>'; } h += ligne(c); });
  return h;
}

/* ================= profil ================= */
const couleur = p => p >= 70 ? 'var(--ok)' : p >= 50 ? 'var(--orange)' : 'var(--ko)';
let triFaibles = false, messageProfil = '';
function vProfil() {
  const p = profil();
  const lecteur = 'BarcodeDetector' in window;
  let h = messageProfil ? '<div class="message">' + echapper(messageProfil) + '</div>' : '';
  messageProfil = '';
  if (!p) {
    h += '<h1>Importe un QR code</h1><p>• Celui de ton bilan : l\'appli te proposera des exercices adaptés.<br>' +
      '• Celui d\'une fiche de devoir (DS ou DM) : pour retravailler ce devoir.</p>' +
      sectionDevoirs() + listeCompetences(null) + '<h2>Importer un QR code</h2>';
  } else {
    const ac = p.niveaux.filter(n => n.pourcent >= 70).length, ec = p.niveaux.filter(n => n.pourcent >= 50 && n.pourcent < 70).length;
    h += '<div class="meta">Bilan du ' + p.dateLisible + ' · ' + echapper(p.devoirs.join(', ')) + '</div>' +
      '<div class="resume3"><div style="background:var(--ok)"><b>' + ac + '</b>acquises</div><div style="background:var(--orange)"><b>' + ec + '</b>en cours</div>' +
      '<div style="background:var(--ko)"><b>' + (p.niveaux.length - ac - ec) + '</b>à revoir</div></div>' +
      '<button class="bouton plein" data-act="go" data-h="#/revision">Travailler les compétences à consolider</button>' + sectionDevoirs();
    h += listeCompetences(p);
    h += '<h2>Mettre à jour</h2>';
  }
  if (lecteur) h += '<button class="bouton' + (p ? '' : ' plein') + '" data-act="scanner">Scanner le QR code</button>' +
    '<label class="bouton">Choisir une photo du bilan<input type="file" accept="image/*" id="fichierQr" hidden></label><div id="camera"></div>';
  h += '<textarea id="code" placeholder="MPT1;2026-11-29;DS1,DM1;C1:43/17.5;… ou MPD1;DS3;I.Q2a,…" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>' +
    '<div class="ligneBoutons" style="margin:8px 0 14px">' + (navigator.clipboard && navigator.clipboard.readText ? '<button class="bouton petit" data-act="collerPP">Coller</button>' : '') +
    '<div class="espace"></div><button class="bouton petit plein" data-act="importerCode">Importer</button></div>' +
    (!lecteur ? '<p class="note">Sur iPhone, Safari ne sait pas lire un QR code dans une page web : récupère le texte du QR code (il commence par « MPT1; » pour le bilan, « MPD1; » pour une fiche de devoir (DS ou DM)) et colle-le ci-dessus.</p>' : '') +
    '<p class="note">Ton profil reste sur ce téléphone : rien n\'est envoyé sur internet. Mets-le à jour à chaque nouveau bilan.</p>' +
    (p ? '<button class="lien" style="color:var(--ko)" data-act="effacerProfil">Effacer le profil</button>' : '');
  ecran({ titre: 'Mon profil', sousTitre: p ? p.niveaux.length + ' compétences évaluées' : 'Bilan de compétences', html: h });
  const f = $('#fichierQr');
  if (f) f.addEventListener('change', async () => {
    if (!f.files[0]) return;
    try {
      const img = await createImageBitmap(f.files[0]);
      const r = await new BarcodeDetector({ formats: ['qr_code'] }).detect(img);
      if (!r.length) { messageProfil = 'Aucun QR code trouvé dans cette image. Essaie une photo nette du bilan.'; vProfil(); return; }
      importer(r.map(x => x.rawValue));
    } catch (e) { messageProfil = 'Lecture de l\'image impossible.'; vProfil(); }
  });
}
ACT.tri = el => { triFaibles = el.dataset.v === '1'; vProfil(); };
ACT.collerPP = async () => { try { $('#code').value = await navigator.clipboard.readText(); } catch (e) {} };
ACT.importerCode = () => importer([$('#code').value]);
ACT.effacerProfil = () => {
  if (!confirm('Effacer le profil ? Les résultats importés de ton bilan seront supprimés de ce téléphone. Ta progression aux QCM n\'est pas touchée.')) return;
  LS.del('profil'); messageProfil = 'Profil effacé.'; vProfil();
};
function importer(textes) {
  const rs = textes.map(t => lireRatees(t)).filter(x => x);
  if (rs.length) { arreterCamera(); messageProfil = importerDevoir(rs[0]); return vProfil(); }
  const ps = textes.map(t => lireProfil(t)).filter(x => x);
  if (!ps.length) { messageProfil = textes.some(t => t && t.trim()) ? 'Ce code ne vient ni d\'un bilan de compétences ni d\'une fiche de devoir Maths PT.' : 'Aucun code lu.'; return vProfil(); }
  const n = ps[0], a = profil();
  if (a && a.brut === n.brut) messageProfil = 'Ton profil est déjà à jour (bilan du ' + a.dateLisible + ').';
  else if (a && n.date < a.date && !confirm('Ce bilan date du ' + n.dateLisible + ', alors que ton profil vient du bilan du ' + a.dateLisible + '. Le remplacer quand même ?')) messageProfil = 'Profil conservé.';
  else { LS.set('profil', n.brut); messageProfil = 'Profil importé : bilan du ' + n.dateLisible + ', ' + n.niveaux.length + ' compétences.'; }
  arreterCamera(); vProfil();
}
let flux = null;
function arreterCamera() { if (flux) { flux.getTracks().forEach(t => t.stop()); flux = null; } }
ACT.scanner = async () => {
  const zone = $('#camera');
  try {
    flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
  } catch (e) { messageProfil = 'Caméra inaccessible : autorise-la, ou choisis une photo du bilan.'; return vProfil(); }
  zone.innerHTML = '<p class="info">Vise le QR code de ton bilan ou de ta fiche de devoir (DS ou DM)</p><video playsinline muted></video><button class="bouton" data-act="stopCamera">Annuler</button>';
  const v = zone.querySelector('video'); v.srcObject = flux; await v.play();
  const det = new BarcodeDetector({ formats: ['qr_code'] });
  const boucle = async () => {
    if (!flux) return;
    try { const r = await det.detect(v); if (r.length) return importer(r.map(x => x.rawValue)); } catch (e) {}
    setTimeout(boucle, 250);
  };
  boucle();
};
ACT.stopCamera = () => { arreterCamera(); $('#camera').innerHTML = ''; };
window.addEventListener('hashchange', arreterCamera);

/* ================= mes devoirs ================= */
const Devoirs = {
  ratees(code) { const b = LS.get('devoir_' + code, null); return b ? lireRatees(b) : null; },
  clesRatees(code) { const r = this.ratees(code); return new Set(r ? r.ids.map(cleDevoir) : []); },
  reussies(code) { return new Set(LS.get('devoirOk_' + code, [])); },
  basculer(code, id) {
    const e = this.reussies(code), c = cleDevoir(id), on = !e.has(c);
    if (on) e.add(c); else e.delete(c);
    LS.set('devoirOk_' + code, [...e]); return on;
  },
  enregistrer(r) {
    const cles = new Set(r.ids.map(cleDevoir));
    LS.set('devoir_' + r.devoir, r.brut);
    LS.set('devoirOk_' + r.devoir, [...this.reussies(r.devoir)].filter(c => cles.has(c)));
  },
  importes() {
    const l = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('mpt_devoir_')) l.push(k.slice(11)); } } catch (e) {}
    return l;
  },
};
function importerDevoir(lu) {
  const dv = D.devoirs.find(d => memeDevoir(d.code, lu.devoir));
  const r = dv ? Object.assign({}, lu, { devoir: dv.code }) : lu;
  const deja = Devoirs.ratees(r.devoir);
  if (deja && deja.brut === r.brut) return r.devoir + ' : déjà importé.';
  Devoirs.enregistrer(r);
  const n = r.ids.length, s = n > 1 ? 's' : '';
  if (!D.devoirs.some(d => d.code === r.devoir)) return r.devoir + ' importé, mais ce devoir n\'est pas encore sur le site : recharge la page plus tard pour avoir son corrigé.';
  return n ? r.devoir + ' : ' + n + ' question' + s + ' à retravailler, signalée' + s + ' dans « Mes devoirs ».' : r.devoir + ' : aucune question ratée, bravo ! Le corrigé est dans « Mes devoirs ».';
}
function estDM(c) { return /^(DM|DL|DEVOIRMAISON|DEVOIRLIBRE)/i.test(String(c).replace(/\s/g, '')) ? 1 : 0; }
function sectionDevoirs() {
  let h = '<h2>Mes devoirs</h2>', g = -1;
  D.devoirs.forEach(d => {
    if (estDM(d.code) !== g) { g = estDM(d.code); h += '<h3>' + (g ? 'Devoirs maison' : 'Devoirs surveillés') + '</h3>'; }
    const r = Devoirs.clesRatees(d.code), ok = Devoirs.reussies(d.code);
    const n = d.questions.filter(q => r.has(q.cle)).length, k = d.questions.filter(q => r.has(q.cle) && ok.has(q.cle)).length;
    h += '<div class="devoir" data-act="go" data-h="#/devoir/' + encodeURIComponent(d.code) + '"><div class="t"><span>' + echapper(d.titre) + '</span><small>' + echapper(d.date) + '</small></div>';
    if (!r.size) h += '<div class="d">Sujet, indications et corrigé</div>';
    else if (!n) h += '<div class="d" style="color:var(--ok)">Aucune question ratée : bravo !</div>';
    else h += '<div class="d" style="color:' + (k === n ? 'var(--ok)' : 'var(--ko)') + '">' + n + ' question' + (n > 1 ? 's' : '') + ' à retravailler · ' + k + ' réussie' + (k > 1 ? 's' : '') + ' depuis</div>' +
      '<div class="barre2"><div style="width:' + Math.round(100 * k / n) + '%"></div></div>' +
      '<a class="lien" data-act="go" data-h="#/devoir/' + encodeURIComponent(d.code) + '/ratees">Refaire mes questions ratées ›</a>';
    h += '</div>';
  });
  const inconnus = Devoirs.importes().filter(c => !D.devoirs.some(d => memeDevoir(d.code, c)));
  if (inconnus.length) h += '<p class="note">Fiche importée pour ' + echapper(inconnus.join(', ')) + ' : ce devoir n\'est pas encore sur le site.</p>';
  return h;
}
function vDevoir(arg) {
  const [code, m, qcible] = arg.split('/');
  const d = D.devoirs.find(x => x.code === code);
  if (!d) return ecran({ titre: 'Devoir', html: '<p class="vide">Ce devoir n\'est pas encore disponible.</p>' });
  const r = Devoirs.clesRatees(code), ok = Devoirs.reussies(code);
  const n = d.questions.filter(q => r.has(q.cle)).length;
  let h = '<div class="meta">' + echapper([d.code, d.date, d.duree].filter(x => x).join(' · ')) + '</div><h1>' + echapper(d.titre) + '</h1>';
  if (!r.size) h += '<p class="info">Sujet, indications et corrigé complet. Pour repérer les questions que tu dois retravailler, importe le QR code de ta fiche de bilan dans <b>Mon profil</b>.</p>';
  else h += '<div class="pastilles" id="modeDv"><span data-v="tout">Tout le devoir</span><span data-v="ratees">Mes questions ratées (' + n + ')</span></div><p class="info" id="compteDv"></p>';
  const html = x => versHtml(x);
  d.parties.forEach(p => {
    h += '<section data-r="' + p.questions.filter(q => r.has(q.cle)).length + '"><h2>' + echapper(p.nom) + '</h2>';
    if (p.texte) h += '<div class="texte tout">' + html(p.texte) + '</div>';
    let chap = '';
    p.questions.forEach(q => {
      if (q.chapeau && q.chapeau !== chap) h += '<div class="chapeau tout">' + html(q.chapeau) + '</div>';
      chap = q.chapeau;
      const ra = r.has(q.cle), re = ok.has(q.cle);
      h += '<div class="q' + (ra ? ' ratee' : '') + (re ? ' ok' : '') + '" id="q-' + attr(q.cle) + '">';
      if (ra && (p.texte || q.chapeau)) {
        h += '<div class="rappel"><div class="lieu">' + echapper(p.nom) + '</div>';
        if (p.texte) h += '<details class="ctx"><summary>Début de la partie</summary><div>' + html(p.texte) + '</div></details>';
        if (q.chapeau) h += '<div class="chapeau">' + html(q.chapeau) + '</div>';
        h += '</div>';
      }
      h += '<span class="num">' + echapper(numeroAnnale(q.num)) + '</span>' + (ra ? '<span class="etiq">' + (re ? '✓ Retravaillée' : 'À retravailler') + '</span>' : '') + html(q.enonce);
      if (q.indication) h += '<details class="ind"><summary>Indication</summary><div>' + html(q.indication) + '</div></details>';
      if (q.corrige) h += '<details class="cor"><summary>Corrigé</summary><div>' + html(q.corrige) + '</div></details>';
      if (ra) h += '<div class="actions" style="border-top:0"><span></span><a class="lien fait" data-act="reussieDv" data-d="' + attr(code) + '" data-k="' + attr(q.id) + '">' +
        (re ? '✓ Réussie cette fois' : 'Je l\'ai refaite et réussie') + '</a></div>';
      h += '</div>\n';
    });
    h += '</section>';
  });
  ecran({ titre: d.titre, sousTitre: [d.date, d.duree].filter(x => x).join(' · '), html: '<div class="dv">' + h + '</div>' });
  const mode = v => {
    $('#page').classList.toggle('ratees', v === 'ratees');
    document.querySelectorAll('#modeDv span').forEach(s => s.classList.toggle('on', s.dataset.v === v));
    ajuster($('#page'));
  };
  const z = $('#modeDv');
  if (z) z.addEventListener('click', ev => {
    const s = ev.target.closest('span'); if (!s) return;
    const h2 = '#/devoir/' + encodeURIComponent(code) + (s.dataset.v === 'ratees' ? '/ratees' : '');
    pile.pop(); history.replaceState(null, '', h2); pile.push(h2);
    mode(s.dataset.v); window.scrollTo(0, 0);
  });
  mode(m === 'ratees' && r.size ? 'ratees' : 'tout');
  compterDevoir();
  if (m === 'q' && qcible) viser($('#q-' + CSS.escape(cleDevoir(qcible))));
}
function compterDevoir() {
  const c = $('#compteDv'); if (!c) return;
  const t = document.querySelectorAll('.q.ratee').length, k = document.querySelectorAll('.q.ratee.ok').length;
  c.innerHTML = k === t ? '<b>Bravo :</b> tu as retravaillé tes ' + t + ' questions ratées.'
    : 'Questions ratées retravaillées : <b>' + k + ' / ' + t + '</b>. Cherche d\'abord seul, puis l\'indication, puis le corrigé.';
}
ACT.reussieDv = el => {
  const on = Devoirs.basculer(el.dataset.d, el.dataset.k), q = el.closest('.q');
  q.classList.toggle('ok', on);
  el.textContent = on ? '✓ Réussie cette fois' : 'Je l\'ai refaite et réussie';
  q.querySelector('.etiq').textContent = on ? '✓ Retravaillée' : 'À retravailler';
  compterDevoir();
};

/* ================= travailler les compétences à consolider ================= */
function vRevision() {
  const p = profil();
  const etats = classerPriorites(p, D.questions, id => Prog.boite(id)).slice(0, 8);
  let h = '';
  if (!p) h += '<div class="message">Importe ton bilan de compétences pour un ciblage bien plus précis : il tient compte de tes DS et DM, en vraies conditions.' +
    '<br><button class="bouton petit" style="margin-top:8px" data-act="go" data-h="#/profil">Mon profil</button></div>';
  if (!etats.length) h += '<p>' + (p ? 'Aucune compétence sous 70 % : continue comme ça !' : 'Réponds d\'abord à quelques QCM : l\'appli repérera les points à retravailler.') + '</p>';
  else {
    h += '<button class="bouton plein" data-act="qcmCodes" data-c="' + etats.slice(0, 3).map(e => e.code).join(',') + '">QCM sur mes 3 compétences les plus fragiles</button>';
    etats.forEach(e => {
      const estime = Math.floor(100 * (1 - e.faiblesse));
      const nq = D.questions.filter(q => q.competences.includes(e.code)).length, ne = Exos.deCompetence(e.code).length,
        na = D.parties.filter(x => x.competences.includes(e.code)).length;
      const det = [e.dsPourcent != null ? 'DS/DM : ' + e.dsPourcent + ' %' : null, e.qcmPourcent != null ? 'QCM : ' + e.qcmPourcent + ' % (' + e.qcmVus + ' vus)' : null].filter(x => x).join(' · ');
      const b = (t, n, act) => '<button class="bouton" data-act="' + act + '" data-c="' + e.code + '"' + (n ? '' : ' disabled') + '>' + t + (n ? ' (' + n + ')' : '') + '</button>';
      h += '<div class="comp" style="display:block"><div style="display:flex;gap:10px"><span class="code" style="background:' + couleur(estime) + '">' + e.code + '</span><div class="c">' +
        echapper(intitule(e.code)) + '<div class="d">' + det + '</div></div></div><div class="trois">' + b('QCM', nq, 'qcmCodes') + b('Exercice', ne, 'exoCode') + b('Annale', na, 'annaleCode') + '</div>' +
        '<a class="lien" style="display:block;text-align:right;margin-top:6px" data-act="go" data-h="#/competence/' + e.code + '">Tout sur cette compétence (cours, DS/DM…) ›</a></div>';
    });
    h += '<p class="note">Le classement croise tes DS et DM (60 %) et tes QCM (40 %), en tenant compte du nombre de points et de questions. Il évolue à chaque QCM et à chaque nouveau bilan importé.</p>';
  }
  ecran({ titre: 'Compétences à consolider', sousTitre: p ? 'Bilan du ' + p.dateLisible + ' et tes QCM' : 'D\'après tes réponses aux QCM', html: h });
}
ACT.qcmCodes = el => { if (Colle.demarrerCompetences(el.dataset.c.split(','))) aller('#/colle'); };
ACT.exoCode = el => { const e = auHasard(Exos.deCompetence(el.dataset.c)); if (e) { Exos.fixer([e]); aller('#/exo/0'); } };
ACT.annaleCode = el => {
  const ps = D.parties.filter(x => x.competences.includes(el.dataset.c));
  const p = auHasard(ps.filter(x => !Faites.contient(x.cle))) || auHasard(ps);
  if (p) aller('#/annales/' + encodeURIComponent(p.cle));
};

/* ================= fiche d'une compétence ================= */
/** Fait défiler jusqu'à un élément (encadré du cours, question de devoir) et le met en évidence. */
function viser(el) {
  if (!el) return;
  setTimeout(() => {
    const y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo(0, Math.max(0, y));
    el.classList.add('vise'); setTimeout(() => el.classList.remove('vise'), 2400);
  }, 80);
}
function vCompetence(code) {
  const c = D.ref.find(x => x.code === code);
  if (!c) return ecran({ titre: 'Compétence', html: '<p class="vide">Compétence inconnue.</p>' });
  const p = profil(), n = p ? p.niveaux.find(x => x.code === code) : null;
  const qs = D.questions.filter(q => q.competences.includes(code));
  const vues = qs.filter(q => Prog.boite(q.id) >= 0);
  const qcm = vues.length ? Math.floor(100 * vues.reduce((s, q) => s + Math.min(4, Math.max(0, Prog.boite(q.id))), 0) / (4 * vues.length)) : null;
  const encs = D.formulaire.filter(ch => !estUsuel(ch.id)).concat(D.formulaire.filter(ch => estUsuel(ch.id)))
    .flatMap(ch => ch.encadres).filter(e => (e.competences || []).includes(code));
  const exos = Exos.deCompetence(code);
  const parties = D.parties.filter(x => x.competences.includes(code));
  const dqs = D.devoirs.map(d => [d, d.questions.filter(q => (q.competences || []).includes(code))]).filter(x => x[1].length);
  const pts = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
  const nb = (k, s, pl) => k + ' ' + (k > 1 ? pl : s);

  let h = '';
  const det = [n ? 'DS/DM : ' + n.pourcent + ' % (sur ' + pts(n.bareme) + ' points)' : (p ? 'Pas évaluée dans ton bilan' : 'Bilan non importé'),
    qcm != null ? 'QCM : ' + qcm + ' % (' + vues.length + ' vus)' : null].filter(x => x).join(' · ');
  h += '<div class="comp"><span class="code" style="background:' + (n ? couleur(n.pourcent) : 'var(--doux)') + '">' + code + '</span><div class="c">' +
    echapper(c.intitule) + '<div class="d">' + det + '</div></div></div>';
  // sommaire : un saut vers chaque rubrique
  const rub = [['cours', 'Cours', encs.length], ['colle', 'Colle', qs.length], ['td', 'Exercices', exos.length],
    ['dsdm', 'DS / DM', dqs.reduce((s, x) => s + x[1].length, 0)], ['concours', 'Concours', parties.length]];
  h += '<div class="pastilles">' + rub.map(r => '<span data-act="rubrique" data-r="' + r[0] + '">' + r[1] + ' (' + r[2] + ')</span>').join('') + '</div>';

  // --- cours ---
  h += '<h2 id="r-cours">Le cours</h2>';
  if (!encs.length) h += '<p class="note">Aucun encadré du cours n\'est rattaché à cette compétence.</p>';
  else {
    h += '<p class="note">Les encadrés du cours à connaître. Touche-en un pour le lire.</p>';
    let chap = null;
    encs.forEach(e => {
      if (e.chapitreTitre !== chap) { chap = e.chapitreTitre; h += '<h3>' + echapper(chap) + '</h3>'; }
      const nom = e.nom || e.section.split(' · ').pop() || e.type;
      const lieu = e.section.split(' · ')[0];
      h += '<details class="enc"><summary><span class="ty">' + echapper(e.type) + '</span> ' + echapper(nom) +
        (lieu && lieu !== nom ? '<small class="sous">' + echapper(lieu) + '</small>' : '') + '</summary><div>' + carte(e, true) + '</div></details>';
    });
  }
  // --- colle ---
  h += '<h2 id="r-colle">Colle : questions de cours en QCM</h2>';
  h += '<button class="bouton plein" data-act="qcmCodes" data-c="' + code + '"' + (qs.length ? '' : ' disabled') + '>' +
    (qs.length ? 'QCM sur cette compétence (' + nb(qs.length, 'question', 'questions') + ')' : 'Pas encore de QCM sur cette compétence') + '</button>';
  // --- exercices du TD ---
  h += '<h2 id="r-td">Exercices</h2>';
  if (!exos.length) h += '<p class="note">Aucun exercice n\'est rattaché à cette compétence.</p>';
  exos.forEach(e => {
    h += '<div class="chap" data-act="exoFiche" data-k="' + attr(e.themeId + '#' + e.n) + '"><span class="t">' + echapper(e.titre) +
      '<small class="sous">' + echapper(e.themeTitre) + '</small></span><span class="n">' + points(e.niveau) + '</span></div>';
  });
  // --- DS et DM ---
  h += '<h2 id="r-dsdm">Mes DS et DM</h2>';
  if (!dqs.length) h += '<p class="note">Aucune question de DS ou de DM n\'est rattachée à cette compétence.</p>';
  else {
    const sansFiche = dqs.filter(([d]) => !Devoirs.ratees(d.code)).map(([d]) => d.code);
    if (sansFiche.length) h += '<p class="note">Pour savoir si tu as réussi ces questions, importe le QR code de ta fiche dans <b>Mon profil</b> (manque : ' + echapper(sansFiche.join(', ')) + ').</p>';
    dqs.forEach(([d, l]) => {
      const fiche = Devoirs.ratees(d.code), r = Devoirs.clesRatees(d.code), ok = Devoirs.reussies(d.code);
      h += '<h3>' + echapper(d.titre) + (d.date ? ' <small class="sous">' + echapper(d.date) + '</small>' : '') + '</h3>';
      l.forEach(q => {
        const partie = (d.parties.find(x => x.questions.includes(q)) || {}).nom || '';
        let etat, cl;
        if (!fiche) { etat = 'Non évaluée'; cl = ''; }
        else if (r.has(q.cle)) { etat = ok.has(q.cle) ? 'Ratée · refaite ✓' : 'Ratée'; cl = ok.has(q.cle) ? ' refaite' : ' ratee'; }
        else { etat = 'Réussie'; cl = ' reussie'; }
        h += '<div class="qdv' + cl + '" data-act="go" data-h="#/devoir/' + encodeURIComponent(d.code) + '/q/' + encodeURIComponent(q.id) + '">' +
          '<span class="t">Question ' + echapper(numeroAnnale(q.num)) + (partie && d.parties.length > 1 ? '<small class="sous">' + echapper(partie) + '</small>' : '') +
          '</span><span class="etat">' + etat + '</span><span class="chevron">›</span></div>';
      });
    });
  }
  // --- concours ---
  h += '<h2 id="r-concours">Sujets de concours</h2>';
  if (!parties.length) h += '<p class="note">Aucune partie de sujet n\'est rattachée à cette compétence.</p>';
  parties.forEach(x => {
    const s = D.sujets.find(y => y.code === x.sujet) || {};
    h += '<div class="partie" data-act="go" data-h="#/annales/' + encodeURIComponent(x.cle) + '"><div class="t">' + (s.annee || '') + ' · Épreuve ' + (s.epreuve || '') +
      ' · ' + echapper(x.nom) + (Faites.contient(x.cle) ? ' <span class="ok">✓</span>' : '') + '</div><div class="r">' + echapper(x.resume) + '</div></div>';
  });
  ecran({ titre: code + ' · Compétence', sousTitre: c.chapitre, html: '<div class="fiche">' + h + '</div>' });
}
ACT.rubrique = el => viser($('#r-' + el.dataset.r));
ACT.exoFiche = el => { const e = exoDeCle(el.dataset.k); if (e) { Exos.fixer([e]); aller('#/exo/0'); } };

/* ================= démarrage ================= */
async function demarrer() {
  try {
    const r = await fetch('contenu.json');
    charger(await r.json());
  } catch (e) {
    $('#app').innerHTML = '<p class="vide">Impossible de charger le contenu. Vérifie ta connexion puis recharge la page.</p>';
    return;
  }
  pile.push(location.hash || '#/');
  router();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // Nouvelle version du site installée en arrière-plan : on recharge une fois la page pour l'afficher.
    const avaitUneVersion = !!navigator.serviceWorker.controller;
    let recharge = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (avaitUneVersion && !recharge) { recharge = true; location.reload(); }
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => reg.update()).catch(() => {});
  }
}
demarrer();
