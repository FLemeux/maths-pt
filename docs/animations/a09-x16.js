/* Chapitre 9 : dénombrement (p-listes, arrangements, permutations, combinaisons, Pascal, dérangements). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function lerp(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
  function ext(o, base) { for (var k in base) o[k] = base[k]; return o; }
  // Boule : cercle teinté + lettre ; « centre » peut dépendre de (n, u, s)
  function boule(centre, lettre, col, base, r) {
    r = r || 0.4;
    var C = typeof centre === 'function' ? centre : function () { return centre; };
    return [
      ext({ type: 'param', t: [0, 2 * Math.PI], points: 40, f: function (t, n, u) { var c = C(n, u); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; }, couleur: col, remplir: 0.16, epaisseur: 2 }, base),
      ext({ type: 'tex', tex: lettre, en: function (n, u) { return C(n, u); }, pos: 'c', couleur: col }, base)
    ];
  }
  function caseVide(cx, cy, base) {
    var d = 0.62;
    return ext({ type: 'polygone', sommets: [[cx - d, cy - d], [cx + d, cy - d], [cx + d, cy + d], [cx - d, cy + d]], couleur: 'gris', epaisseur: 1.8 }, base);
  }
  var COLS = { a: 'bleu', b: 'orange', c: 'vert', d: 'violet' };
  var RES = { a: [3.5, 5.3], b: [4.6, 5.3], c: [5.7, 5.3], d: [6.8, 5.3] };
  var SLOT = [[3, 2.4], [5, 2.4], [7, 2.4]];
  function decor(avecRemise) {
    var o = [{ type: 'tex', tex: 'E', en: [2.2, 5.3], pos: 'c', couleur: 'encre', de: 0 }];
    SLOT.forEach(function (p, i) {
      o.push(caseVide(p[0], p[1], { de: 0 }));
      o.push({ type: 'tex', tex: 'x_' + (i + 1), en: [p[0], p[1] + 0.65], pos: 'n', couleur: 'gris', de: 0 });
    });
    return o;
  }

  /* ---------- p-listes ---------- */
  var MOT1 = ['b', 'd', 'b'];
  var o1 = decor(true);
  'abcd'.split('').forEach(function (l) { o1 = o1.concat(boule(RES[l], l, COLS[l], { de: 0 })); });
  MOT1.forEach(function (l, i) {
    o1 = o1.concat(boule(function (n, u) { return lerp(RES[l], SLOT[i], u); }, l, COLS[l], { de: i + 1, t0: 0, t1: 0.05, m0: 0.15, m1: 0.6 }));
    o1.push({ type: 'tex', tex: '4\\text{ choix}', en: [SLOT[i][0], 1.15], pos: 'c', couleur: 'rouge', de: i + 1, t0: 0.65 });
  });
  o1.push({ type: 'tex', tex: '4\\times4\\times4=4^3=64', en: [5, 0.1], pos: 'c', couleur: 'rouge', de: 4, t0: 0.1 });
  A['a09-x01'] = {
    titre: 'Les $p$-listes : $n^p$',
    repere: { ortho: true, axes: false, x: [1.4, 8.6], y: [-0.5, 6.1] },
    objets: o1,
    lignes: [
      { tex: '$E=\\{a,b,c,d\\}$ ; une $3$-liste est un triplet $(x_1,x_2,x_3)\\in E^3$', de: 0, t0: 0.2 },
      { tex: 'Chaque case se remplit avec n\'importe quel élément de $E$ : les répétitions sont permises.', de: 1, t0: 0.6, petit: true, garde: true },
      { tex: 'L\'ordre compte : $(b,d,b)\\neq(b,b,d)$.', de: 3, t0: 0.7, petit: true, garde: true },
      { tex: '$\\operatorname{card}(E^p)=n^p$', de: 4, t0: 0.1, encadre: true, garde: true },
      { tex: 'Modèles : tirages successifs avec remise, mots de $p$ lettres, applications de $[\\![1,p]\\!]$ dans $E$', de: 4, t0: 0.4, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un ensemble à $4$ éléments et $3$ cases à remplir.' },
      { duree: 3, pause: 1, texte: 'Première case : $4$ choix. L\'élément reste disponible.' },
      { duree: 3, pause: 1, texte: 'Deuxième case : encore $4$ choix.' },
      { duree: 3, pause: 1.5, texte: 'Troisième case : $4$ choix, et on peut reprendre $b$.' },
      { duree: 3, texte: 'Principe multiplicatif.' }
    ]
  };

  /* ---------- arrangements ---------- */
  var MOT2 = ['b', 'd', 'a'], NB = ['4', '3', '2'];
  var o2;
  o2 = decor(false);
  'abcd'.split('').forEach(function (l) {
    var i = MOT2.indexOf(l);
    if (i < 0) { o2 = o2.concat(boule(RES[l], l, COLS[l], { de: 0 })); return; }
    o2 = o2.concat(boule(RES[l], l, COLS[l], { de: 0, jusqua: i + 1, reste: 0 }));
    o2 = o2.concat(boule(function (n, u) { return lerp(RES[l], SLOT[i], u); }, l, COLS[l], { de: i + 1, t0: 0, t1: 0.02, m0: 0.15, m1: 0.6 }));
    o2.push({ type: 'tex', tex: NB[i] + '\\text{ choix}', en: [SLOT[i][0], 1.15], pos: 'c', couleur: 'rouge', de: i + 1, t0: 0.65 });
  });
  o2.push({ type: 'tex', tex: '4\\times3\\times2=\\frac{4!}{(4-3)!}=24', en: [5, 0.05], pos: 'c', couleur: 'rouge', de: 4, t0: 0.1 });
  A['a09-x02'] = {
    titre: 'Les arrangements : $\\frac{n!}{(n-p)!}$',
    repere: { ortho: true, axes: false, x: [1.4, 8.6], y: [-0.6, 6.1] },
    objets: o2,
    lignes: [
      { tex: 'Arrangement : $p$-liste d\'éléments deux à deux distincts', de: 0, t0: 0.2 },
      { tex: 'Un élément placé n\'est plus disponible : le nombre de choix diminue de $1$ à chaque case.', de: 1, t0: 0.6, petit: true, garde: true },
      { tex: 'Nombre d\'arrangements de $p$ éléments parmi $n$ : $n(n-1)\\cdots(n-p+1)=\\frac{n!}{(n-p)!}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Modèles : tirages successifs sans remise, injections de $[\\![1,p]\\!]$ dans $E$', de: 4, t0: 0.4, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Mêmes cases, mais on retire l\'élément choisi.' },
      { duree: 3, pause: 1, texte: 'Première case : $4$ choix.' },
      { duree: 3, pause: 1, texte: 'Deuxième case : il ne reste que $3$ éléments.' },
      { duree: 3, pause: 1.5, texte: 'Troisième case : $2$ choix.' },
      { duree: 3, texte: 'La formule.' }
    ]
  };

  /* ---------- permutations : arbre ---------- */
  var o3 = [{ type: 'point', en: [0.5, 3], couleur: 'encre', de: 0 }];
  var L1 = { a: 5, b: 3, c: 1 };
  'abc'.split('').forEach(function (x) {
    var y1 = L1[x];
    o3.push({ type: 'segment', de_pt: [0.6, 3], vers: [2.7, y1], couleur: 'gris', epaisseur: 1.6, de: 1, t0: 0.1 });
    o3.push({ type: 'tex', tex: x, en: [3, y1], pos: 'c', couleur: COLS[x], de: 1, t0: 0.3 });
    'abc'.replace(x, '').split('').forEach(function (y, j) {
      var y2 = y1 + (j ? -0.5 : 0.5);
      o3.push({ type: 'segment', de_pt: [3.3, y1], vers: [5.2, y2], couleur: 'gris', epaisseur: 1.6, de: 2, t0: 0.1 });
      o3.push({ type: 'tex', tex: y, en: [5.5, y2], pos: 'c', couleur: COLS[y], de: 2, t0: 0.3 });
      var z = 'abc'.replace(x, '').replace(y, '');
      o3.push({ type: 'segment', de_pt: [5.8, y2], vers: [7.4, y2], couleur: 'gris', epaisseur: 1.6, de: 3, t0: 0.1 });
      o3.push({ type: 'tex', tex: z, en: [7.7, y2], pos: 'c', couleur: COLS[z], de: 3, t0: 0.3 });
      o3.push({ type: 'tex', tex: x + y + z, en: [9.2, y2], pos: 'c', couleur: 'encre', de: 3, t0: 0.6 });
    });
  });
  [['3', 1.7, 4.6], ['2', 4.3, 5.75], ['1', 6.6, 5.85]].forEach(function (e, i) {
    o3.push({ type: 'tex', tex: '\\times' + e[0], en: [e[1], e[2]], pos: 'c', couleur: 'rouge', de: i + 1, t0: 0.5 });
  });
  A['a09-x03'] = {
    titre: 'Les permutations : $n!$',
    repere: { ortho: true, axes: false, x: [0, 10], y: [0.1, 6.1] },
    objets: o3,
    lignes: [
      { tex: 'Ranger les $3$ lettres $a,b,c$ dans un ordre : arbre des choix successifs', de: 0, t0: 0.2 },
      { tex: '$3$ choix pour la première place,', de: 1, t0: 0.5, petit: true },
      { tex: 'puis $2$ pour la deuxième,', de: 2, t0: 0.5, petit: true },
      { tex: 'puis $1$ : chaque chemin donne une permutation, $3\\times2\\times1=6$ feuilles', de: 3, t0: 0.6, petit: true, garde: true },
      { tex: 'Nombre de permutations d\'un ensemble à $n$ éléments : $n!$', de: 4, t0: 0.1, encadre: true, garde: true },
      { tex: 'Cas $p=n$ des arrangements ; ce sont aussi les bijections de $E$ dans $E$.', de: 4, t0: 0.4, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'On construit l\'arbre de gauche à droite.' },
      { duree: 2.5, pause: 1.5, texte: 'Premier niveau.' },
      { duree: 2.5, pause: 1.5, texte: 'Deuxième niveau : la lettre déjà prise est exclue.' },
      { duree: 3, pause: 2, texte: 'Troisième niveau : plus de choix.' },
      { duree: 2.5, texte: 'Le nombre de feuilles.' }
    ]
  };

  /* ---------- combinaisons : paquets de p! arrangements ---------- */
  var MOTS = [];
  'abcd'.split('').forEach(function (x) { 'abcd'.split('').forEach(function (y) { 'abcd'.split('').forEach(function (z) {
    if (x !== y && y !== z && x !== z) MOTS.push(x + y + z);
  }); }); });
  var PARTIES = ['abc', 'abd', 'acd', 'bcd'], CP = ['bleu', 'orange', 'vert', 'violet'];
  function partie(w) { return w.split('').sort().join(''); }
  function posGrille(c, r) { return [0.9 + 1.75 * c, 5 - 1.25 * r]; }
  var o4 = [], dejaVu = {};
  MOTS.forEach(function (w, i) {
    var k = PARTIES.indexOf(partie(w));
    dejaVu[k] = (dejaVu[k] || 0) + 1;
    var p0 = posGrille(i % 6, Math.floor(i / 6)), p1 = posGrille(dejaVu[k] - 1, k);
    o4.push({ type: 'tex', tex: w, en: p0, pos: 'c', couleur: function (n, u, s) { return s >= 2 ? CP[k] : 'encre'; },
      de: 1, t0: 0.05 + 0.7 * i / 24, t1: 0.1 + 0.7 * i / 24, jusqua: 3, reste: 0 });
    o4.push({ type: 'tex', tex: w, en: function (n, u) { return lerp(p0, p1, u); }, pos: 'c', couleur: CP[k], de: 3, t0: 0, t1: 0.02, m0: 0.1, m1: 0.65 });
  });
  PARTIES.forEach(function (P, k) {
    var y = 5 - 1.25 * k;
    o4.push({ type: 'polygone', sommets: [[0.2, y - 0.45], [10.4, y - 0.45], [10.4, y + 0.45], [0.2, y + 0.45]], couleur: CP[k], epaisseur: 1.6, remplir: 0.06, de: 3, t0: 0.7 });
    o4.push({ type: 'tex', tex: '\\{' + P.split('').join(',') + '\\}', en: [11.6, y], pos: 'c', couleur: CP[k], de: 3, t0: 0.8 });
  });
  A['a09-x04'] = {
    titre: 'Combinaisons et arrangements : des paquets de $p!$',
    repere: { ortho: true, axes: false, x: [0, 12.6], y: [0.75, 5.6] },
    objets: o4,
    lignes: [
      { tex: 'Choisir $3$ lettres parmi $\\{a,b,c,d\\}$', de: 0, t0: 0.2 },
      { tex: 'Si l\'ordre compte (arrangements) : $4\\times3\\times2=24$ mots', de: 1, t0: 0.3, garde: true },
      { tex: 'Chaque partie à $3$ éléments donne $3!=6$ mots (même couleur).', de: 2, t0: 0.2, garde: true },
      { tex: 'On oublie l\'ordre : paquets de $3!$, donc $\\binom43=\\frac{24}{3!}=4$', de: 3, t0: 0.75, couleur: 'rouge', garde: true },
      { tex: '$\\binom np=\\frac1{p!}\\cdot\\frac{n!}{(n-p)!}=\\frac{n!}{p!\\,(n-p)!}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Tirage simultané (une main de cartes) : combinaisons. Tirages successifs sans remise : arrangements.', de: 4, t0: 0.4, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Deux façons de compter les mêmes choix.' },
      { duree: 5, pause: 1.5, texte: 'Tous les arrangements de $3$ lettres.' },
      { duree: 2, pause: 2.5, texte: 'On colore selon l\'ensemble des lettres utilisées.' },
      { duree: 5, pause: 2.5, texte: 'On regroupe : chaque paquet est une seule combinaison.' },
      { duree: 3, texte: 'La formule.' }
    ]
  };

  /* ---------- triangle de Pascal ---------- */
  function bin(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function pPos(n, k) { return [6.5 + 1.15 * (k - n / 2), 6 - 0.85 * n]; }
  var o5 = [];
  for (var nn = 0; nn <= 6; nn++) for (var kk = 0; kk <= nn; kk++) {
    o5.push({ type: 'tex', tex: String(bin(nn, kk)), en: pPos(nn, kk), pos: 'c', couleur: function (n, u, s) { return 'encre'; }, de: 1, t0: 0.05 + 0.75 * nn / 7, t1: 0.15 + 0.75 * nn / 7 });
  }
  function cercle(c, coul, de) { return { type: 'param', t: [0, 2 * Math.PI], points: 40, f: function (t) { return [c[0] + 0.38 * Math.cos(t), c[1] + 0.38 * Math.sin(t)]; }, couleur: coul, epaisseur: 2.2, de: de, t0: 0.1 }; }
  o5.push(cercle(pPos(4, 1), 'bleu', 2), cercle(pPos(4, 2), 'orange', 2), cercle(pPos(5, 2), 'rouge', 2));
  o5.push({ type: 'vecteur', depuis: lerp(pPos(4, 1), pPos(5, 2), 0.3), vers: lerp(pPos(4, 1), pPos(5, 2), 0.62), couleur: 'bleu', epaisseur: 2, de: 2, t0: 0.35 });
  o5.push({ type: 'vecteur', depuis: lerp(pPos(4, 2), pPos(5, 2), 0.3), vers: lerp(pPos(4, 2), pPos(5, 2), 0.62), couleur: 'orange', epaisseur: 2, de: 2, t0: 0.35 });
  for (var r = 0; r <= 6; r++) o5.push({ type: 'tex', tex: 'n=' + r, en: [0.2, 6 - 0.85 * r], pos: 'e', couleur: 'gris', de: 1, t0: 0.05 + 0.75 * r / 7 });
  A['a09-x05'] = {
    titre: 'Le triangle de Pascal',
    repere: { ortho: true, axes: false, x: [0, 13], y: [0.6, 6.4] },
    objets: o5,
    lignes: [
      { tex: '$\\binom np$ : nombre de parties à $p$ éléments d\'un ensemble à $n$ éléments', de: 0, t0: 0.2 },
      { tex: 'Chaque nombre est la somme des deux nombres au-dessus.', de: 1, t0: 0.6, petit: true },
      { tex: '$\\binom{n-1}{p-1}+\\binom{n-1}{p}=\\binom np$ ; ici $\\binom41+\\binom42=4+6=10=\\binom52$', de: 2, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: 'Preuve : une partie à $p$ éléments de $[\\![1,n]\\!]$ contient $n$ ($p-1$ éléments à choisir parmi $n-1$) ou ne le contient pas ($p$ parmi $n-1$).', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: 'Symétrie $\\binom np=\\binom n{n-p}$ (complémentaire) ; somme d\'une ligne : $\\sum_{p=0}^n\\binom np=2^n$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Les coefficients binomiaux, ligne par ligne.' },
      { duree: 5, pause: 1.5, texte: 'Le triangle se construit de proche en proche.' },
      { duree: 3, pause: 2.5, texte: 'La relation de Pascal.' },
      { duree: 3, pause: 3, texte: 'Une preuve par dénombrement, sans calcul.' },
      { duree: 2.5, texte: 'Deux autres propriétés à lire sur le triangle.' }
    ]
  };

  /* ---------- dérangements ---------- */
  var PERM = ['123', '132', '213', '231', '312', '321'], o6 = [];
  ['1', '2', '3'].forEach(function (d, j) { o6.push({ type: 'tex', tex: '\\sigma(' + d + ')', en: [1.4 + 1.3 * j, 6], pos: 'c', couleur: 'gris', de: 1, t0: 0 }); });
  PERM.forEach(function (w, i) {
    var y = 5.15 - 0.85 * i, der = [0, 1, 2].every(function (j) { return w[j] !== String(j + 1); });
    w.split('').forEach(function (ch, j) {
      var fixe = ch === String(j + 1);
      o6.push({ type: 'tex', tex: ch, en: [1.4 + 1.3 * j, y], pos: 'c', couleur: function (n, u, s) { return s >= 2 && fixe ? 'rouge' : 'encre'; }, de: 1, t0: 0.1 + 0.1 * i });
    });
    if (der) o6.push({ type: 'polygone', sommets: [[0.75, y - 0.38], [4.65, y - 0.38], [4.65, y + 0.38], [0.75, y + 0.38]], couleur: 'vert', epaisseur: 2, remplir: 0.1, de: 3, t0: 0.2 });
  });
  A['a09-x16'] = {
    titre: 'Les dérangements',
    repere: { ortho: true, axes: false, x: [0.3, 5.6], y: [0.5, 6.4] },
    objets: o6,
    lignes: [
      { tex: 'Dérangement : permutation sans point fixe ($n$ lettres dans $n$ enveloppes, aucune à la bonne place). $D_n$ = leur nombre.', de: 0, t0: 0.2, petit: true },
      { tex: 'Les $3!=6$ permutations de $\\{1,2,3\\}$ ; en rouge, les points fixes.', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: '$D_3=2$, $\\ D_1=0$, $D_2=1$ (on pose $D_0=1$)', de: 3, t0: 0.3, couleur: 'vert', garde: true },
      { tex: '$1$ va en $k\\neq1$ ($n-1$ choix) ; si $k$ va en $1$, il reste un dérangement de $n-2$ éléments, sinon de $n-1$ :', de: 4, t0: 0.1, petit: true, garde: true },
      { tex: '$D_n=(n-1)(D_{n-1}+D_{n-2})$ : $2,\\,9,\\,44,\\,265,\\dots$', de: 4, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '$u_n=\\frac{D_n}{n!}$ : $u_n-u_{n-1}=\\frac{(-1)^n}{n!}$, donc $u_n=\\sum_{k=0}^n\\frac{(-1)^k}{k!}\\underset{n\\to\\infty}{\\longrightarrow}\\frac1e$', de: 5, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Avec une permutation uniforme : probabilité d\'aucun point fixe proche de $0{,}37$, quel que soit $n$ grand.', de: 5, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le problème des enveloppes.' },
      { duree: 2.5, pause: 1, texte: 'Toutes les permutations pour $n=3$.' },
      { duree: 2, pause: 1.5, texte: 'Les points fixes.' },
      { duree: 2, pause: 2, texte: 'Les dérangements.' },
      { duree: 4, pause: 3, texte: 'Une relation de récurrence, en regardant où va $1$.' },
      { duree: 4, texte: 'Limite : $n(u_n-u_{n-1})=-(u_{n-1}-u_{n-2})$, puis télescopage.' }
    ]
  };
})();
