/* Règle n^α u_n → 0 : sum e^{-sqrt n}. */
(window.ANIMS = window.ANIMS || {})['a01-x10'] = (function () {
  var g = function (t) { return t * t * Math.exp(-Math.sqrt(t)); };
  return {
    titre: 'Règle $n^\\alpha u_n\\to0$ : $\\sum e^{-\\sqrt n}$',
    repere: {
      x: [0, 400], y: [0, 5.2], marge: 50,
      xticks: [[16, '16'], [100, '100'], [200, '200'], [300, '300'], [400, '400']],
      yticks: [[1, '1'], [g(16), '≈4,7']]
    },
    objets: [
      { type: 'courbe', f: g, de_x: 0.01, a_x: 400, couleur: 'bleu', de: 1, trace: true },
      { type: 'tex', tex: 'n^2e^{-\\sqrt n}', en: [75, 3.7], pos: 'e', couleur: 'bleu', de: 1, t0: 0.7 }
    ],
    lignes: [
      { tex: '$u_n=e^{-\\sqrt n}>0$ : aucune règle directe (d\'Alembert donne $1$).', de: 0, t0: 0.2, petit: true },
      { tex: 'On compare à $\\frac1{n^2}$ : $\\ n^2e^{-\\sqrt n}=\\exp\\left(2\\ln n-\\sqrt n\\right)\\to0$', de: 1, t0: 0.1 },
      { tex: 'Croissances comparées : $2\\ln n=o(\\sqrt n)$.', de: 1, t0: 0.5, petit: true },
      { tex: 'Donc $u_n=o\\left(\\frac1{n^2}\\right)$, et $\\sum\\frac1{n^2}$ converge : $\\sum u_n$ converge.', de: 2, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: 'Si $n^\\alpha u_n\\to0$ avec $\\alpha>1$ ($u_n\\geq0$), alors $\\sum u_n$ converge', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Et si $nu_n\\to+\\infty$ (ou une limite $>0$), $\\sum u_n$ diverge.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Pas de factorielle, pas de puissance $n$-ième : on cherche une comparaison.' },
      { duree: 5, pause: 3, texte: '$n^2e^{-\\sqrt n}$ monte jusqu\'à $n=16$, puis tend vers $0$ : l\'exponentielle gagne.' },
      { duree: 3, pause: 2.5, texte: 'La comparaison avec une série de Riemann conclut.' },
      { duree: 3, texte: 'La règle générale.' }
    ]
  };
})();
