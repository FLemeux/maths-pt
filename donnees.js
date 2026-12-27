// Lecture des fichiers de contenu (mêmes formats que l'appli Android) et mise en forme HTML.
// Portage fidèle de LecteurExos, LecteurQuestions, LecteurAnnales, LecteurFormulaire, Recherche,
// Profil, Referentiel, Priorites et PageExercice.versHtml.
'use strict';

/* ---------- utilitaires ---------- */
function echapper(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function attr(s) { return echapper(s).replace(/"/g, '&quot;'); }
function lignes(t) { return t.split(/\r?\n/); }
function codesCompetences(s) { return (s || '').split(/[\s,]+/).filter(c => /^C\d+$/.test(c)); }
function melanger(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function auHasard(a) { return a.length ? a[Math.floor(Math.random() * a.length)] : null; }
function trimNl(s) { return s.replace(/^[\n\r \t]+|[\n\r \t]+$/g, ''); }

/* ---------- mise en forme (PageExercice.versHtml) ---------- */
function enLigne(s) {
  return echapper(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
function versHtml(src) {
  let out = '';
  const para = [], items = [];
  let code = '', dansCode = false;
  function finPara() {
    if (!para.length) return;
    let texte = para.join(' ');
    const img = /^!\[([^\]]*)]\(([^)]+)\)$/.exec(texte);
    if (img) {
      out += '<figure><img src="' + attr(img[2]) + '" alt="' + attr(img[1]) + '" loading="lazy">';
      if (img[1].trim()) out += '<figcaption>' + enLigne(img[1]) + '</figcaption>';
      out += '</figure>\n';
      para.length = 0; return;
    }
    let r = 0; while (r < texte.length && texte[r] === '>') r++;
    r = Math.min(r, 3);
    if (r > 0) texte = texte.slice(r).replace(/^\s+/, '');
    let classe = '';
    if (r > 0) classe = ' class="r' + r + '"';
    else if (texte.startsWith('(Figure') || texte.startsWith('(Code Python')) classe = ' class="note"';
    out += '<p' + classe + '>' + enLigne(texte) + '</p>\n';
    para.length = 0;
  }
  function finListe() {
    if (!items.length) return;
    out += '<ul>' + items.map(i => '<li>' + enLigne(i) + '</li>').join('') + '</ul>\n';
    items.length = 0;
  }
  function finCode() { out += '<pre><code>' + echapper(code.replace(/\n+$/, '')) + '</code></pre>\n'; code = ''; }
  for (const brut of lignes(src || '')) {
    const l = brut.replace(/\s+$/, '');
    if (l.trimStart().startsWith('```')) {
      if (dansCode) { finCode(); dansCode = false; } else { finPara(); finListe(); dansCode = true; }
      continue;
    }
    if (dansCode) { code += brut + '\n'; continue; }
    if (!l.trim()) { finPara(); finListe(); }
    else if (l.trimStart().startsWith('- ')) { finPara(); items.push(l.trimStart().slice(2)); }
    else if (items.length) items[items.length - 1] += ' ' + l.trim();
    else para.push(l.trim());
  }
  if (dansCode) finCode();
  finPara(); finListe();
  return out;
}

/* ---------- exercices (LecteurExos) ---------- */
function lireTheme(id, texte) {
  let titre = id, description = '';
  const bs = []; let section = null, tampon = '';
  function vider() {
    const b = bs[bs.length - 1], s = trimNl(tampon);
    if (b) { if (section === 'enonce') b.enonce = s; else if (section === 'indication') b.indication = s; else if (section === 'corrige') b.corrige = s; }
    tampon = ''; section = null;
  }
  for (const ligne of lignes(texte)) {
    const l = ligne.trim();
    if (l.startsWith('%%')) continue;
    if (l.startsWith('### ')) { vider(); bs.push({ titre: l.slice(4).trim(), niveau: 1, enonce: '', indication: '', corrige: '', competences: [] }); }
    else if (!bs.length && l.startsWith('@titre ')) titre = l.slice(7).trim();
    else if (!bs.length && l.startsWith('@description ')) description = l.slice(13).trim();
    else if (l.startsWith('@niveau')) { vider(); const b = bs[bs.length - 1]; if (b) b.niveau = Math.min(3, Math.max(1, parseInt(l.slice(7).trim()) || 1)); }
    else if (l.startsWith('@competences')) { vider(); const b = bs[bs.length - 1]; if (b) b.competences = codesCompetences(l.slice(12)); }
    else if (l === '@enonce' || l === '@énoncé') { vider(); section = 'enonce'; }
    else if (l === '@indication') { vider(); section = 'indication'; }
    else if (l === '@corrige' || l === '@corrigé') { vider(); section = 'corrige'; }
    else if (section) tampon += ligne.replace(/\s+$/, '') + '\n';
  }
  vider();
  const exercices = bs.map((b, n) => Object.assign(b, { themeId: id, themeTitre: titre, n: n }));
  return { id, titre, description, exercices };
}

/* ---------- QCM (LecteurQuestions) ---------- */
function lireQuestions(id, texte) {
  let titre = id;
  const bs = []; let section = null, tampon = '';
  function vider() {
    const b = bs[bs.length - 1], s = trimNl(tampon);
    if (b) {
      if (section === 'question') b.enonce = s; else if (section === 'bonne') b.bonne = s;
      else if (section === 'faux') b.fausses.push(s); else if (section === 'explication') b.explication = s;
    }
    tampon = ''; section = null;
  }
  for (const ligne of lignes(texte)) {
    const l = ligne.trim();
    const v = c => l.slice(c.length).trim();
    const b = bs[bs.length - 1];
    if (l.startsWith('%%')) continue;
    if (l.startsWith('### ')) { vider(); bs.push({ id: v('### '), type: 'cours', niveau: 1, notion: '', enonce: '', bonne: '', fausses: [], explication: '', suites: [], notif: '', competences: [] }); }
    else if (!bs.length && l.startsWith('@titre ')) titre = v('@titre ');
    else if (l.startsWith('@type')) { vider(); if (b) b.type = v('@type'); }
    else if (l.startsWith('@niveau')) { vider(); if (b) b.niveau = Math.min(3, Math.max(1, parseInt(v('@niveau')) || 1)); }
    else if (l.startsWith('@notion')) { vider(); if (b) b.notion = v('@notion'); }
    else if (l.startsWith('@suite')) { vider(); if (b) b.suites = v('@suite').split(',').map(x => x.trim()).filter(x => x); }
    else if (l.startsWith('@competences')) { vider(); if (b) b.competences = codesCompetences(v('@competences')); }
    else if (l.startsWith('@notif')) { vider(); if (b) b.notif = v('@notif'); }
    else if (l === '@question') { vider(); section = 'question'; }
    else if (l === '@bonne') { vider(); section = 'bonne'; }
    else if (l === '@faux') { vider(); section = 'faux'; }
    else if (l === '@explication') { vider(); section = 'explication'; }
    else if (section) tampon += ligne.replace(/\s+$/, '') + '\n';
  }
  vider();
  const questions = bs.filter(b => b.enonce.trim() && b.bonne.trim() && b.fausses.length)
    .map(b => Object.assign(b, { chapitreId: id, chapitreTitre: titre }));
  return { id, titre, questions };
}

/* ---------- annales (LecteurAnnales) ---------- */
const TITRES_CHAPITRES = {
  '00': 'Classiques de sup', '01': 'Séries numériques', '02': 'Intégrales généralisées', '03': 'Algèbre linéaire',
  '04': 'Séries entières', '05': 'Déterminants', '06': 'Réduction', '07': 'Équations différentielles',
  '08': 'Courbes planes', '09': 'Espaces probabilisés', '10': 'Espaces préhilbertiens', '11': 'Isométries',
  '12': 'Coniques', '13': 'Plusieurs variables', '14': 'Variables discrètes', '15': 'Intégrales à paramètre',
  '16': 'Courbes et surfaces',
};
function lireAnnale(src) {
  const tete = {}; const parties = [];
  let champsPartie = null, idPartie = '', questions = [], champsQ = null, courant = null, code = '';
  const t = (o, k) => (o && o[k] != null ? o[k].join('\n') : '').trim();
  function fermerQ() {
    if (!champsQ) return;
    questions.push({ num: t(champsQ, 'num'), enonce: t(champsQ, 'enonce'), indication: t(champsQ, 'indication'), resultat: t(champsQ, 'resultat') });
    champsQ = null;
  }
  function fermerPartie() {
    fermerQ();
    const p = champsPartie; if (!p) return;
    parties.push({
      sujet: code, id: idPartie, nom: t(p, 'partie') || idPartie,
      chapitres: t(p, 'chapitres').split(/[\s,]+/).filter(x => x),
      resume: t(p, 'resume'), texte: t(p, 'texte'), questions: questions,
      retirees: t(p, 'retirees'), competences: codesCompetences(t(p, 'competences')),
      cle: code + '#' + idPartie,
    });
    questions = []; champsPartie = null;
  }
  for (const l of lignes(src)) {
    if (l.startsWith('### ')) { fermerPartie(); idPartie = l.slice(4).trim(); champsPartie = {}; courant = null; }
    else if (l.startsWith('@q ') || l.trim() === '@q') {
      fermerQ();
      champsQ = { num: [l.slice(2).trim()], enonce: [] }; courant = champsQ.enonce;
    }
    else if (/^@[a-z]+/.test(l)) {
      const cle = l.slice(1).split(' ')[0].trim();
      const reste = l.slice(1 + cle.length).trim();
      let cible;
      if (champsQ && (cle === 'indication' || cle === 'resultat')) cible = champsQ;
      else if (champsPartie) { fermerQ(); cible = champsPartie; }
      else cible = tete;
      courant = reste ? [reste] : []; cible[cle] = courant;
      if (cible === tete && cle === 'sujet') code = reste;
    }
    else if (courant) courant.push(l);
  }
  fermerPartie();
  // Un champ vide suivi de lignes : la Kotlin met un saut de ligne entre chaque ligne sauf avant la première.
  return { code, titre: t(tete, 'titre') || code, consigne: t(tete, 'consigne'), parties,
    annee: parseInt(code.slice(0, 4)) || 0, epreuve: code.slice(4, 5) };
}
function numeroAnnale(n) {
  if (!n) return '';
  const m = n.split('.');
  return m[0] + '.' + m.slice(1).map(x => ' ' + x + ')').join('');
}

/* ---------- devoirs surveillés (LecteurDevoirs, Ratees, Devoirs.cle) ---------- */
function lireDevoir(src) {
  const tete = {}; const parties = [];
  let champsP = null, idP = '', questions = [], champsQ = null, courant = null;
  const t = (o, k) => (o && o[k] != null ? o[k].join('\n') : '').trim();
  function fermerQ() {
    if (!champsQ) return;
    const id = t(champsQ, 'id');
    questions.push({ id, cle: cleDevoir(id), num: t(champsQ, 'num'), enonce: t(champsQ, 'enonce'), chapeau: t(champsQ, 'chapeau'),
      indication: t(champsQ, 'indication'), corrige: t(champsQ, 'corrige'), competences: codesCompetences(t(champsQ, 'competences')) });
    champsQ = null;
  }
  function fermerP() {
    fermerQ();
    if (!champsP) return;
    parties.push({ id: idP, nom: t(champsP, 'partie') || idP, texte: t(champsP, 'texte'), questions });
    questions = []; champsP = null;
  }
  for (const l of lignes(src)) {
    if (l.startsWith('### ')) { fermerP(); idP = l.slice(4).trim(); champsP = {}; courant = null; }
    else if (l.startsWith('@q ')) {
      fermerQ();
      const m = l.slice(3).trim().split(/\s+/);
      champsQ = { id: [m[0]], num: [m.slice(1).join(' ')], enonce: [] }; courant = champsQ.enonce;
    }
    else if (/^@[a-z]+/.test(l)) {
      const cle = l.slice(1).split(' ')[0].trim();
      const reste = l.slice(1 + cle.length).trim();
      let cible;
      if (champsQ && ['chapeau', 'indication', 'corrige', 'competences'].includes(cle)) cible = champsQ;
      else if (champsP) { fermerQ(); cible = champsP; }
      else cible = tete;
      courant = reste ? [reste] : []; cible[cle] = courant;
    }
    else if (courant) courant.push(l);
  }
  fermerP();
  const code = t(tete, 'devoir');
  return { code, titre: t(tete, 'titre') || code, date: t(tete, 'date'), duree: t(tete, 'duree'), parties,
    questions: parties.flatMap(p => p.questions), ordre: parseInt((/\d+/.exec(code) || ['0'])[0]) };
}
/** « II.Q1d-iii », « II.1.d.iii » et « ii.q1diii » se valent. */
function cleDevoir(id) {
  const i = id.indexOf('.');
  const partie = i > 0 ? id.slice(0, i) : '';
  let q = i > 0 ? id.slice(i + 1) : id;
  if (/^[Qq]/.test(q)) q = q.slice(1);
  return (partie + '|' + q).toLowerCase().replace(/[^a-z0-9|]/g, '');
}
/** « DST3 », « DS3 », « ds 03 », « Devoir 3 », « DEVOIR3 » désignent le même devoir (DM à part). */
function memeDevoir(a, b) {
  const n = x => x.normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^(DEVOIRSURVEILLE|DEVOIRSURTABLE|DEVOIR|DST|DS)(?=\d)/, 'DS').replace(/^(DEVOIRMAISON|DEVOIRLIBRE|DM)(?=\d)/, 'DM').replace(/([A-Z])0+(?=\d)/, '$1');
  return n(a) === n(b);
}
/** QR code d'une fiche de DS : « MPD1;<devoir>;<id1>,<id2>,… ». */
function lireRatees(texte) {
  const t = (texte || '').trim();
  const p = t.split(';');
  if (p.length < 3 || p[0].trim() !== 'MPD1' || !p[1].trim()) return null;
  return { devoir: p[1].trim(), ids: p.slice(2).join(',').split(',').map(x => x.trim()).filter(x => x), brut: t };
}

/* ---------- formulaire et astuces (LecteurFormulaire) ---------- */
function lireFormulaire(chId, src) {
  let titre = chId; const liste = [];
  let id = null, type = '', nom = '', section = '', quand = '', texte = '', exemple = '', anim = '', bloc = null, comps = [];
  function fermer() {
    if (id == null) return;
    liste.push({ id, chapitreId: chId, chapitreTitre: titre, type, nom, section, texte: texte.trim(), quand, exemple: exemple.trim(), anim, competences: comps });
    id = null; type = nom = section = quand = texte = exemple = anim = ''; bloc = null; comps = [];
  }
  for (const ligne of lignes(src)) {
    if (ligne.startsWith('%%')) continue;
    if (ligne.startsWith('@titre ')) titre = ligne.slice(7).trim();
    else if (ligne.startsWith('### ')) { fermer(); id = ligne.slice(4).trim(); }
    else if (id == null) continue;
    else if (ligne.startsWith('@type ')) type = ligne.slice(6).trim();
    else if (ligne.startsWith('@nom ')) nom = ligne.slice(5).trim();
    else if (ligne.startsWith('@section ')) section = ligne.slice(9).trim();
    else if (ligne.startsWith('@quand ')) quand = ligne.slice(7).trim();
    else if (ligne.startsWith('@anim ')) anim = ligne.slice(6).trim();
    else if (ligne.startsWith('@competences')) comps = codesCompetences(ligne.slice(12));
    else if (ligne.trim() === '@texte' || ligne.trim() === '@astuce') bloc = 'texte';
    else if (ligne.trim() === '@exemple') bloc = 'exemple';
    else if (bloc === 'texte') texte += ligne + '\n';
    else if (bloc === 'exemple') exemple += ligne + '\n';
  }
  fermer();
  // le titre peut être lu après des encadrés : on le recopie partout
  liste.forEach(e => e.chapitreTitre = titre);
  return { id: chId, titre, encadres: liste };
}
function estUsuel(id) { return !/^\d/.test(id) || id.startsWith('00'); }

/* ---------- recherche tolérante (Recherche) ---------- */
const MOTS_VIDES = new Set(['le', 'la', 'les', 'l', 'de', 'des', 'du', 'd', 'un', 'une', 'et', 'ou', 'en', 'a', 'au', 'aux',
  'sur', 'pour', 'par', 'avec', 'dans', 'est', 'que', 'qui', 'quoi', 'comment', 'c', 'ce', 'se',
  'formule', 'formules', 'def', 'definition', 'theoreme', 'thm', 'propriete', 'proprietes',
  'rappel', 'cours', 'quel', 'quelle', 'quels', 'quelles']);
const COMMANDES_UTILES = new Set(['ker', 'det', 'tr', 'rg', 'Im', 'im', 'Vect', 'vect', 'card', 'Card', 'cov',
  'exp', 'ln', 'cos', 'sin', 'ch', 'sh', 'sup', 'inf', 'lim']);
function normaliser(s) {
  const sansLatex = String(s).replace(/\\([a-zA-Z]+)/g, (m, nom) => COMMANDES_UTILES.has(nom) ? ' ' + nom + ' ' : ' ');
  const sansAccents = sansLatex.normalize('NFD').replace(/\p{Mn}+/gu, '');
  return sansAccents.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim();
}
function distance(a, b) {
  let prec = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cour = [i];
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      cour[j] = Math.min(prec[j] + 1, cour[j - 1] + 1, prec[j - 1] + c);
    }
    prec = cour;
  }
  return prec[b.length];
}
class Recherche {
  constructor(encadres, lexique) {
    this.encadres = encadres;
    encadres.forEach(e => {
      e.nNom = normaliser(e.nom); e.nSection = normaliser(e.section); e.nChapitre = normaliser(e.chapitreTitre);
      e.nTexte = normaliser(e.texte + ' ' + e.quand); e.nType = normaliser(e.type);
    });
    this.synonymes = new Map();
    for (const g of lexique) for (const e of g) {
      if (!this.synonymes.has(e)) this.synonymes.set(e, new Set());
      g.forEach(x => this.synonymes.get(e).add(x));
    }
    this.expressions = [...this.synonymes.keys()].sort((a, b) => (b.split(' ').length * 100 + b.length) - (a.split(' ').length * 100 + a.length));
  }
  chercher(requete, max = 40) {
    const termes = this.analyser(requete);
    if (!termes.length) return { encadres: [], complet: true, approche: false };
    const exact = this.classer(termes, false, max);
    if (exact.liste.length && exact.n === termes.length) return { encadres: exact.liste, complet: true, approche: false };
    const tol = this.classer(termes, true, max);
    const r = tol.n > exact.n ? tol : exact;
    return { encadres: r.liste, complet: r.n === termes.length, approche: r === tol && tol.n > exact.n };
  }
  classer(termes, fautes, max) {
    const notes = [];
    for (const e of this.encadres) {
      let trouves = 0, score = 0;
      for (const t of termes) {
        let s = 0; for (const v of t.variantes) s = Math.max(s, this.noter(e, v, fautes, t.lexique));
        if (s > 0) { trouves++; score += s; }
      }
      if (trouves > 0) notes.push({ e, trouves, score });
    }
    if (!notes.length) return { liste: [], n: 0 };
    const meilleur = Math.max(...notes.map(n => n.trouves));
    const liste = notes.filter(n => n.trouves === meilleur)
      .sort((a, b) => b.score - a.score || (a.e.id < b.e.id ? -1 : a.e.id > b.e.id ? 1 : 0))
      .slice(0, max).map(n => n.e);
    return { liste, n: meilleur };
  }
  analyser(requete) {
    let reste = ' ' + normaliser(requete) + ' ';
    const termes = [];
    for (const ex of this.expressions) {
      if (reste.includes(' ' + ex + ' ')) {
        termes.push({ variantes: this.synonymes.get(ex), lexique: true });
        reste = reste.split(' ' + ex + ' ').join(' ');
      }
    }
    reste.split(' ').filter(x => x && !MOTS_VIDES.has(x)).forEach(x => termes.push({ variantes: new Set([x]), lexique: false }));
    return termes;
  }
  noter(e, ex, f, lx) {
    let s = 0;
    if (this.contient(e.nNom, ex, f, lx)) s += 8;
    if (this.contient(e.nSection, ex, f, lx)) s += 4;
    if (this.contient(e.nChapitre, ex, f, lx)) s += 3;
    if (this.contient(e.nType, ex, f, lx)) s += 2;
    if (this.contient(e.nTexte, ex, f, lx)) s += 1;
    return s;
  }
  contient(champ, ex, fautes, lexique) {
    if (!champ) return false;
    if (ex.includes(' ')) return (' ' + champ + ' ').includes(' ' + ex + ' ');
    if (lexique && ex.length < 6) return champ.split(' ').some(m => m === ex);
    return champ.split(' ').some(m => this.correspond(m, ex, fautes));
  }
  correspond(mot, ex, fautes) {
    if (mot === ex) return true;
    if (ex.length >= 3 && mot.startsWith(ex)) return true;
    if (fautes && ex.length >= 5 && mot.length >= ex.length - 1) {
      if (distance(mot.slice(0, ex.length), ex) <= 1) return true;
      if (mot.length <= ex.length + 1 && distance(mot, ex) <= 1) return true;
    }
    return false;
  }
}
function lireLexique(t) {
  return lignes(t || '').filter(l => l.trim() && !l.startsWith('%%'))
    .map(l => l.split(',').map(normaliser).filter(x => x)).filter(g => g.length);
}

/* ---------- profil de compétences (Profil, Referentiel, Priorites) ---------- */
function lireProfil(texte) {
  const t = (texte || '').trim();
  const p = t.split(';').map(x => x.trim());
  if (p.length < 3 || p[0] !== 'MPT1' || !/^\d{4}-\d{2}-\d{2}$/.test(p[1])) return null;
  const niveaux = [];
  for (const x of p.slice(3).filter(x => x)) {
    const m = /^(C\d{1,3}):(\d{1,3})\/(\d+(?:\.\d+)?)$/.exec(x);
    if (!m) return null;
    niveaux.push({ code: m[1], pourcent: Math.min(100, Math.max(0, +m[2])), bareme: +m[3] });
  }
  if (!niveaux.length) return null;
  return { date: p[1], devoirs: p[2].split(',').map(x => x.trim()).filter(x => x), niveaux, brut: t,
    dateLisible: p[1].split('-').reverse().join('/') };
}
function lireReferentiel(t) {
  const liste = []; let pole = '', chapitre = '';
  for (const l of lignes(t || '')) {
    const s = l.trim();
    if (!s || s.startsWith('%%')) continue;
    if (s.startsWith('## ')) pole = s.slice(3);
    else if (s.startsWith('# ')) chapitre = s.slice(2);
    else if (s.includes('|')) { const i = s.indexOf('|'); liste.push({ code: s.slice(0, i).trim(), intitule: s.slice(i + 1).trim(), pole, chapitre }); }
  }
  return liste;
}
function classerPriorites(profil, questions, boite, aTravailler = true) {
  const parCode = new Map();
  questions.forEach(q => q.competences.forEach(c => { if (!parCode.has(c)) parCode.set(c, []); parCode.get(c).push(q); }));
  const codes = [...new Set([...(profil ? profil.niveaux.map(n => n.code) : []), ...parCode.keys()])];
  const res = [];
  for (const c of codes) {
    const n = profil ? profil.niveaux.find(x => x.code === c) : null;
    const vues = (parCode.get(c) || []).filter(q => boite(q.id) >= 0);
    const qcm = vues.length ? vues.reduce((s, q) => s + Math.min(4, Math.max(0, boite(q.id))), 0) / (4 * vues.length) : null;
    const cDs = n ? 0.6 * Math.max(0.2, Math.min(1, n.bareme / 10)) : 0;
    const cQ = qcm == null ? 0 : 0.4 * Math.min(1, vues.length / 5);
    if (cDs + cQ === 0) continue;
    const f = (cDs * (1 - (n ? n.pourcent : 0) / 100) + cQ * (1 - (qcm || 0))) / (cDs + cQ);
    res.push({ code: c, dsPourcent: n ? n.pourcent : null, dsBareme: n ? n.bareme : 0,
      qcmPourcent: qcm == null ? null : Math.floor(qcm * 100), qcmVus: vues.length, faiblesse: f });
  }
  return res.filter(e => !aTravailler || e.faiblesse > 0.3).sort((a, b) => b.faiblesse - a.faiblesse || b.dsBareme - a.dsBareme);
}
