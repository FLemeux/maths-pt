/* Chapitre 9 : continuité monotone, anniversaires, indépendance deux à deux. */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function disque(r, coul, base) {
    var o = { type: 'param', t: [0, 2 * Math.PI], points: 60, f: function (t) { return [r * Math.cos(t), r * Math.sin(t)]; }, couleur: coul, remplir: 0.045, epaisseur: 1.5 };
    for (var k in base) o[k] = base[k];
    return o;
  }
  function omega() {
    return [{ type: 'polygone', sommets: [[-1.6, -1.15], [1.6, -1.15], [1.6, 1.15], [-1.6, 1.15]], couleur: 'encre', epaisseur: 1.8, de: 0 },
      { type: 'tex', tex: '\\Omega', en: [1.6, 1.15], pos: 'so', couleur: 'encre', de: 0 }];
  }
  var R = 1.05, o13 = omega(), o14 = omega();
  for (var n = 1; n <= 8; n++) {
    o13.push(disque(R * Math.sqrt(1 - Math.pow(2, -n)), 'bleu', { de: 1, t0: 0.05 + 0.7 * (n - 1) / 8, t1: 0.12 + 0.7 * (n - 1) / 8 }));
  }
  for (var m = 0; m <= 8; m++) {
    o14.push(disque(R * Math.sqrt(Math.pow(2, -m)), 'orange', { de: 1, t0: 0.05 + 0.7 * m / 9, t1: 0.12 + 0.7 * m / 9 }));
  }
  o13.push({ type: 'tex', tex: 'A_1', en: [0, 0], pos: 'c', couleur: 'bleu', de: 1, t0: 0.1 });
  o13.push(disque(R, 'rouge', { de: 2, t0: 0.2, pointille: '6 4', epaisseur: 2.2, remplir: 0 }));
  o13.push({ type: 'tex', tex: '\\bigcup_n A_n', en: [0.78, 0.78], pos: 'ne', couleur: 'rouge', de: 2, t0: 0.4 });
  o14.push({ type: 'tex', tex: 'B_0=\\Omega', en: [-1.55, -1.1], pos: 'ne', couleur: 'orange', de: 1, t0: 0.1 });
  o14.push({ type: 'tex', tex: 'B_1', en: [0, 0.74], pos: 'n', couleur: 'orange', de: 1, t0: 0.2 });
  o14.push({ type: 'point', en: [0, 0], couleur: 'rouge', rayon: 5, de: 2, t0: 0.2 });
  o14.push({ type: 'tex', tex: '\\bigcap_n B_n', en: [0.05, -0.05], pos: 'se', couleur: 'rouge', de: 2, t0: 0.4 });

  A['a09-x13'] = {
    titre: 'Continuité croissante',
    repere: { ortho: true, axes: false, x: [-1.65, 1.65], y: [-1.2, 1.2] },
    objets: o13,
    lignes: [
      { tex: 'Lancers infinis d\'une pièce équilibrée. $A_n$ : « au moins un Pile parmi les $n$ premiers lancers »', de: 0, t0: 0.2, petit: true },
      { tex: '$A_n\\subset A_{n+1}$ (suite croissante) et $P(A_n)=1-\\frac1{2^n}$', de: 1, t0: 0.2, couleur: 'bleu', garde: true },
      { tex: '$\\bigcup_nA_n$ : « obtenir Pile au moins une fois »', de: 2, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'Continuité croissante : $P\\left(\\bigcup_{n}A_n\\right)=\\lim_{n\\to\\infty}P(A_n)=1$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'On passe d\'événements calculables (un nombre fini de lancers) à un événement qui porte sur une infinité de lancers.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une infinité de lancers.' },
      { duree: 6, pause: 2, texte: 'Des événements emboîtés qui grossissent.' },
      { duree: 3, pause: 2, texte: 'Leur réunion.' },
      { duree: 3, texte: 'La probabilité de la réunion est la limite.' }
    ]
  };
  A['a09-x14'] = {
    titre: 'Continuité décroissante : Pile, Pile, Pile…',
    repere: { ortho: true, axes: false, x: [-1.65, 1.65], y: [-1.2, 1.2] },
    objets: o14,
    lignes: [
      { tex: '$B_n$ : « les $n$ premiers lancers donnent tous Pile »', de: 0, t0: 0.2 },
      { tex: '$B_{n+1}\\subset B_n$ (suite décroissante) et $P(B_n)=\\frac1{2^n}$', de: 1, t0: 0.2, couleur: 'orange', garde: true },
      { tex: '$\\bigcap_nB_n$ : « que des Pile »', de: 2, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'Continuité décroissante : $P\\left(\\bigcap_{n}B_n\\right)=\\lim_{n\\to\\infty}P(B_n)=0$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Par complémentaire : obtenir au moins un Face est presque sûr. Un événement non vide peut être de probabilité nulle.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On impose Pile à chaque lancer.' },
      { duree: 6, pause: 2, texte: 'Des événements emboîtés qui rétrécissent.' },
      { duree: 3, pause: 2, texte: 'Leur intersection.' },
      { duree: 3, texte: 'La probabilité de l\'intersection est la limite.' }
    ]
  };

  /* ---------- anniversaires ---------- */
  var o15 = [], q = 1, p23 = 0;
  for (var k = 1; k <= 60; k++) {
    q *= (366 - k) / 365;
    var p = 1 - q; if (k === 23) p23 = p;
    o15.push({ type: 'point', en: [k, p], couleur: 'bleu', rayon: 3.2, de: 2, t0: 0.05 + 0.75 * k / 60, t1: 0.1 + 0.75 * k / 60 });
  }
  o15.push({ type: 'segment', de_pt: [23, 0], vers: [23, p23], couleur: 'rouge', epaisseur: 1.6, pointille: '5 4', de: 3, t0: 0.1 });
  o15.push({ type: 'point', en: [23, p23], couleur: 'rouge', rayon: 6, de: 3, t0: 0.2, nom: 'p_{23}\\approx0{,}507', pos: 'no' });
  A['a09-x15'] = {
    titre: 'Le problème des anniversaires',
    repere: { x: [0, 61], y: [0, 1.06], marge: 60,
      xticks: [[0, '0'], [10, '10'], [23, '23'], [30, '30'], [40, '40'], [50, '50'], [60, '60']],
      yticks: function (n, s) { return s >= 3 ? [[1, '1'], [0.5, '1/2', 23]] : [[1, '1'], [0.5, '1/2']]; } },
    objets: o15,
    lignes: [
      { tex: '$n$ personnes, dates de naissance uniformes et indépendantes parmi $365$', de: 0, t0: 0.2 },
      { tex: 'Univers : $n$-listes, $365^n$ issues. Dates toutes distinctes : arrangements, $365\\times364\\times\\cdots\\times(366-n)$', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: '$p_n=P(\\text{au moins deux dates égales})=1-\\frac{365\\times364\\times\\cdots\\times(366-n)}{365^n}$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Dès $23$ personnes, $p_n>\\frac12$ ; pour $50$ personnes, $p_{50}\\approx0{,}97$.', de: 3, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: '« Au moins » : passer au complémentaire', de: 4, t0: 0.1, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le modèle.' },
      { duree: 3, pause: 2, texte: 'On compte le cas où tout est distinct.' },
      { duree: 6, pause: 2, texte: 'La probabilité d\'une coïncidence, en fonction de $n$.' },
      { duree: 3, pause: 2, texte: 'Un résultat surprenant.' },
      { duree: 2, texte: 'La méthode.' }
    ]
  };

  /* ---------- indépendance deux à deux ---------- */
  var o17 = [
    { type: 'rects', liste: [[0, 1, 2, 1], [1, 2, 2, 1], [0, 1, 1, 0], [1, 2, 1, 0]], couleur: 'gris', opacite: 0.03, epaisseur: 1.8, de: 0 },
    { type: 'tex', tex: 'PP', en: [0.5, 1.5], pos: 'c', couleur: 'gris', de: 0 }, { type: 'tex', tex: 'PF', en: [1.5, 1.5], pos: 'c', couleur: 'gris', de: 0 },
    { type: 'tex', tex: 'FP', en: [0.5, 0.5], pos: 'c', couleur: 'gris', de: 0 }, { type: 'tex', tex: 'FF', en: [1.5, 0.5], pos: 'c', couleur: 'gris', de: 0 },
    { type: 'tex', tex: '\\text{2e lancer}', en: [1, 2.55], pos: 'c', couleur: 'encre', de: 0 },
    { type: 'tex', tex: 'P', en: [0.5, 2.15], pos: 'c', couleur: 'encre', de: 0 }, { type: 'tex', tex: 'F', en: [1.5, 2.15], pos: 'c', couleur: 'encre', de: 0 },
    { type: 'tex', tex: '\\text{1er}', en: [-0.75, 1], pos: 'c', couleur: 'encre', de: 0 },
    { type: 'tex', tex: 'P', en: [-0.25, 1.5], pos: 'c', couleur: 'encre', de: 0 }, { type: 'tex', tex: 'F', en: [-0.25, 0.5], pos: 'c', couleur: 'encre', de: 0 },
    { type: 'rects', liste: [[0, 2, 2, 1]], couleur: 'bleu', opacite: 0.22, trait: 0, de: 1, t0: 0.2 },
    { type: 'tex', tex: 'A', en: [2.05, 1.5], pos: 'e', couleur: 'bleu', de: 1, t0: 0.3 },
    { type: 'rects', liste: [[0, 1, 2, 0]], couleur: 'orange', opacite: 0.22, trait: 0, de: 2, t0: 0.2 },
    { type: 'tex', tex: 'B', en: [0.5, -0.05], pos: 's', couleur: 'orange', de: 2, t0: 0.3 },
    { type: 'rects', liste: [[0, 1, 2, 1], [1, 2, 1, 0]], couleur: 'vert', opacite: 0.25, trait: 0, de: 3, t0: 0.2 },
    { type: 'tex', tex: 'C', en: [2.05, 0.5], pos: 'e', couleur: 'vert', de: 3, t0: 0.3 },
    { type: 'polygone', sommets: [[0.03, 1.03], [0.97, 1.03], [0.97, 1.97], [0.03, 1.97]], couleur: 'rouge', epaisseur: 3.5, de: 4, t0: 0.2 }
  ];
  A['a09-x17'] = {
    titre: 'Indépendants deux à deux, mais pas mutuellement',
    repere: { ortho: true, axes: false, x: [-1.2, 2.6], y: [-0.45, 2.8] },
    objets: o17,
    lignes: [
      { tex: 'Deux lancers d\'une pièce équilibrée : $4$ issues équiprobables', de: 0, t0: 0.2 },
      { tex: '$A$ : « Pile au premier lancer », $P(A)=\\frac12$', de: 1, t0: 0.3, couleur: 'bleu', garde: true },
      { tex: '$B$ : « Pile au second lancer », $P(B)=\\frac12$', de: 2, t0: 0.3, couleur: 'orange', garde: true },
      { tex: '$C$ : « les deux résultats sont égaux », $P(C)=\\frac12$', de: 3, t0: 0.3, couleur: 'vert', garde: true },
      { tex: '$A\\cap B=A\\cap C=B\\cap C=\\{PP\\}$, de probabilité $\\frac14=\\frac12\\cdot\\frac12$ : indépendants deux à deux', de: 4, t0: 0.3, petit: true, garde: true },
      { tex: '$P(A\\cap B\\cap C)=\\frac14\\neq\\frac18=P(A)P(B)P(C)$', de: 5, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Indépendance deux à deux n\'implique pas indépendance mutuelle', de: 5, t0: 0.45, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Le tableau des issues.' },
      { duree: 2, pause: 1, texte: 'Premier événement.' },
      { duree: 2, pause: 1, texte: 'Deuxième événement.' },
      { duree: 2, pause: 1.5, texte: 'Troisième événement : il est déterminé par $A$ et $B$ ensemble.' },
      { duree: 3, pause: 2.5, texte: 'Les intersections deux à deux sont toutes la même case.' },
      { duree: 3, texte: 'Mais l\'intersection des trois aussi.' }
    ]
  };
})();
