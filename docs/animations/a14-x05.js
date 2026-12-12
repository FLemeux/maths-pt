/* Chapitre 14 : variables aléatoires discrètes (animations avec figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function ext(o, b) { for (var k in b) o[k] = b[k]; return o; }
  function barres(L, coul, base) { return ext({ type: 'rects', liste: L, couleur: coul, opacite: 0.45 }, base); }
  function xt(a, b) { var T = []; for (var k = a; k <= b; k++) T.push([k, String(k)]); return T; }
  var p = 0.4, q = 1 - p;
  function geo(k) { return Math.pow(q, k - 1) * p; }

  /* ---------- loi géométrique ---------- */
  var Lg = [];
  for (var k = 1; k <= 10; k++) Lg.push([k - 0.35, k + 0.35, geo(k)]);
  A['a14-x01'] = {
    titre: 'Loi géométrique : temps d\'attente du premier succès',
    repere: { x: [0, 10.8], y: [0, 0.46], marge: 64, xticks: xt(1, 10), yticks: [[0.4, '0,4'], [0.2, '0,2']] },
    objets: [
      ext(barres(Lg, 'bleu', { de: 1, cascade: true }), {}),
      { type: 'segment', de_pt: [2.5, 0], vers: [2.5, 0.44], couleur: 'rouge', epaisseur: 2, pointille: '6 4', de: 3, t0: 0.2 },
      { type: 'tex', tex: 'E(X)=\\frac1p=2{,}5', en: [2.6, 0.42], pos: 'e', couleur: 'rouge', de: 3, t0: 0.3 }
    ],
    lignes: [
      { tex: 'Épreuves de Bernoulli indépendantes de paramètre $p$ ; $X$ : rang du premier succès', de: 0, t0: 0.2, petit: true },
      { tex: '$(X=k)$ : $k-1$ échecs puis un succès, $\\ P(X=k)=(1-p)^{k-1}p$ ($k\\geq1$)', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\sum_{k\\geq1}(1-p)^{k-1}p=\\frac{p}{1-(1-p)}=1$ ; ici $p=0{,}4$', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: '$E(X)=\\sum_{k\\geq1}kp\\,q^{k-1}=\\frac p{(1-q)^2}=\\frac1p$ en dérivant $\\sum x^k=\\frac1{1-x}$', de: 3, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: '$X\\sim\\mathcal G(p)$ : $E(X)=\\frac1p$, $\\ V(X)=\\frac{1-p}{p^2}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On répète jusqu\'au premier succès.' },
      { duree: 5, pause: 2, texte: 'Les probabilités décroissent géométriquement.' },
      { duree: 2.5, pause: 1.5, texte: 'Une loi de probabilité : la somme vaut $1$.' },
      { duree: 3.5, pause: 2.5, texte: 'L\'espérance par dérivation d\'une série entière.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };

  /* ---------- absence de mémoire ---------- */
  var n0 = 3, sc = 1 / Math.pow(q, n0);
  A['a14-x02'] = {
    titre: 'La loi géométrique est sans mémoire',
    repere: { x: [0, 10.8], y: [0, 0.46], marge: 64, xticks: xt(1, 10), yticks: [[0.4, '0,4'], [0.2, '0,2']] },
    objets: [
      barres(Lg.slice(0, n0), 'bleu', { de: 0, opacite: 0.3 }),
      barres(Lg.slice(n0), 'bleu', { de: 0, jusqua: 1, reste: 0 }),
      barres(Lg.slice(n0), 'orange', { de: 1, t0: 0, t1: 0.2, jusqua: 2, reste: 0 }),
      { type: 'rects', couleur: 'orange', opacite: 0.5, de: 2, t0: 0, t1: 0.02,
        liste: function (n, u) { var L = []; for (var k = n0 + 1; k <= 10; k++) L.push([k - 0.35 - n0 * u, k + 0.35 - n0 * u, geo(k) * (1 + (sc - 1) * u)]); return L; }, m0: 0.1, m1: 0.8 },
      barres(Lg, 'bleu', { de: 3, t0: 0.1, opacite: 0, trait: 1, epaisseur: 2.4 })
    ],
    lignes: [
      { tex: '$X\\sim\\mathcal G(p)$ : $P(X>n)=(1-p)^n$ ($n$ échecs de suite)', de: 0, t0: 0.2 },
      { tex: 'On sait que $X>3$ : on ne garde que les barres orange.', de: 1, t0: 0.2, petit: true, garde: true },
      { tex: 'On décale de $3$ et on divise par $P(X>3)=q^3$ (conditionnement)', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'On retrouve exactement la loi de départ : $P_{(X>n)}(X>n+k)=\\frac{q^{n+k}}{q^n}=q^k=P(X>k)$', de: 3, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'Après $n$ échecs, l\'attente restante a la même loi qu\'au départ', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Réciproquement, une variable à valeurs dans $\\mathbb N^*$ sans mémoire suit une loi géométrique.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'La loi géométrique de paramètre $0{,}4$.' },
      { duree: 2, pause: 1.5, texte: 'On conditionne par $X>3$.' },
      { duree: 6, pause: 1.5, texte: 'On recale à l\'origine et on renormalise.' },
      { duree: 3, pause: 2.5, texte: 'Les barres coïncident avec la loi initiale.' },
      { duree: 3, texte: 'Interprétation.' }
    ]
  };

  /* ---------- binomiale vers Poisson ---------- */
  var lam = 3;
  function C(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  function bino(n, k) { var pp = lam / n; return k > n ? 0 : C(n, k) * Math.pow(pp, k) * Math.pow(1 - pp, n - k); }
  function poiss(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return Math.exp(-lam) * Math.pow(lam, k) / f; }
  function LB(n) { var L = []; for (var k = 0; k <= 10; k++) L.push([k - 0.35, k + 0.35, bino(n, k)]); return L; }
  var pts = [];
  for (var j = 0; j <= 10; j++) pts.push({ type: 'point', en: [j, poiss(j)], couleur: 'rouge', rayon: 5, de: 0, t0: 0.2 + 0.05 * j });
  A['a14-x03'] = {
    titre: 'De la binomiale à la loi de Poisson',
    repere: { x: [-0.7, 10.7], y: [0, 0.42], marge: 64, xticks: xt(0, 10), yticks: [[0.4, '0,4'], [0.2, '0,2']] },
    objets: pts.concat([
      barres(LB(5), 'bleu', { de: 1, t0: 0.1, jusqua: 2, reste: 0 }),
      barres(LB(12), 'bleu', { de: 2, t0: 0, jusqua: 3, reste: 0 }),
      barres(LB(60), 'bleu', { de: 3, t0: 0 })
    ]),
    mesure: function (n, s) { return ['Points rouges : $\\mathcal P(3)$', '$\\mathcal B(5,\\frac35)$', '$\\mathcal B(12,\\frac3{12})$', '$\\mathcal B(60,\\frac3{60})$', ''][s]; },
    lignes: [
      { tex: '$\\mathcal P(\\lambda)$ : $P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}$ ; ici $\\lambda=3$ (points rouges)', de: 0, t0: 0.2 },
      { tex: '$X_n\\sim\\mathcal B\\left(n,\\frac\\lambda n\\right)$ : beaucoup d\'épreuves, succès rares, $E(X_n)=\\lambda$ constant', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Les barres se rapprochent des points quand $n$ grandit.', de: 2, t0: 0.2, petit: true, garde: true },
      { tex: '$\\binom nk\\frac{\\lambda^k}{n^k}\\left(1-\\frac\\lambda n\\right)^{n-k}$ ; $\\ \\frac{\\binom nk}{n^k}\\to\\frac1{k!}$, $\\ \\left(1-\\frac\\lambda n\\right)^{n}\\to e^{-\\lambda}$', de: 3, t0: 0.3, couleur: 'bleu', garde: true },
      { tex: '$P(X_n=k)\\underset{n\\to\\infty}{\\longrightarrow}e^{-\\lambda}\\frac{\\lambda^k}{k!}$ : loi des événements rares', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: '$X\\sim\\mathcal P(\\lambda)$ : $E(X)=V(X)=\\lambda$.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La loi de Poisson de paramètre $3$.' },
      { duree: 2.5, pause: 2, texte: 'Une binomiale avec peu d\'épreuves.' },
      { duree: 2.5, pause: 2, texte: 'Plus d\'épreuves, de probabilité plus petite.' },
      { duree: 3.5, pause: 2.5, texte: 'Presque confondues.' },
      { duree: 2.5, texte: 'Le résultat.' }
    ]
  };

  /* ---------- E(X) = Σ P(X ≥ j) ---------- */
  var PAL = ['bleu', 'orange', 'vert', 'violet', 'rouge', '#8a6d3b', '#3b8a85', '#9c9c3b', '#777'];
  function pg(k) { return Math.pow(0.5, k); }
  var o4 = [];
  for (var jj = 1; jj <= 6; jj++) {
    var bas = 0;
    for (var kk = jj; kk <= 9; kk++) {
      var h = pg(kk);
      o4.push({ type: 'rects', liste: [[jj - 0.38, jj + 0.38, bas + h, bas]], couleur: PAL[kk - 1], opacite: function (k) { return function () { return 0.5; }; }(kk), de: jj === 1 ? 1 : 2, t0: jj === 1 ? 0.1 + 0.08 * (kk - 1) : 0.05 + 0.15 * (jj - 2), epaisseur: 1 });
      bas += h;
    }
  }
  for (var c3 = 1; c3 <= 3; c3++) {
    var b3 = 0; for (var i3 = c3; i3 < 3; i3++) b3 += pg(i3);
    o4.push({ type: 'rects', liste: [[c3 - 0.38, c3 + 0.38, b3 + pg(3), b3]], couleur: 'vert', opacite: 0.9, epaisseur: 3, de: 3, t0: 0.2 + 0.15 * c3 });
  }
  A['a14-x04'] = {
    titre: '$E(X)=\\sum_{j\\geq1}P(X\\geq j)$',
    repere: { x: [0.3, 6.8], y: [0, 1.06], marge: 64, xticks: xt(1, 6), yticks: [[1, '1'], [0.5, '1/2'], [0.25, '1/4']] },
    objets: o4.map(function (o) { if (typeof o.opacite === 'function') o.opacite = 0.5; return o; }),
    lignes: [
      { tex: '$X$ à valeurs dans $\\mathbb N^*$ ; ici $P(X=k)=\\frac1{2^k}$ (une couleur par valeur $k$)', de: 0, t0: 0.2, petit: true },
      { tex: 'Colonne $j$ : on empile les $P(X=k)$ pour $k\\geq j$ ; sa hauteur est $P(X\\geq j)$', de: 1, t0: 0.1, garde: true },
      { tex: 'La couleur $k$ apparaît dans les colonnes $1,2,\\dots,k$ : exactement $k$ fois.', de: 3, t0: 0.1, couleur: 'vert', garde: true },
      { tex: 'Aire totale $=\\sum_kk\\,P(X=k)=E(X)$, et aussi $=\\sum_jP(X\\geq j)$', de: 3, t0: 0.6, garde: true },
      { tex: '$E(X)=\\sum_{j=1}^{+\\infty}P(X\\geq j)$ pour $X$ à valeurs dans $\\mathbb N$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Ici : $\\sum_{j\\geq1}\\frac1{2^{j-1}}=2$. Très utile avec un minimum ou un maximum.', de: 4, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une loi sur $\\mathbb N^*$.' },
      { duree: 4, pause: 1.5, texte: 'Première colonne : toute la loi, hauteur $1$.' },
      { duree: 5, pause: 2, texte: 'Colonne $j$ : on ne garde que $k\\geq j$.' },
      { duree: 4, pause: 3, texte: 'On compte l\'aire de deux façons (exemple : la couleur $k=3$).' },
      { duree: 2.5, texte: 'La formule.' }
    ]
  };

  /* ---------- grilles (X, Y) ---------- */
  function cases(test, N) { var L = []; for (var i = 1; i <= N; i++) for (var j = 1; j <= N; j++) if (test(i, j)) L.push([i - 0.46, i + 0.46, j + 0.46, j - 0.46]); return L; }
  function axes(N) {
    var o = [{ type: 'rects', liste: cases(function () { return true; }, N), couleur: 'gris', opacite: 0.08, epaisseur: 1, de: 0 }];
    for (var i = 1; i <= N; i++) {
      o.push({ type: 'tex', tex: String(i), en: [i, 0.25], pos: 'c', couleur: 'gris', de: 0 });
      o.push({ type: 'tex', tex: String(i), en: [0.2, i], pos: 'c', couleur: 'gris', de: 0 });
    }
    o.push({ type: 'tex', tex: 'X', en: [N + 0.7, 0.25], pos: 'c', couleur: 'encre', de: 0 });
    o.push({ type: 'tex', tex: 'Y', en: [0.2, N + 0.75], pos: 'c', couleur: 'encre', de: 0 });
    return o;
  }
  var o5 = axes(8);
  [1, 2, 3].forEach(function (nn, i) {
    o5.push({ type: 'rects', liste: [[nn + 0.5, 8.5, 8.5, nn + 0.5]], couleur: 'orange', opacite: 0.3, epaisseur: 2.4, de: i + 1, t0: 0.1, jusqua: i + 2, reste: i === 2 ? 1 : 0 });
  });
  A['a14-x05'] = {
    titre: 'Minimum de deux variables géométriques',
    repere: { ortho: true, axes: false, x: [-0.3, 9.4], y: [-0.1, 9.2] },
    objets: o5,
    mesure: function (n, s) { return s >= 1 && s <= 3 ? 'En orange : l\'événement $(\\min(X,Y)>' + s + ')=(X>' + s + ')\\cap(Y>' + s + ')$' : ''; },
    lignes: [
      { tex: '$X\\sim\\mathcal G(p)$, $Y\\sim\\mathcal G(p\')$ indépendantes ; $q=1-p$, $q\'=1-p\'$', de: 0, t0: 0.2 },
      { tex: '$(\\min(X,Y)>n)=(X>n)\\cap(Y>n)$ : un coin de la grille', de: 1, t0: 0.4, garde: true },
      { tex: 'Indépendance : $P(\\min>n)=P(X>n)P(Y>n)=(qq\')^n$', de: 2, t0: 0.4, couleur: 'bleu', garde: true },
      { tex: 'C\'est la queue d\'une loi géométrique : $\\min(X,Y)\\sim\\mathcal G(1-qq\')$', de: 3, t0: 0.4, encadre: true, petit: true, garde: true },
      { tex: 'Pour un minimum : $P(\\min>n)$ ; pour un maximum : $P(\\max\\leq n)$. Puis $P(Z=n)=P(Z>n-1)-P(Z>n)$.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Les couples de valeurs $(X,Y)$.' },
      { duree: 2.5, pause: 1.5, texte: 'Les deux valeurs dépassent $1$.' },
      { duree: 2.5, pause: 1.5, texte: 'Les deux dépassent $2$.' },
      { duree: 2.5, pause: 2, texte: 'Les deux dépassent $3$ : on reconnaît une loi.' },
      { duree: 3, texte: 'La méthode générale.' }
    ]
  };

  var N6 = 6, o6 = axes(N6);
  for (var kk6 = 1; kk6 <= N6; kk6++) (function (k) {
    o6.push({ type: 'rects', liste: cases(function (i, j) { return Math.max(i, j) === k; }, N6), couleur: PAL[k - 1], opacite: 0.45, epaisseur: 1.2, de: 1, t0: 0.05 + 0.13 * (k - 1), t1: 0.15 + 0.13 * (k - 1) });
    o6.push({ type: 'tex', tex: String(2 * k - 1), en: [k + 0.3, k + 0.3], pos: 'c', couleur: PAL[k - 1], de: 2, t0: 0.1 + 0.1 * k });
  })(kk6);
  o6.push({ type: 'rects', liste: [[0.5, 4.5, 4.5, 0.5]], couleur: 'rouge', opacite: 0, epaisseur: 3, de: 3, t0: 0.2, trait: 1 });
  A['a14-x06'] = {
    titre: 'Maximum de deux variables uniformes',
    repere: { ortho: true, axes: false, x: [-0.3, 7.4], y: [-0.1, 7.2] },
    objets: o6,
    lignes: [
      { tex: '$X$, $Y$ indépendantes, uniformes sur $[\\![1,6]\\!]$ ; $M=\\max(X,Y)$', de: 0, t0: 0.2 },
      { tex: 'Les cases où $M=k$ forment une équerre (une couleur par valeur).', de: 1, t0: 0.6, petit: true, garde: true },
      { tex: 'Équerre $k$ : $k^2-(k-1)^2=2k-1$ cases', de: 2, t0: 0.3, garde: true },
      { tex: '$(M\\leq k)=(X\\leq k)\\cap(Y\\leq k)$ : un carré, $\\ P(M\\leq k)=\\left(\\frac k6\\right)^2$', de: 3, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: '$P(M=k)=P(M\\leq k)-P(M\\leq k-1)=\\frac{2k-1}{n^2}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Les $36$ couples équiprobables.' },
      { duree: 5, pause: 1.5, texte: 'Les cases selon la valeur du maximum.' },
      { duree: 3, pause: 2, texte: 'On compte chaque équerre.' },
      { duree: 3, pause: 2.5, texte: 'Méthode générale : la fonction de répartition du maximum.' },
      { duree: 2, texte: 'La loi.' }
    ]
  };

  var o7 = axes(6);
  for (var s7 = 2; s7 <= 12; s7++) (function (s) {
    o7.push({ type: 'rects', liste: cases(function (i, j) { return i + j === s; }, 6), couleur: s === 7 ? 'rouge' : PAL[(s - 2) % 8], opacite: s === 7 ? 0.6 : 0.3, epaisseur: s === 7 ? 2.4 : 1, de: s === 7 ? 2 : 1, t0: s === 7 ? 0.2 : 0.05 + 0.07 * (s - 2) });
  })(s7);
  A['a14-x07'] = {
    titre: 'Loi d\'une somme de variables indépendantes',
    repere: { ortho: true, axes: false, x: [-0.3, 7.4], y: [-0.1, 7.2] },
    objets: o7,
    lignes: [
      { tex: 'Deux dés indépendants $X$, $Y$ ; $S=X+Y$', de: 0, t0: 0.2 },
      { tex: '$(S=s)$ : une anti-diagonale de la grille', de: 1, t0: 0.4, petit: true, garde: true },
      { tex: '$P(S=7)=\\sum_{i=1}^6P(X=i)P(Y=7-i)=\\frac6{36}=\\frac16$, la valeur la plus probable', de: 2, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: '$P(X+Y=s)=\\sum_{i}P(X=i)\\,P(Y=s-i)$ (indépendance)', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Exemple : $\\mathcal P(\\lambda)$ et $\\mathcal P(\\mu)$ indépendantes : $\\sum_{i=0}^se^{-\\lambda}\\frac{\\lambda^i}{i!}e^{-\\mu}\\frac{\\mu^{s-i}}{(s-i)!}=e^{-(\\lambda+\\mu)}\\frac{(\\lambda+\\mu)^s}{s!}$ (binôme)', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Les couples de résultats.' },
      { duree: 5, pause: 1.5, texte: 'Une couleur par valeur de la somme.' },
      { duree: 3, pause: 2.5, texte: 'La plus longue diagonale.' },
      { duree: 2.5, pause: 2.5, texte: 'La formule générale.' },
      { duree: 3.5, texte: 'La somme de deux lois de Poisson indépendantes.' }
    ]
  };

  /* ---------- Bienaymé-Tchebychev ---------- */
  var Lb = [], Lq = [];
  for (var k9 = 0; k9 <= 20; k9++) { var pr = C(20, k9) / Math.pow(2, 20); (Math.abs(k9 - 10) >= 4 ? Lq : Lb).push([k9 - 0.38, k9 + 0.38, pr]); }
  A['a14-x09'] = {
    titre: 'Inégalité de Bienaymé-Tchebychev',
    repere: { x: [-0.8, 20.8], y: [0, 0.19], marge: 64, xticks: [[0, '0'], [6, '6'], [10, '10'], [14, '14'], [20, '20']], yticks: [[0.15, '0,15']] },
    objets: [
      barres(Lb, 'bleu', { de: 0, t0: 0.2 }),
      barres(Lq, 'bleu', { de: 0, t0: 0.2, jusqua: 2, reste: 0 }),
      barres(Lq, 'rouge', { de: 2, t0: 0, opacite: 0.65 }),
      { type: 'segment', de_pt: [10, 0], vers: [10, 0.185], couleur: 'encre', epaisseur: 1.6, pointille: '5 4', de: 1, t0: 0.1 },
      { type: 'vecteur', depuis: [10, 0.03], vers: [14, 0.03], couleur: 'vert', epaisseur: 2, de: 1, t0: 0.4 },
      { type: 'vecteur', depuis: [10, 0.03], vers: [6, 0.03], couleur: 'vert', epaisseur: 2, de: 1, t0: 0.4 },
      { type: 'tex', tex: '\\varepsilon=4', en: [12, 0.03], pos: 'n', couleur: 'vert', de: 1, t0: 0.5 }
    ],
    lignes: [
      { tex: '$X\\sim\\mathcal B(20,\\frac12)$ : $E(X)=10$, $V(X)=5$', de: 0, t0: 0.2 },
      { tex: 'Écart à la moyenne d\'au moins $\\varepsilon=4$ : les barres rouges', de: 2, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: '$P(|X-E(X)|\\geq\\varepsilon)\\leq\\frac{V(X)}{\\varepsilon^2}$ : ici $\\leq\\frac5{16}\\approx0{,}31$, la vraie valeur est $\\approx0{,}12$', de: 3, t0: 0.1, garde: true },
      { tex: 'Majoration grossière mais universelle (seule la variance sert).', de: 3, t0: 0.4, petit: true, garde: true },
      { tex: 'Loi faible des grands nombres : $P\\left(\\left|\\frac{S_n}n-m\\right|\\geq\\varepsilon\\right)\\leq\\frac{\\sigma^2}{n\\varepsilon^2}\\underset{n\\to\\infty}{\\longrightarrow}0$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une loi binomiale.' },
      { duree: 2.5, pause: 1, texte: 'Un écart $\\varepsilon$ autour de l\'espérance.' },
      { duree: 2, pause: 1.5, texte: 'Les valeurs éloignées.' },
      { duree: 4, pause: 3, texte: 'L\'inégalité, et la comparaison avec la vraie valeur.' },
      { duree: 3, texte: 'Application : moyenne de $n$ variables indépendantes de même loi.' }
    ]
  };
})();
