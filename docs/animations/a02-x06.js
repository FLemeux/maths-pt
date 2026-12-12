/* ∫_0^1 ln t dt, puis ∫_0^{π/2} ln(sin t) dt. */
(window.ANIMS = window.ANIMS || {})['a02-x06'] = (function () {
  var P = Math.PI, ls = function (t) { return Math.log(Math.sin(t)); }, lc = function (t) { return Math.log(Math.cos(t)); };
  return {
    titre: '$\\int_0^1\\ln t\\,\\mathrm dt$ et $\\int_0^{\\pi/2}\\ln(\\sin t)\\,\\mathrm dt$',
    repere: { x: [0, 1.75], y: [-3.2, 0.5], marge: 50, xticks: [[1, '1'], [P / 4, 'π/4'], [P / 2, 'π/2']], yticks: [[0, '0'], [-1, '−1'], [-2, '−2'], [-3, '−3']] },
    objets: [
      { type: 'segment', de_pt: [0, 0], vers: [1.75, 0], couleur: 'gris', epaisseur: 1, de: 0 },
      { type: 'courbe', f: Math.log, de_x: 0.04, a_x: 1.05, couleur: 'bleu', de: 0, trace: true, jusqua: 2 },
      { type: 'aire', f: Math.log, de_x: 0.04, a_x: 1, couleur: 'bleu', opacite: 0.25, de: 1, jusqua: 2 },
      { type: 'courbe', f: ls, de_x: 0.04, a_x: P / 2, couleur: 'orange', de: 2, trace: true },
      { type: 'courbe', f: lc, de_x: 0, a_x: P / 2 - 0.04, couleur: 'vert', de: 3, trace: true },
      { type: 'aire', f: ls, de_x: 0.04, a_x: P / 2, couleur: 'orange', opacite: 0.18, de: 2, t0: 0.6 },
      { type: 'tex', tex: '\\ln\\sin t', en: [0.35, -1.2], pos: 'o', couleur: 'orange', de: 2, t0: 0.6 },
      { type: 'tex', tex: '\\ln\\cos t', en: [1.25, -1.2], pos: 'e', couleur: 'vert', de: 3, t0: 0.6 }
    ],
    lignes: [
      { tex: '$\\ln$ n\'est pas bornée en $0$, mais $\\left[t\\ln t-t\\right]_\\varepsilon^1=-1-\\varepsilon\\ln\\varepsilon+\\varepsilon\\to-1$', de: 1, t0: 0.2 },
      { tex: '$\\int_0^1\\ln t\\,\\mathrm dt=-1$', de: 1, t0: 0.7, couleur: 'bleu', garde: true },
      { tex: '$I=\\int_0^{\\pi/2}\\ln\\sin t\\,\\mathrm dt$ converge : $\\ln\\sin t\\sim\\ln t$ en $0$.', de: 2, t0: 0.6, petit: true, garde: true },
      { tex: 'Symétrie $t\\mapsto\\frac\\pi2-t$ : $I=\\int_0^{\\pi/2}\\ln\\cos t\\,\\mathrm dt$', de: 3, t0: 0.6, couleur: 'vert', garde: true },
      { tex: '$2I=\\int_0^{\\pi/2}\\ln\\frac{\\sin2t}{2}\\mathrm dt=-\\frac\\pi2\\ln2+\\int_0^{\\pi/2}\\ln\\sin2t\\,\\mathrm dt$', de: 4, t0: 0.15, garde: true },
      { tex: 'avec $u=2t$ puis la symétrie : $\\int_0^{\\pi/2}\\ln\\sin2t\\,\\mathrm dt=\\frac12\\int_0^{\\pi}\\ln\\sin u\\,\\mathrm du=I$', de: 4, t0: 0.5, petit: true, garde: true },
      { tex: '$I=-\\frac\\pi2\\ln2$', de: 5, t0: 0.15, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Le logarithme, négatif sur $]0,1[$.' },
      { duree: 4, pause: 3, texte: 'L\'aire est finie : primitive $t\\ln t-t$ et croissances comparées en $0$.' },
      { duree: 3, pause: 2, texte: 'Plus difficile : $\\ln\\sin t$ sur $\\left]0,\\frac\\pi2\\right]$.' },
      { duree: 3, pause: 2.5, texte: 'La courbe de $\\ln\\cos$ est la symétrique : même aire.' },
      { duree: 5, pause: 3, texte: 'On additionne les deux et on utilise $\\sin t\\cos t=\\frac{\\sin2t}2$.' },
      { duree: 2.5, texte: 'Le résultat.' }
    ]
  };
})();
