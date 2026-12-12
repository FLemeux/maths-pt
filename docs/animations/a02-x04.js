/* Intégrale de Gauss : convergence par comparaison. */
(window.ANIMS = window.ANIMS || {})['a02-x04'] = (function () {
  var g = function (t) { return Math.exp(-t * t); }, h = function (t) { return Math.exp(-t); };
  return {
    titre: 'Intégrale de Gauss : $\\int_0^{+\\infty}e^{-t^2}\\,\\mathrm dt$',
    repere: { x: [0, 4.2], y: [0, 1.15], marge: 50, xticks: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yticks: [[1, '1'], [Math.exp(-1), '1/e']] },
    objets: [
      { type: 'courbe', f: g, de_x: 0, a_x: 4.1, couleur: 'bleu', de: 0, trace: true },
      { type: 'tex', tex: 'e^{-t^2}', en: [0.75, 0.75], pos: 'e', couleur: 'bleu', de: 0, t0: 0.6 },
      { type: 'courbe', f: h, de_x: 0, a_x: 4.1, couleur: 'orange', de: 1, trace: true },
      { type: 'tex', tex: 'e^{-t}', en: [2, 0.2], pos: 'n', couleur: 'orange', de: 1, t0: 0.6 },
      { type: 'bande', x0: 1, x1: 4.2, couleur: 'vert', de: 2 },
      { type: 'aire', f: g, de_x: 0, a_x: 4.1, couleur: 'bleu', opacite: 0.3, de: 3 }
    ],
    lignes: [
      { tex: 'Continue sur $[0,+\\infty[$ : seul $+\\infty$ pose problème.', de: 0, t0: 0.5, petit: true },
      { tex: 'Pour $t\\geq1$ : $t^2\\geq t$ donc $0\\leq e^{-t^2}\\leq e^{-t}$', de: 2, t0: 0.15, couleur: 'vert', garde: true },
      { tex: '$\\int_1^{+\\infty}e^{-t}\\mathrm dt$ converge, donc $\\int_1^{+\\infty}e^{-t^2}\\mathrm dt$ aussi (comparaison).', de: 2, t0: 0.5, petit: true, garde: true },
      { tex: 'Autre voie : $t^2e^{-t^2}\\to0$, donc $e^{-t^2}=o\\left(\\frac1{t^2}\\right)$.', de: 2, t0: 0.8, petit: true, garde: true },
      { tex: '$\\int_0^{+\\infty}e^{-t^2}\\,\\mathrm dt=\\frac{\\sqrt\\pi}{2}$ (valeur admise ou calculée en exercice)', de: 3, t0: 0.2, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La cloche de Gauss, sans primitive explicite.' },
      { duree: 2.5, pause: 1.5, texte: 'On la compare à une fonction qu\'on sait intégrer.' },
      { duree: 4, pause: 3, texte: 'À partir de $t=1$, la courbe bleue est sous la courbe orange.' },
      { duree: 3, texte: 'L\'intégrale converge : sa valeur est à connaître.' }
    ]
  };
})();
