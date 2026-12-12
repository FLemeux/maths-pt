/* 1/(1+x²) : rayon 1 alors que la fonction est définie sur R. */
(window.ANIMS = window.ANIMS || {})['a04-x09'] = (function () {
  function S(N) { return function (x) { var s = 0; for (var k = 0; k <= N; k++) s += (k % 2 ? -1 : 1) * Math.pow(x, 2 * k); return s; }; }
  var f = function (x) { return 1 / (1 + x * x); };
  return {
    titre: '$\\frac1{1+x^2}$ : un rayon de convergence égal à $1$',
    repere: { x: [-1.9, 1.9], y: [-1.6, 2.6], marge: 46, xticks: [[-1, '−1'], [0, '0'], [1, '1']], yticks: [[0, '0'], [1, '1'], [2, '2']] },
    objets: [
      { type: 'segment', de_pt: [-1.9, 0], vers: [1.9, 0], couleur: 'gris', epaisseur: 1, de: 0 },
      { type: 'courbe', f: f, de_x: -1.9, a_x: 1.9, couleur: 'encre', epaisseur: 3.2, de: 0, trace: true },
      { type: 'courbe', f: S(4), de_x: -1.25, a_x: 1.25, couleur: 'orange', epaisseur: 2, de: 1, trace: true },
      { type: 'courbe', f: S(5), de_x: -1.2, a_x: 1.2, couleur: 'vert', epaisseur: 2, de: 1, t0: 0.4, trace: true, m0: 0.4, m1: 1 },
      { type: 'courbe', f: S(12), de_x: -1.08, a_x: 1.08, couleur: 'rouge', epaisseur: 2, de: 2, trace: true },
      { type: 'bande', x0: -1.9, x1: -1, couleur: 'rouge', de: 2, t0: 0.7 },
      { type: 'bande', x0: 1, x1: 1.9, couleur: 'rouge', de: 2, t0: 0.7 }
    ],
    lignes: [
      { tex: '$\\frac1{1+x^2}=\\sum_{n\\geq0}(-1)^nx^{2n}$ (géométrique de raison $-x^2$)', de: 0, t0: 0.3 },
      { tex: 'Valable seulement pour $|x|<1$ : $R=1$.', de: 1, t0: 0.6, couleur: 'orange' },
      { tex: 'Les sommes partielles s\'écartent de la courbe dès que $|x|>1$, alors que la fonction est $\\mathcal C^\\infty$ sur $\\mathbb R$.', de: 2, t0: 0.7, petit: true, couleur: 'rouge', garde: true },
      { tex: 'Explication (complexe) : $1+z^2$ s\'annule en $z=\\pm i$, à distance $1$ de $0$.', de: 3, t0: 0.15, petit: true, garde: true },
      { tex: 'On intègre : $\\arctan x=\\sum_{n\\geq0}\\frac{(-1)^n}{2n+1}x^{2n+1}$, rayon $1$', de: 3, t0: 0.5, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Une fonction très régulière sur tout $\\mathbb R$.' },
      { duree: 4, pause: 2.5, texte: 'Ses sommes partielles collent à la courbe… entre $-1$ et $1$.' },
      { duree: 4, pause: 3, texte: 'Avec plus de termes, l\'accord s\'améliore dedans, et c\'est pire dehors.' },
      { duree: 3, texte: 'L\'explication, et le développement d\'arctan.' }
    ]
  };
})();
