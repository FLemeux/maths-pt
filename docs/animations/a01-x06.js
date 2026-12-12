/* Série de Bertrand sum 1/(n ln n) : divergence par comparaison série–intégrale. */
(window.ANIMS = window.ANIMS || {})['a01-x06'] = (function () {
  var N = 8, f = function (t) { return 1 / (t * Math.log(t)); };
  return {
    titre: 'Série de Bertrand $\\sum\\frac1{n\\ln n}$',
    repere: {
      x: [1, N + 1.6], y: [0, 0.8], marge: 70,
      xticks: [[2, '2'], [3, '3'], [4, ''], [5, ''], [6, ''], [7, ''], [8, 'n'], [9, 'n+1']],
      yticks: [[f(2), '1/(2ln2)']],
      pointilles: function () { return [3, 8]; }
    },
    objets: [
      { type: 'courbe', f: f, de_x: 2, a_x: N + 1.5, couleur: 'bleu', de: 0, trace: true },
      { type: 'texte', texte: 'y = 1/(t ln t)', x: 4.6, y: 0.2, couleur: 'bleu', de: 0, t0: 0.7 },
      { type: 'rects', liste: (function () { var L = []; for (var k = 2; k <= N; k++) L.push([k, k + 1, f(k)]); return L; })(), cascade: true, couleur: 'orange', opacite: 0.28, de: 2 },
      { type: 'aire', f: f, de_x: 2, a_x: N + 1, couleur: 'bleu', de: 2, t0: 0.6 }
    ],
    lignes: [
      { tex: '$f(t)=\\frac1{t\\ln t}$ est positive et décroissante sur $[2,+\\infty[$', de: 1, t0: 0.1 },
      { tex: 'une primitive : $\\ln(\\ln t)$ (forme $\\frac{u\'}{u}$ avec $u=\\ln t$)', de: 1, t0: 0.5, petit: true },
      { tex: '$\\sum_{k=2}^{n}\\frac1{k\\ln k}\\geq\\int_2^{n+1}\\frac{\\mathrm dt}{t\\ln t}=\\ln\\ln(n+1)-\\ln\\ln2$', de: 2, t0: 0.8, couleur: 'orange', garde: true },
      { tex: '$\\ln\\ln(n+1)\\to+\\infty$ : la série diverge, très lentement.', de: 3, t0: 0.1, garde: true },
      { tex: 'Bertrand : $\\sum\\frac1{n(\\ln n)^\\beta}$ converge $\\iff\\beta>1$', de: 3, t0: 0.5, encadre: true, petit: true, garde: true },
      { tex: 'Bien que $\\frac1{n\\ln n}=o\\left(\\frac1n\\right)$ : être négligeable devant $\\frac1n$ ne suffit pas.', de: 3, t0: 0.8, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La fonction associée au terme général.' },
      { duree: 3, pause: 2.5, texte: 'Décroissante, avec une primitive explicite : la comparaison série–intégrale s\'impose.' },
      { duree: 6, pause: 3, texte: 'Les rectangles posés sur $[k,k+1]$ recouvrent l\'aire sous la courbe.' },
      { duree: 4, texte: 'Divergence, et le résultat général.' }
    ]
  };
})();
