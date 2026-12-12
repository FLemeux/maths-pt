/* Les sommes partielles de sum x^n/n! épousent e^x. */
(window.ANIMS = window.ANIMS || {})['a04-x04'] = (function () {
  function S(N) { return function (x) { var s = 0, t = 1; for (var k = 0; k <= N; k++) { s += t; t *= x / (k + 1); } return s; }; }
  var C = ['violet', 'vert', 'orange', 'rouge', 'bleu'];
  var objets = [
    { type: 'segment', de_pt: [-3.5, 0], vers: [3.5, 0], couleur: 'gris', epaisseur: 1, de: 0 },
    { type: 'courbe', f: Math.exp, de_x: -3.5, a_x: Math.log(19.5), couleur: 'encre', epaisseur: 3.5, de: 0, trace: true },
    { type: 'tex', tex: 'e^x', en: [2.4, 14], pos: 'o', couleur: 'encre', de: 0, t0: 0.7 }
  ];
  [1, 2, 3, 5, 8].forEach(function (N, i) {
    objets.push({ type: 'courbe', f: S(N), de_x: -3.5, a_x: 3.5, couleur: C[i], epaisseur: 2, de: 1 + i, trace: true, jusqua: 2 + i, reste: 0.25 });
    objets.push({ type: 'tex', tex: 'S_' + N, en: [-3.3, Math.max(-3.5, Math.min(18, S(N)(-3.3)))], pos: 'e', couleur: C[i], de: 1 + i, t0: 0.6, jusqua: 2 + i, reste: 0 });
  });
  return {
    titre: 'Les sommes partielles de $\\sum\\frac{x^n}{n!}$',
    repere: { x: [-3.5, 3.5], y: [-4, 20], marge: 46, xticks: [[-3, '−3'], [-2, '−2'], [-1, '−1'], [0, '0'], [1, '1'], [2, '2'], [3, '3']], yticks: [[0, '0'], [5, '5'], [10, '10'], [15, '15']] },
    objets: objets,
    lignes: [
      { tex: '$S_N(x)=\\sum_{n=0}^{N}\\frac{x^n}{n!}$', de: 0, t0: 0.3 },
      { tex: '$S_1(x)=1+x$ : la tangente en $0$', de: 1, t0: 0.7, couleur: 'violet' },
      { tex: '$S_2(x)=1+x+\\frac{x^2}2$', de: 2, t0: 0.7, couleur: 'vert' },
      { tex: 'Plus $N$ est grand, plus le polynôme colle à $e^x$ loin de $0$.', de: 4, t0: 0.6, petit: true },
      { tex: 'Rayon infini : $S_N\\to e^x$ pour tout $x$, uniformément sur tout segment', de: 5, t0: 0.7, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La courbe de l\'exponentielle.' },
      { duree: 2.5, pause: 1.5, texte: 'Avec un terme : la tangente.' },
      { duree: 2.5, pause: 1.5, texte: 'Avec deux : une parabole.' },
      { duree: 2.5, pause: 1.5, texte: 'Avec trois.' },
      { duree: 2.5, pause: 1.5, texte: 'Avec cinq.' },
      { duree: 3, texte: 'Avec huit : on ne voit presque plus la différence sur $[-3,3]$.' }
    ]
  };
})();
