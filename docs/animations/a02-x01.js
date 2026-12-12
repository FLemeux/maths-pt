/* Intégrales de Riemann en 0 et en +∞. */
(window.ANIMS = window.ANIMS || {})['a02-x01'] = (function () {
  var r = function (t) { return 1 / Math.sqrt(t); }, c = function (t) { return 1 / (t * t); };
  return {
    titre: 'Intégrales de Riemann $\\int\\frac{\\mathrm dt}{t^\\alpha}$',
    repere: { x: [0, 6.2], y: [0, 3.2], marge: 50, xticks: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, 'X']], yticks: [[1, '1'], [2, '2'], [3, '3']] },
    objets: [
      { type: 'courbe', f: r, de_x: 0.1, a_x: 6.1, couleur: 'bleu', de: 0, trace: true, jusqua: 3 },
      { type: 'texte', texte: 'y = 1/√t', x: 1.4, y: 1.4, couleur: 'bleu', de: 0, t0: 0.6, jusqua: 3 },
      { type: 'aire', f: r, de_x: function (n, u) { return 0.6 - 0.59 * u; }, a_x: 1, couleur: 'bleu', opacite: 0.25, de: 1, m0: 0.1, m1: 0.9, jusqua: 3 },
      { type: 'texte', texte: 'ε', x: function (n, u) { return 0.6 - 0.59 * u; }, y: -0.15, couleur: 'rouge', de: 1, m0: 0.1, m1: 0.9, jusqua: 3 },
      { type: 'courbe', f: c, de_x: 0.55, a_x: 6.1, couleur: 'vert', de: 3, trace: true },
      { type: 'texte', texte: 'y = 1/t²', x: 1.5, y: 0.75, couleur: 'vert', de: 3, t0: 0.6 },
      { type: 'aire', f: c, de_x: 1, a_x: function (n, u) { return 1.5 + 4.5 * u; }, couleur: 'vert', opacite: 0.3, de: 4, m0: 0.1, m1: 0.9 }
    ],
    lignes: [
      { tex: 'En $0$, $\\alpha=\\frac12$ : $\\int_\\varepsilon^1\\frac{\\mathrm dt}{\\sqrt t}=2-2\\sqrt\\varepsilon\\underset{\\varepsilon\\to0}{\\longrightarrow}2$', de: 1, t0: 0.85, couleur: 'bleu' },
      { tex: 'En $0$ : $\\int_0^1\\frac{\\mathrm dt}{t^\\alpha}$ converge $\\iff\\alpha<1$', de: 2, t0: 0.2, encadre: true, petit: true, garde: true },
      { tex: 'En $+\\infty$, $\\alpha=2$ : $\\int_1^X\\frac{\\mathrm dt}{t^2}=1-\\frac1X\\underset{X\\to+\\infty}{\\longrightarrow}1$', de: 4, t0: 0.85, couleur: 'vert' },
      { tex: 'En $+\\infty$ : $\\int_1^{+\\infty}\\frac{\\mathrm dt}{t^\\alpha}$ converge $\\iff\\alpha>1$', de: 5, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Le calcul : pour $\\alpha\\neq1$, une primitive est $\\frac{t^{1-\\alpha}}{1-\\alpha}$ ; pour $\\alpha=1$, $\\ln t$ (divergence aux deux bornes).', de: 5, t0: 0.45, petit: true, garde: true },
      { tex: 'Donc $\\int_0^{+\\infty}\\frac{\\mathrm dt}{t^\\alpha}$ diverge toujours.', de: 5, t0: 0.75, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La courbe de $t\\mapsto\\frac1{\\sqrt t}$ a une asymptote verticale en $0$.' },
      { duree: 5, pause: 3, texte: 'On calcule l\'aire de $\\varepsilon$ à $1$ et on fait tendre $\\varepsilon$ vers $0$ : elle reste finie.' },
      { duree: 2.5, pause: 2, texte: 'En $0$, l\'exposant doit être petit.' },
      { duree: 2.5, texte: 'En $+\\infty$, avec $t\\mapsto\\frac1{t^2}$.' },
      { duree: 5, pause: 3, texte: 'On calcule l\'aire de $1$ à $X$ et on fait tendre $X$ vers $+\\infty$.' },
      { duree: 3, texte: 'En $+\\infty$, l\'exposant doit être grand.' }
    ]
  };
})();
