/* ∫_1^{+∞} sin t / t converge, par intégration par parties. */
(window.ANIMS = window.ANIMS || {})['a02-x02'] = (function () {
  var f = function (t) { return Math.sin(t) / t; }, P = Math.PI;
  return {
    titre: '$\\int_1^{+\\infty}\\frac{\\sin t}{t}\\,\\mathrm dt$ converge',
    repere: { x: [0, 31], y: [-0.35, 0.9], marge: 56, xticks: [[1, '1'], [P, 'π'], [2 * P, '2π'], [3 * P, '3π'], [4 * P, ''], [5 * P, ''], [6 * P, ''], [7 * P, ''], [8 * P, ''], [9 * P, '9π']], yticks: [[0, '0'], [0.5, '0,5']] },
    objets: [
      { type: 'segment', de_pt: [0, 0], vers: [31, 0], couleur: 'gris', epaisseur: 1, de: 0 },
      { type: 'courbe', f: f, de_x: 1, a_x: 30.5, couleur: 'bleu', points: 400, de: 0, trace: true },
      { type: 'aire', f: f, de_x: 1, a_x: function (n, u) { return 1 + 29 * u; }, couleur: 'bleu', opacite: 0.22, de: 1, m0: 0, m1: 0.9 },
      { type: 'courbe', f: function (t) { return 1 / t; }, de_x: 1.2, a_x: 30.5, couleur: 'gris', epaisseur: 1.2, pointille: '4 4', de: 1, t0: 0.5 },
      { type: 'courbe', f: function (t) { return -1 / t; }, de_x: 3, a_x: 30.5, couleur: 'gris', epaisseur: 1.2, pointille: '4 4', de: 1, t0: 0.5 }
    ],
    lignes: [
      { tex: 'Pas de primitive explicite, et $\\left|\\frac{\\sin t}{t}\\right|\\leq\\frac1t$ ne suffit pas.', de: 0, t0: 0.5, petit: true },
      { tex: 'Les aires positives et négatives se compensent de mieux en mieux.', de: 1, t0: 0.5, petit: true },
      { tex: 'IPP sur $[1,X]$ avec $u=-\\cos t$, $v=\\frac1t$ :', de: 2, t0: 0.05, petit: true, garde: true },
      { tex: '$\\int_1^X\\frac{\\sin t}{t}\\mathrm dt=\\left[-\\frac{\\cos t}{t}\\right]_1^X-\\int_1^X\\frac{\\cos t}{t^2}\\mathrm dt$', de: 2, t0: 0.2, garde: true },
      { tex: '$\\left[-\\frac{\\cos t}{t}\\right]_1^X=\\cos1-\\frac{\\cos X}{X}\\to\\cos1$', de: 3, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\left|\\frac{\\cos t}{t^2}\\right|\\leq\\frac1{t^2}$ : intégrable sur $[1,+\\infty[$ (Riemann, $2>1$)', de: 3, t0: 0.45, couleur: 'vert', garde: true },
      { tex: 'Les deux termes ont une limite : l\'intégrale converge', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'L\'IPP « remonte » un $t$ au dénominateur : $\\frac1t$ devient $\\frac1{t^2}$.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'La fonction oscille, d\'amplitude $\\frac1t$.' },
      { duree: 5, pause: 2, texte: 'L\'aire algébrique, quand la borne supérieure grandit.' },
      { duree: 3, pause: 2.5, texte: 'On intègre par parties sur un segment.' },
      { duree: 4, pause: 3, texte: 'Le crochet a une limite et la nouvelle intégrale est absolument convergente.' },
      { duree: 3, texte: 'Conclusion et idée à retenir.' }
    ]
  };
})();
