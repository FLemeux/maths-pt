/* Deux bornes à étudier séparément : ∫_0^{+∞} ln t / (√t (1+t)) dt. */
(window.ANIMS = window.ANIMS || {})['a02-x10'] = (function () {
  var f = function (t) { return Math.log(t) / (Math.sqrt(t) * (1 + t)); };
  return {
    titre: '$\\int_0^{+\\infty}\\frac{\\ln t}{\\sqrt t\\,(1+t)}\\,\\mathrm dt$',
    repere: { x: [0, 12.5], y: [-2.6, 0.6], marge: 46, xticks: [[1, '1'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']], yticks: [[0, '0'], [-1, '−1'], [-2, '−2']] },
    objets: [
      { type: 'segment', de_pt: [0, 0], vers: [12.5, 0], couleur: 'gris', epaisseur: 1, de: 0 },
      { type: 'courbe', f: f, de_x: 0.012, a_x: 12.4, couleur: 'bleu', points: 300, de: 0, trace: true },
      { type: 'bande', x0: 0, x1: 1, couleur: 'orange', de: 1 },
      { type: 'aire', f: f, de_x: 0.012, a_x: 1, couleur: 'orange', opacite: 0.3, de: 1, t0: 0.4 },
      { type: 'aire', f: f, de_x: 1, a_x: 12.4, couleur: 'vert', opacite: 0.35, de: 2, t0: 0.4 }
    ],
    lignes: [
      { tex: 'Continue sur $]0,+\\infty[$ : deux bornes, on coupe en $1$.', de: 0, t0: 0.5, petit: true },
      { tex: 'En $0$ : $\\frac{\\ln t}{\\sqrt t(1+t)}\\sim\\frac{\\ln t}{\\sqrt t}=o\\left(\\frac1{t^{3/4}}\\right)$ car $t^{1/4}\\ln t\\to0$', de: 1, t0: 0.6, couleur: 'orange', garde: true },
      { tex: 'En $+\\infty$ : $\\frac{\\ln t}{\\sqrt t(1+t)}\\sim\\frac{\\ln t}{t^{3/2}}=o\\left(\\frac1{t^{5/4}}\\right)$', de: 2, t0: 0.6, couleur: 'vert', garde: true },
      { tex: 'Intégrable sur $]0,1]$ et sur $[1,+\\infty[$ : l\'intégrale converge.', de: 3, t0: 0.1, garde: true },
      { tex: 'Bonus : $t=\\frac1u$ transforme l\'intégrale en son opposée, donc elle vaut $0$', de: 3, t0: 0.5, encadre: true, petit: true, garde: true },
      { tex: 'Les aires orange et verte sont égales.', de: 3, t0: 0.8, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'La fonction est négative sur $]0,1[$, positive ensuite.' },
      { duree: 4, pause: 3, texte: 'En $0$ : on compare à une intégrale de Riemann d\'exposant $<1$.' },
      { duree: 4, pause: 3, texte: 'En $+\\infty$ : exposant $>1$, avec un peu de marge pour absorber le $\\ln$.' },
      { duree: 4, texte: 'Conclusion, et une jolie valeur.' }
    ]
  };
})();
