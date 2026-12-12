/* Chapitre 9 : probabilités totales, composées, Bayes. */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function lerp(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
  function ext(o, base) { for (var k in base) o[k] = base[k]; return o; }
  function carre(x0, y0, x1, y1, base) { return ext({ type: 'polygone', sommets: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], couleur: 'encre', epaisseur: 1.8 }, base); }

  /* ---------- probabilités totales : le carré ---------- */
  A['a09-x06'] = {
    titre: 'Probabilités totales : l\'aire d\'un carré',
    repere: { ortho: true, axes: false, x: [-0.08, 1.45], y: [-0.16, 1.14] },
    objets: [
      carre(0, 0, 1, 1, { de: 0 }),
      { type: 'tex', tex: '\\Omega', en: [1.03, 1], pos: 'e', couleur: 'encre', de: 0 },
      { type: 'rects', liste: [[0, 0.3, 1]], couleur: 'bleu', opacite: 0.12, de: 1, t0: 0.1 },
      { type: 'rects', liste: [[0.3, 1, 1]], couleur: 'orange', opacite: 0.12, de: 1, t0: 0.3 },
      { type: 'tex', tex: 'A', en: [0.15, 1.02], pos: 'n', couleur: 'bleu', de: 1, t0: 0.2 },
      { type: 'tex', tex: '\\overline A', en: [0.65, 1.02], pos: 'n', couleur: 'orange', de: 1, t0: 0.4 },
      { type: 'tex', tex: '0{,}3', en: [0.15, -0.02], pos: 's', couleur: 'bleu', de: 1, t0: 0.5 },
      { type: 'tex', tex: '0{,}7', en: [0.65, -0.02], pos: 's', couleur: 'orange', de: 1, t0: 0.5 },
      { type: 'rects', liste: [[0, 0.3, 0.9]], couleur: 'vert', opacite: 0.5, de: 2, t0: 0.1 },
      { type: 'rects', liste: [[0.3, 1, 0.2]], couleur: 'vert', opacite: 0.5, de: 2, t0: 0.45 },
      { type: 'tex', tex: '0{,}9', en: [0.15, 0.45], pos: 'c', couleur: 'encre', de: 2, t0: 0.3 },
      { type: 'tex', tex: '0{,}2', en: [0.65, 0.1], pos: 'c', couleur: 'encre', de: 2, t0: 0.6 },
      { type: 'tex', tex: 'B', en: [1.03, 0.1], pos: 'e', couleur: 'vert', de: 2, t0: 0.7 },
      { type: 'tex', tex: 'P(B)=\\text{aire verte}', en: [0.65, 0.6], pos: 'c', couleur: 'rouge', de: 3, t0: 0.2 }
    ],
    lignes: [
      { tex: 'Le carré représente $\\Omega$ (aire $1$) ; on raisonne en deux temps : $A$ ou non, puis $B$ ou non.', de: 0, t0: 0.2, petit: true },
      { tex: '$(A,\\overline A)$ est un système complet : $P(A)=0{,}3$, $P(\\overline A)=0{,}7$', de: 1, t0: 0.4, couleur: 'bleu', garde: true },
      { tex: '$P_A(B)=0{,}9$ : $90\\,\\%$ de la colonne $A$ ; $\\ P_{\\overline A}(B)=0{,}2$', de: 2, t0: 0.5, couleur: 'vert', garde: true },
      { tex: '$P(B)=0{,}3\\times0{,}9+0{,}7\\times0{,}2=0{,}27+0{,}14=0{,}41$', de: 3, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: '$P(B)=P(A)\\,P_A(B)+P(\\overline A)\\,P_{\\overline A}(B)$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Et la question retournée : $P_B(A)=\\frac{0{,}27}{0{,}41}\\approx0{,}66$ (formule de Bayes).', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une probabilité, c\'est une aire.' },
      { duree: 3, pause: 1.5, texte: 'On découpe $\\Omega$ selon $A$ et $\\overline A$.' },
      { duree: 4, pause: 2.5, texte: 'Dans chaque colonne, la part de $B$ est la probabilité conditionnelle.' },
      { duree: 3, pause: 2.5, texte: 'L\'aire verte totale : somme de deux rectangles.' },
      { duree: 3, texte: 'La formule.' }
    ]
  };

  /* ---------- probabilités totales : arbre à 3 branches ---------- */
  var o7 = [{ type: 'point', en: [0, 2], couleur: 'encre', de: 0 }];
  var U = [{ y: 3.5, p: '\\dfrac12', q: '\\dfrac14', qb: '\\dfrac34', r: '\\dfrac18' }, { y: 2, p: '\\dfrac13', q: '\\dfrac12', qb: '\\dfrac12', r: '\\dfrac16' }, { y: 0.5, p: '\\dfrac16', q: '\\dfrac34', qb: '\\dfrac14', r: '\\dfrac18' }];
  U.forEach(function (e, i) {
    var Ui = [2.6, e.y], Bp = [5.3, e.y + 0.42], Bm = [5.3, e.y - 0.42];
    o7.push({ type: 'segment', de_pt: [0.1, 2], vers: [2.3, e.y], couleur: 'gris', epaisseur: 1.7, de: 1, t0: 0.1 + 0.15 * i });
    o7.push({ type: 'tex', tex: 'U_' + (i + 1), en: Ui, pos: 'c', couleur: 'encre', de: 1, t0: 0.15 + 0.15 * i });
    o7.push({ type: 'tex', tex: e.p, en: lerp([0.1, 2], [2.3, e.y], 0.55), pos: i === 2 ? 'so' : 'no', couleur: 'bleu', de: 1, t0: 0.3 + 0.15 * i });
    o7.push({ type: 'segment', de_pt: [2.95, e.y], vers: [5, Bp[1]], couleur: 'gris', epaisseur: 1.7, de: 2, t0: 0.1 + 0.15 * i });
    o7.push({ type: 'segment', de_pt: [2.95, e.y], vers: [5, Bm[1]], couleur: 'gris', epaisseur: 1.7, de: 2, t0: 0.1 + 0.15 * i });
    o7.push({ type: 'tex', tex: 'B', en: Bp, pos: 'c', couleur: 'vert', de: 2, t0: 0.2 + 0.15 * i });
    o7.push({ type: 'tex', tex: '\\overline B', en: Bm, pos: 'c', couleur: 'gris', de: 2, t0: 0.2 + 0.15 * i });
    o7.push({ type: 'tex', tex: e.q, en: lerp([2.95, e.y], [5, Bp[1]], 0.45), pos: 'no', couleur: 'vert', de: 2, t0: 0.3 + 0.15 * i });
    o7.push({ type: 'segment', de_pt: [0.1, 2], vers: [2.3, e.y], couleur: 'rouge', epaisseur: 3, de: 3, t0: 0.1 + 0.2 * i });
    o7.push({ type: 'segment', de_pt: [2.95, e.y], vers: [5, Bp[1]], couleur: 'rouge', epaisseur: 3, de: 3, t0: 0.15 + 0.2 * i });
    o7.push({ type: 'tex', tex: e.p + '\\cdot' + e.q + '=' + e.r, en: [6.1, Bp[1]], pos: 'e', couleur: 'rouge', de: 3, t0: 0.25 + 0.2 * i });
  });
  A['a09-x07'] = {
    titre: 'Probabilités totales avec trois cas',
    repere: { ortho: true, axes: false, x: [-0.2, 8.6], y: [-0.1, 4.25] },
    objets: o7,
    lignes: [
      { tex: 'Un dé choisit l\'urne $U_1$, $U_2$ ou $U_3$ (probabilités $\\frac12$, $\\frac13$, $\\frac16$) ; proportions de blanches $\\frac14$, $\\frac12$, $\\frac34$. $B$ : « blanche ».', de: 0, t0: 0.2, petit: true },
      { tex: '$(U_1,U_2,U_3)$ : système complet d\'événements', de: 1, t0: 0.5, couleur: 'bleu', garde: true },
      { tex: 'Second niveau : les probabilités conditionnelles $P_{U_i}(B)$', de: 2, t0: 0.5, couleur: 'vert', garde: true },
      { tex: 'Sur chaque chemin vers $B$, on multiplie (probabilités composées).', de: 3, t0: 0.2, petit: true, garde: true },
      { tex: '$P(B)=\\frac18+\\frac16+\\frac18=\\frac{3+4+3}{24}=\\frac5{12}$', de: 4, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: '$P(B)=\\sum_{i}P(U_i)\\,P_{U_i}(B)$ : on additionne les chemins', de: 4, t0: 0.4, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une expérience en deux temps.' },
      { duree: 3.5, pause: 1.5, texte: 'Premier niveau : quelle urne ?' },
      { duree: 3.5, pause: 1.5, texte: 'Second niveau : quelle couleur, sachant l\'urne ?' },
      { duree: 4, pause: 2.5, texte: 'Les trois chemins qui mènent à $B$.' },
      { duree: 3, texte: 'On additionne.' }
    ]
  };

  /* ---------- SCE dénombrable ---------- */
  var o8 = [carre(0, 0, 1, 1, { de: 0 })];
  for (var n = 1; n <= 11; n++) {
    var x0 = 1 - Math.pow(2, 1 - n), x1 = 1 - Math.pow(2, -n);
    o8.push({ type: 'rects', liste: [[x0, x1, 1]], couleur: n % 2 ? 'bleu' : 'orange', opacite: 0.1, epaisseur: 1, de: 1, t0: 0.05 + 0.6 * (n - 1) / 11, t1: 0.1 + 0.6 * (n - 1) / 11 });
    o8.push({ type: 'rects', liste: [[x0, x1, Math.pow(2, -n)]], couleur: 'vert', opacite: 0.55, epaisseur: 1, de: 2, t0: 0.05 + 0.6 * (n - 1) / 11, t1: 0.1 + 0.6 * (n - 1) / 11 });
    if (n <= 2) o8.push({ type: 'tex', tex: 'N=' + n, en: [(x0 + x1) / 2, 1.02], pos: 'n', couleur: n % 2 ? 'bleu' : 'orange', de: 1, t0: 0.1 + 0.2 * (n - 1) });
    if (n <= 2) o8.push({ type: 'tex', tex: '\\dfrac1{' + Math.pow(2, n) + '}', en: [(x0 + x1) / 2, Math.pow(2, -n) + 0.02], pos: 'n', couleur: 'vert', de: 2, t0: 0.3 });
  }
  o8.push({ type: 'tex', tex: '\\cdots', en: [0.96, 1.02], pos: 'n', couleur: 'gris', de: 1, t0: 0.7 });
  A['a09-x08'] = {
    titre: 'Probabilités totales avec un système complet infini',
    repere: { ortho: true, axes: false, x: [-0.05, 1.05], y: [-0.06, 1.15] },
    objets: o8,
    lignes: [
      { tex: 'On lance une pièce jusqu\'au premier Pile : $N$ est son rang, $P(N=n)=\\frac1{2^n}$. Puis on lance $N$ nouvelles pièces ; $B$ : « elles donnent toutes Pile ».', de: 0, t0: 0.2, petit: true },
      { tex: '$((N=n))_{n\\geq1}$ découpe $\\Omega$ en colonnes de largeurs $\\frac12,\\frac14,\\frac18,\\dots$ (« jamais Pile » a une probabilité nulle)', de: 1, t0: 0.5, petit: true, garde: true },
      { tex: '$P_{(N=n)}(B)=\\frac1{2^n}$ : hauteur verte de la colonne $n$', de: 2, t0: 0.5, couleur: 'vert', garde: true },
      { tex: '$P(B)=\\sum_{n\\geq1}\\frac1{2^n}\\cdot\\frac1{2^n}=\\sum_{n\\geq1}\\frac1{4^n}=\\frac{1/4}{1-1/4}=\\frac13$', de: 3, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Avec $(A_n)_{n\\in\\mathbb N}$ système complet : $P(B)=\\sum_{n=0}^{+\\infty}P(A_n)\\,P_{A_n}(B)$ (série convergente)', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une infinité de cas possibles pour $N$.' },
      { duree: 5, pause: 2, texte: 'Une infinité de colonnes, de plus en plus fines.' },
      { duree: 5, pause: 2, texte: 'La part de $B$ dans chaque colonne.' },
      { duree: 3, pause: 2, texte: 'L\'aire verte est une somme de série géométrique.' },
      { duree: 2.5, texte: 'La formule générale.' }
    ]
  };

  /* ---------- récurrence arithmético-géométrique ---------- */
  var o9 = [];
  [[0, 'bleu'], [1, 'orange']].forEach(function (e) {
    for (var k = 0; k <= 10; k++) {
      var pk = 2 / 3 + Math.pow(0.4, k) * (e[0] - 2 / 3);
      o9.push({ type: 'point', en: [k, pk], couleur: e[1], rayon: 4.5, de: 2, t0: 0.05 + 0.75 * k / 11, t1: 0.1 + 0.75 * k / 11 });
      if (k < 10) o9.push({ type: 'segment', de_pt: [k, pk], vers: [k + 1, 2 / 3 + Math.pow(0.4, k + 1) * (e[0] - 2 / 3)], couleur: e[1], epaisseur: 1.2, de: 2, t0: 0.1 + 0.75 * k / 11 });
    }
  });
  o9.push({ type: 'tex', tex: 'p_0=0', en: [0.25, 0.04], pos: 'e', couleur: 'bleu', de: 2, t0: 0.1 });
  o9.push({ type: 'tex', tex: 'p_0=1', en: [0.25, 1], pos: 'e', couleur: 'orange', de: 2, t0: 0.1 });
  A['a09-x09'] = {
    titre: 'Une récurrence arithmético-géométrique',
    repere: { x: [0, 10.5], y: [0, 1.08], marge: 60,
      xticks: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10']],
      yticks: function (n, s) { return s >= 3 ? [[1, '1'], [2 / 3, '2/3', 10.5]] : [[1, '1']]; } },
    objets: o9,
    lignes: [
      { tex: 'Beau temps le jour $n$ : $S_n$, $p_n=P(S_n)$. $\\ P_{S_n}(S_{n+1})=0{,}8$, $\\ P_{\\overline{S_n}}(S_{n+1})=0{,}4$', de: 0, t0: 0.2, petit: true },
      { tex: 'Système complet $(S_n,\\overline{S_n})$ : $p_{n+1}=0{,}8p_n+0{,}4(1-p_n)=0{,}4p_n+0{,}4$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Point fixe : $\\ell=0{,}4\\ell+0{,}4$, $\\ell=\\frac23$ ; $\\ p_{n+1}-\\frac23=0{,}4\\left(p_n-\\frac23\\right)$', de: 3, t0: 0.1, garde: true },
      { tex: '$p_n=\\frac23+0{,}4^n\\left(p_0-\\frac23\\right)\\underset{n\\to\\infty}{\\longrightarrow}\\frac23$, quel que soit $p_0$', de: 3, t0: 0.45, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le temps du lendemain dépend du temps du jour.' },
      { duree: 3, pause: 2.5, texte: 'Les probabilités totales donnent une relation de récurrence.' },
      { duree: 6, pause: 1.5, texte: 'Deux départs différents, la même limite.' },
      { duree: 4, texte: 'On soustrait le point fixe : suite géométrique.' }
    ]
  };

  /* ---------- urnes ---------- */
  var POS = [[1.3, 1.2], [2.5, 1.2], [3.7, 1.2], [1.9, 2.35], [3.1, 2.35]];
  function urne() {
    return [[0.6, 3.5, 0.6, 0.5], [0.6, 0.5, 4.4, 0.5], [4.4, 0.5, 4.4, 3.5]].map(function (s) {
      return { type: 'segment', de_pt: [s[0], s[1]], vers: [s[2], s[3]], couleur: 'encre', epaisseur: 2.5, de: 0 };
    });
  }
  function bille(centre, noire, base) {
    var C = typeof centre === 'function' ? centre : function () { return centre; };
    return ext({ type: 'param', t: [0, 2 * Math.PI], points: 40, f: function (t, n, u) { var c = C(n, u); return [c[0] + 0.45 * Math.cos(t), c[1] + 0.45 * Math.sin(t)]; },
      couleur: noire ? 'encre' : '#8a8a8a', remplir: noire ? 0.85 : 0.04, epaisseur: 2 }, base);
  }
  var NOIRE = [false, false, true, false, true], TIR = [0, 3, 2], SL = [[6, 4.2], [7.4, 4.2], [8.8, 4.2]];
  var FR = ['\\dfrac35', '\\dfrac24', '\\dfrac23'], NOM = ['B_1', 'B_2', 'N_3'];
  var o10 = urne();
  POS.forEach(function (p, i) {
    var j = TIR.indexOf(i);
    if (j < 0) { o10.push(bille(p, NOIRE[i], { de: 0 })); return; }
    o10.push(bille(p, NOIRE[i], { de: 0, jusqua: j + 1, reste: 0 }));
    o10.push(bille(function (n, u) { return lerp(p, SL[j], u); }, NOIRE[i], { de: j + 1, t0: 0, t1: 0.02, m0: 0.1, m1: 0.55 }));
    o10.push({ type: 'tex', tex: NOM[j], en: [SL[j][0], 5.1], pos: 'c', couleur: 'gris', de: j + 1, t0: 0.5 });
    o10.push({ type: 'tex', tex: FR[j], en: [SL[j][0], 3.15], pos: 'c', couleur: 'rouge', de: j + 1, t0: 0.6 });
  });
  A['a09-x10'] = {
    titre: 'Probabilités composées : l\'urne change',
    repere: { ortho: true, axes: false, x: [0.2, 9.7], y: [0.1, 5.6] },
    objets: o10,
    lignes: [
      { tex: '$3$ blanches, $2$ noires ; trois tirages sans remise. $P(B_1\\cap B_2\\cap N_3)$ ?', de: 0, t0: 0.2 },
      { tex: '$P(B_1)=\\frac35$', de: 1, t0: 0.6, garde: true },
      { tex: '$P_{B_1}(B_2)=\\frac24$ : l\'urne n\'a plus que $4$ boules, dont $2$ blanches', de: 2, t0: 0.6, garde: true },
      { tex: '$P_{B_1\\cap B_2}(N_3)=\\frac23$', de: 3, t0: 0.6, garde: true },
      { tex: '$P(B_1\\cap B_2\\cap N_3)=\\frac35\\cdot\\frac24\\cdot\\frac23=\\frac15$', de: 4, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: '$P(A_1\\cap\\cdots\\cap A_n)=P(A_1)\\,P_{A_1}(A_2)\\cdots P_{A_1\\cap\\cdots\\cap A_{n-1}}(A_n)$', de: 4, t0: 0.4, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On ne connaît que la composition de l\'urne à chaque instant.' },
      { duree: 3, pause: 1.5, texte: 'Premier tirage.' },
      { duree: 3, pause: 1.5, texte: 'Le deuxième tirage se fait dans une urne modifiée.' },
      { duree: 3, pause: 1.5, texte: 'Troisième tirage.' },
      { duree: 3, texte: 'On multiplie les probabilités conditionnelles successives.' }
    ]
  };

  var o11 = urne();
  o11.push(bille(POS[0], false, { de: 0 }), bille(POS[1], true, { de: 0 }));
  ['\\dfrac12', '\\dfrac23', '\\dfrac34'].forEach(function (f, k) {
    o11.push(bille(POS[[2, 3, 4][k]], false, { de: k + 1, t0: 0.5, t1: 0.8 }));
    o11.push({ type: 'tex', tex: 'B_' + (k + 1), en: [6 + 1.35 * k, 4.6], pos: 'c', couleur: 'gris', de: k + 1, t0: 0.05 });
    o11.push({ type: 'tex', tex: f, en: [6 + 1.35 * k, 3.6], pos: 'c', couleur: 'rouge', de: k + 1, t0: 0.15 });
    o11.push({ type: 'tex', tex: '+1\\text{ blanche}', en: [2.5, 3.9], pos: 'c', couleur: 'vert', de: k + 1, t0: 0.45, jusqua: k + 2 });
  });
  A['a09-x11'] = {
    titre: 'L\'urne de Pólya',
    repere: { ortho: true, axes: false, x: [0.2, 9.4], y: [0.1, 5.2] },
    objets: o11,
    lignes: [
      { tex: '$1$ blanche, $1$ noire. On tire une boule, on la remet avec une boule de la même couleur.', de: 0, t0: 0.2, petit: true },
      { tex: '$P(B_1)=\\frac12$ ; après une blanche : $2$ blanches, $1$ noire', de: 1, t0: 0.2, garde: true },
      { tex: '$P_{B_1}(B_2)=\\frac23$', de: 2, t0: 0.2, garde: true },
      { tex: '$P_{B_1\\cap B_2}(B_3)=\\frac34$', de: 3, t0: 0.2, garde: true },
      { tex: '$P(B_1\\cap\\cdots\\cap B_n)=\\frac12\\cdot\\frac23\\cdots\\frac n{n+1}=\\frac1{n+1}$ (télescopage)', de: 4, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Pourtant $P(B_2)=P(B_1)P_{B_1}(B_2)+P(N_1)P_{N_1}(B_2)=\\frac12\\cdot\\frac23+\\frac12\\cdot\\frac13=\\frac12$', de: 5, t0: 0.1, petit: true, garde: true },
      { tex: 'Composées le long d\'un chemin ; totales pour regrouper les chemins', de: 5, t0: 0.5, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une urne qui renforce la couleur tirée.' },
      { duree: 2.5, pause: 1, texte: 'On tire une blanche : l\'urne gagne une blanche.' },
      { duree: 2.5, pause: 1, texte: 'Encore une blanche.' },
      { duree: 2.5, pause: 1.5, texte: 'Et encore.' },
      { duree: 3, pause: 2.5, texte: 'Le produit se télescope.' },
      { duree: 3.5, texte: 'Le second tirage, lui, reste équilibré.' }
    ]
  };

  /* ---------- Bayes : grille de 1000 personnes ---------- */
  var graine = 7;
  function alea() { graine = (graine * 1103515245 + 12345) % 2147483648; return graine / 2147483648; }
  var tous = [], pris = {};
  for (var i = 0; i < 1000; i++) tous.push(i);
  function tirer(k) { var L = []; while (L.length < k) { var j = Math.floor(alea() * 1000); if (!pris[j]) { pris[j] = 1; L.push(j); } } return L; }
  var malades = tirer(10), fauxPos = tirer(50);
  function cell(i) { var c = i % 50, r = Math.floor(i / 50); return [c + 0.12, c + 0.88, 19.88 - r, 19.12 - r]; }
  A['a09-x12'] = {
    titre: 'Formule de Bayes : le test positif',
    repere: { ortho: true, axes: false, x: [-0.3, 50.3], y: [-0.3, 20.3] },
    objets: [
      { type: 'rects', liste: tous.map(cell), couleur: 'gris', opacite: 0.22, trait: 0, de: 0, jusqua: 3, reste: 0.15 },
      { type: 'rects', liste: malades.map(cell), couleur: 'rouge', opacite: 0.95, trait: 0, de: 1, t0: 0.1, jusqua: 2, reste: 0 },
      { type: 'rects', liste: malades.slice(0, 9).map(cell), couleur: 'rouge', opacite: 0.95, trait: 0, de: 2, t0: 0, t1: 0.02 },
      { type: 'rects', liste: malades.slice(9).map(cell), couleur: 'orange', opacite: 0.95, trait: 0, de: 2, t0: 0, t1: 0.02, jusqua: 3, reste: 0.15 },
      { type: 'rects', liste: fauxPos.map(cell), couleur: 'bleu', opacite: 0.9, trait: 0, de: 2, t0: 0.35 }
    ],
    lignes: [
      { tex: '$1000$ personnes ; maladie rare : $1\\,\\%$ de malades', de: 0, t0: 0.2 },
      { tex: '$10$ malades (en rouge)', de: 1, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: 'Le test détecte $90\\,\\%$ des malades ($9$, en rouge) mais donne $5\\,\\%$ de faux positifs chez les sains (environ $50$, en bleu).', de: 2, t0: 0.4, petit: true, garde: true },
      { tex: 'Parmi les positifs : $P_+(M)\\approx\\frac{9}{9+50}\\approx0{,}15$', de: 3, t0: 0.35, couleur: 'rouge', garde: true },
      { tex: '$P_+(M)=\\frac{P_M(+)\\,P(M)}{P_M(+)\\,P(M)+P_{\\overline M}(+)\\,P(\\overline M)}=\\frac{0{,}009}{0{,}009+0{,}0495}\\approx0{,}15$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Le dénominateur, c\'est $P(+)$ par les probabilités totales. La rareté de la maladie l\'emporte.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une population de $1000$ personnes.' },
      { duree: 2.5, pause: 1.5, texte: 'Les malades.' },
      { duree: 3.5, pause: 2.5, texte: 'Le résultat du test : vrais et faux positifs.' },
      { duree: 3, pause: 3, texte: 'On ne regarde plus que les positifs.' },
      { duree: 3, texte: 'La formule de Bayes dit exactement ce comptage.' }
    ]
  };
})();
