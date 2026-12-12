/* Animation : équivalent de H_n par comparaison série–intégrale. */
(window.ANIMS = window.ANIMS || {})['a01-x01'] = {
  titre: 'Équivalent de $H_n=\\sum_{k=1}^{n}\\frac1k$',
  n: 4,   // valeur de n utilisée pour la figure
  repere: {
    x: function (n) { return [0, n + 1.6]; },
    y: [0, 1.18],
    // Étapes 1-2 : on raisonne sur une tranche [k, k+1] ; ensuite, graduation 1, 2, 3, n, n+1
    xticks: function (n, s) {
      if (s === 1 || s === 2) return [[1, '1'], [2, ''], [3, 'k'], [4, 'k+1'], [5, '']];
      var T = [];
      for (var k = 1; k <= n + 1; k++) T.push([k, k === n ? 'n' : k === n + 1 ? 'n+1' : String(k)]);
      return T;
    },
    // À partir des rectangles : l'axe est en pointillés entre 3 et n (termes non dessinés)
    pointilles: function (n, s) { return s >= 3 ? [3, n] : null; },
    // [ordonnée, étiquette, abscisse de fin du pointillé éventuel]
    yticks: function (n, s) {
      if (s === 1 || s === 2) return [[1, '1'], [1 / 3, '1/k', 3], [1 / 4, '1/(k+1)', 4]];
      if (s >= 3) return [[1, '1'], [1 / 2, '1/2'], [1 / 3, '1/3'], [1 / n, '1/n']];
      return [[1, '1'], [1 / 2, '1/2']];
    }
  },
  objets: [
    // 0 : la courbe
    { type: 'courbe', f: function (t) { return 1 / t; }, de_x: 1, a_x: function (n) { return n + 1.5; }, couleur: 'bleu', de: 0, trace: true },
    { type: 'texte', texte: 'y = 1/t', x: 4.55, y: 0.33, couleur: 'bleu', de: 0, t0: 0.7, t1: 1 },
    // 1-2 : encadrement sur [k, k+1] (k = 3)
    { type: 'bande', x0: 3, x1: 4, couleur: 'bleu', de: 1, t0: 0.3, jusqua: 3 },
    { type: 'aire', f: function (t) { return 1 / t; }, de_x: 3, a_x: 4, couleur: 'bleu', opacite: 0.25, de: 2, t0: 0.1, jusqua: 3 },
    { type: 'rects', liste: [[3, 4, 1 / 3]], couleur: 'orange', opacite: 0.2, de: 2, t0: 0.1, jusqua: 3 },
    { type: 'rects', liste: [[3, 4, 1 / 4]], couleur: 'vert', opacite: 0.35, de: 2, t0: 0.1, jusqua: 3 },
    // 3 : rectangles au-dessus, hauteur 1/k sur [k, k+1]
    { type: 'aire', f: function (t) { return 1 / t; }, de_x: 1, a_x: function (n) { return n + 1; }, couleur: 'bleu', de: 3, t0: 0.6, t1: 0.9, jusqua: 4 },
    { type: 'rects', cascade: true, couleur: 'orange', opacite: 0.28, de: 3, t0: 0, jusqua: 4, reste: 0,
      liste: function (n) { var L = []; for (var k = 1; k <= n; k++) L.push([k, k + 1, 1 / k]); return L; } },
    // 4 : rectangles au-dessous, hauteur 1/k sur [k-1, k], k >= 2
    { type: 'aire', f: function (t) { return 1 / t; }, de_x: 1, a_x: function (n) { return n; }, couleur: 'bleu', de: 4, t0: 0.6, t1: 0.9, jusqua: 5 },
    { type: 'rects', cascade: true, couleur: 'vert', opacite: 0.32, de: 4, t0: 0, jusqua: 5, reste: 0,
      liste: function (n) { var L = []; for (var k = 2; k <= n; k++) L.push([k - 1, k, 1 / k]); return L; } },
    // 5 : les deux encadrements ensemble
    { type: 'rects', couleur: 'orange', opacite: 0.12, de: 5, t0: 0.1,
      liste: function (n) { var L = []; for (var k = 1; k <= n; k++) L.push([k, k + 1, 1 / k]); return L; } },
    { type: 'rects', couleur: 'vert', opacite: 0.25, de: 5, t0: 0.1,
      liste: function (n) { var L = []; for (var k = 2; k <= n; k++) L.push([k - 1, k, 1 / k]); return L; } },
    { type: 'courbe', f: function (t) { return 1 / t; }, de_x: 1, a_x: function (n) { return n + 1.5; }, couleur: 'bleu', de: 5, t0: 0 }
  ],
  lignes: [
    { tex: '$t\\mapsto \\frac1t$ est décroissante sur $[1,+\\infty[$', de: 1, t0: 0, jusqua: 5 },
    { tex: '$\\forall t\\in[k,k+1],\\ \\frac{1}{k+1}\\leq\\frac1t\\leq\\frac1k$', de: 1, t0: 0.45, jusqua: 5 },
    { tex: '$\\frac{1}{k+1}\\leq\\int_k^{k+1}\\frac{\\mathrm dt}{t}\\leq\\frac1k$', de: 2, t0: 0.4, jusqua: 5 },
    { tex: '$\\sum_{k=1}^{n}\\frac1k\\ \\geq\\ \\int_1^{n+1}\\frac{\\mathrm dt}{t}$, donc $H_n\\geq\\ln(n+1)$', couleur: 'orange', de: 3, t0: 0.6, t1: 0.75, jusqua: 5 },
    { tex: '$\\sum_{k=2}^{n}\\frac1k\\ \\leq\\ \\int_1^{n}\\frac{\\mathrm dt}{t}$, donc $H_n\\leq 1+\\ln n$', couleur: 'vert', de: 4, t0: 0.6, t1: 0.75, jusqua: 5 },
    { tex: '$\\ln(n+1)\\ \\leq\\ H_n\\ \\leq\\ 1+\\ln n$', de: 5, t0: 0.15, garde: true },
    { tex: 'On divise par $\\ln n>0$ :', de: 5, t0: 0.3, garde: true, petit: true },
    { tex: '$\\frac{\\ln(n+1)}{\\ln n}\\leq\\frac{H_n}{\\ln n}\\leq\\frac{1}{\\ln n}+1$', de: 5, t0: 0.4, garde: true },
    { tex: 'Les deux bornes tendent vers $1$, car $\\ln(n+1)=\\ln n+\\ln\\left(1+\\frac1n\\right)$.', de: 5, t0: 0.55, couleur: 'gris', petit: true, garde: true },
    { tex: '$H_n\\sim\\ln n$', de: 5, t0: 0.8, couleur: 'rouge', encadre: true, garde: true }
  ],
  etapes: [
    { duree: 2.5, texte: 'On compare $H_n$ à l\'aire sous la courbe de $t\\mapsto\\frac1t$.' },
    { duree: 3.5, texte: 'Sur chaque intervalle $[k,k+1]$, on encadre $\\frac1t$ grâce à la décroissance.' },
    { duree: 4, pause: 2.5, texte: 'On intègre l\'encadrement : l\'aire sous la courbe est entre les deux rectangles.' },
    { duree: 8, pause: 4, texte: 'Les rectangles de hauteur $\\frac1k$ posés sur $[k,k+1]$ recouvrent l\'aire de $1$ à $n+1$.' },
    { duree: 8, pause: 4, texte: 'Décalés sur $[k-1,k]$ (pour $k\\geq2$), ils sont sous la courbe, de $1$ à $n$.' },
    { duree: 6, texte: 'On regroupe les deux inégalités et on conclut par encadrement.' }
  ]
};
