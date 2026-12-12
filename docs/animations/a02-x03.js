/* ∫_1^{+∞} |sin t| / t diverge : aires des arches. */
(window.ANIMS = window.ANIMS || {})['a02-x03'] = (function () {
  var f = function (t) { return Math.abs(Math.sin(t)) / t; }, P = Math.PI;
  var objets = [{ type: 'courbe', f: f, de_x: 1, a_x: 6.5 * P, couleur: 'bleu', points: 300, de: 0, trace: true }];
  for (var k = 1; k <= 5; k++) {
    objets.push({ type: 'aire', f: f, de_x: k * P, a_x: (k + 1) * P, couleur: k % 2 ? 'orange' : 'vert', opacite: 0.35, de: 1, t0: 0.12 * k, t1: 0.12 * k + 0.15 });
    objets.push({ type: 'tex', tex: '\\geq\\frac{2}{' + (k + 1) + '\\pi}', en: [(k + 0.5) * P, 1 / ((k + 0.5) * P) + 0.07], pos: 'n', couleur: k % 2 ? 'orange' : 'vert', de: 2, t0: 0.1 * k });
  }
  return {
    titre: '$\\int_1^{+\\infty}\\frac{|\\sin t|}{t}\\,\\mathrm dt$ diverge',
    repere: { x: [0, 6.6 * P], y: [0, 0.75], marge: 50, xticks: [[P, 'π'], [2 * P, '2π'], [3 * P, '3π'], [4 * P, '4π'], [5 * P, '5π'], [6 * P, '6π']], yticks: [[0.5, '0,5']] },
    objets: objets,
    lignes: [
      { tex: 'Sur une arche $[k\\pi,(k+1)\\pi]$ : $\\frac1t\\geq\\frac1{(k+1)\\pi}$', de: 1, t0: 0.75, petit: true },
      { tex: '$\\int_{k\\pi}^{(k+1)\\pi}\\frac{|\\sin t|}{t}\\mathrm dt\\geq\\frac1{(k+1)\\pi}\\int_{k\\pi}^{(k+1)\\pi}|\\sin t|\\,\\mathrm dt=\\frac{2}{(k+1)\\pi}$', de: 2, t0: 0.6, garde: true },
      { tex: '$\\int_{\\pi}^{(n+1)\\pi}\\frac{|\\sin t|}{t}\\mathrm dt\\geq\\frac2\\pi\\sum_{k=1}^{n}\\frac1{k+1}\\to+\\infty$', de: 3, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: '$t\\mapsto\\frac{\\sin t}{t}$ n\'est pas intégrable sur $[1,+\\infty[$, bien que son intégrale converge', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Variante rapide : $|\\sin t|\\geq\\sin^2t=\\frac{1-\\cos2t}{2}$.', de: 4, t0: 0.55, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'La valeur absolue retourne toutes les arches vers le haut.' },
      { duree: 4, pause: 2, texte: 'On découpe l\'intégrale arche par arche.' },
      { duree: 4, pause: 3, texte: 'Chaque arche a une aire au moins égale à $\\frac2{(k+1)\\pi}$.' },
      { duree: 3, pause: 2.5, texte: 'On retrouve la série harmonique : divergence.' },
      { duree: 3, texte: 'Convergente mais pas absolument convergente.' }
    ]
  };
})();
