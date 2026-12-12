/* Intégrabilité de t^a e^{-t} sur [1, +∞[ : croissances comparées. */
(window.ANIMS = window.ANIMS || {})['a02-x08'] = (function () {
  var a = 3, f = function (t) { return Math.pow(t, a) * Math.exp(-t); }, g = function (t) { return Math.pow(t, a + 2) * Math.exp(-t); };
  return {
    titre: 'Intégrabilité de $t^ae^{-t}$ sur $[1,+\\infty[$',
    repere: { x: [0, 30], y: [0, 24], marge: 46, xticks: [[1, '1'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25']], yticks: [[5, '5'], [10, '10'], [20, '20']] },
    objets: [
      { type: 'courbe', f: f, de_x: 1, a_x: 29.5, couleur: 'bleu', de: 0, trace: true },
      { type: 'tex', tex: 't^3e^{-t}', en: [3, 1.4], pos: 'n', couleur: 'bleu', de: 0, t0: 0.6 },
      { type: 'courbe', f: g, de_x: 1, a_x: 29.5, couleur: 'orange', de: 1, trace: true },
      { type: 'tex', tex: 't^2\\cdot t^3e^{-t}', en: [9, 22], pos: 'e', couleur: 'orange', de: 1, t0: 0.6 },
      { type: 'segment', de_pt: [1, 1], vers: [29.5, 1], couleur: 'rouge', epaisseur: 1.2, pointille: '5 4', de: 2 }
    ],
    lignes: [
      { tex: 'Le réflexe : comparer à $\\frac1{t^2}$, en regardant $t^2\\times t^ae^{-t}$.', de: 1, t0: 0.1, petit: true },
      { tex: '$t^{a+2}e^{-t}\\underset{t\\to+\\infty}{\\longrightarrow}0$ (croissances comparées)', de: 1, t0: 0.6, couleur: 'orange', garde: true },
      { tex: 'Donc $t^ae^{-t}\\leq\\frac1{t^2}$ pour $t$ assez grand : $t^ae^{-t}=o\\left(\\frac1{t^2}\\right)$', de: 2, t0: 0.3, garde: true },
      { tex: '$t^ae^{-t}$ est intégrable sur $[1,+\\infty[$ pour tout réel $a$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Même idée pour $\\frac{\\ln t}{t^\\alpha}$ ($\\alpha>1$) : comparer à $\\frac1{t^\\beta}$ avec $1<\\beta<\\alpha$.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'La fonction monte, puis l\'exponentielle l\'écrase.' },
      { duree: 4.5, pause: 3, texte: 'Même multipliée par $t^2$, elle finit par tendre vers $0$.' },
      { duree: 3, pause: 2.5, texte: 'Au-delà d\'un certain $t$, la courbe orange passe sous la droite $y=1$.' },
      { duree: 3, texte: 'Le résultat, valable pour tout exposant.' }
    ]
  };
})();
