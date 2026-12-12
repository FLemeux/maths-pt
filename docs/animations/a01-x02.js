/* Séries de Riemann par comparaison série–intégrale. */
(window.ANIMS = window.ANIMS || {})['a01-x02'] = (function () {
  var n = 5, f2 = function (t) { return 1 / (t * t); }, fr = function (t) { return 1 / Math.sqrt(t); };
  function rects(f, dec) { var L = []; for (var k = 2; k <= n; k++) L.push(dec ? [k - 1, k, f(k)] : [k, k + 1, f(k)]); return L; }
  return {
    titre: 'Séries de Riemann $\\sum\\frac1{n^\\alpha}$',
    n: n,
    repere: {
      x: [0, n + 1.6], y: [0, 1.18],
      xticks: function () { return [[1, '1'], [2, '2'], [3, '3'], [4, ''], [5, 'n'], [6, 'n+1']]; },
      yticks: function (n, s) { return s < 3 ? [[1, '1'], [0.25, '1/4']] : [[1, '1'], [1 / Math.sqrt(2), '1/√2']]; },
      pointilles: function () { return [3, 5]; }
    },
    objets: [
      { type: 'courbe', f: f2, de_x: 1, a_x: n + 1.5, couleur: 'bleu', de: 0, trace: true, jusqua: 3 },
      { type: 'texte', texte: 'y = 1/t²', x: 2.3, y: 0.42, couleur: 'bleu', de: 0, t0: 0.7, jusqua: 3 },
      { type: 'aire', f: f2, de_x: 1, a_x: n, couleur: 'bleu', de: 1, t0: 0.6, jusqua: 3 },
      { type: 'rects', liste: rects(f2, true), cascade: true, couleur: 'vert', opacite: 0.35, de: 1, jusqua: 3 },
      { type: 'courbe', f: fr, de_x: 1, a_x: n + 1.5, couleur: 'bleu', de: 3, trace: true },
      { type: 'texte', texte: 'y = 1/√t', x: 4.3, y: 0.62, couleur: 'bleu', de: 3, t0: 0.7 },
      { type: 'rects', liste: [[1, 2, 1]].concat(rects(fr, false)), cascade: true, couleur: 'orange', opacite: 0.28, de: 4 },
      { type: 'aire', f: fr, de_x: 1, a_x: n + 1, couleur: 'bleu', de: 4, t0: 0.6 }
    ],
    lignes: [
      { tex: 'Cas $\\alpha>1$ (ici $\\alpha=2$) : $t\\mapsto\\frac1{t^\\alpha}$ décroît, les rectangles sont sous la courbe.', de: 1, t0: 0.2, petit: true },
      { tex: '$\\sum_{k=2}^{n}\\frac1{k^\\alpha}\\leq\\int_1^n\\frac{\\mathrm dt}{t^\\alpha}=\\frac{1-n^{1-\\alpha}}{\\alpha-1}\\leq\\frac1{\\alpha-1}$', de: 1, t0: 0.8, couleur: 'vert' },
      { tex: 'Sommes partielles croissantes et majorées : la série converge.', de: 2, t0: 0.2, garde: true },
      { tex: 'Cas $\\alpha\\leq1$ (ici $\\alpha=\\frac12$) : rectangles au-dessus de la courbe.', de: 3, t0: 0.3, petit: true },
      { tex: '$\\sum_{k=1}^{n}\\frac1{k^\\alpha}\\geq\\int_1^{n+1}\\frac{\\mathrm dt}{t^\\alpha}\\underset{n\\to+\\infty}{\\longrightarrow}+\\infty$', de: 4, t0: 0.8, couleur: 'orange', garde: true },
      { tex: '$\\sum\\frac1{n^\\alpha}$ converge $\\iff\\alpha>1$', de: 5, t0: 0.1, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'On compare la série à l\'intégrale de $t\\mapsto\\frac1{t^2}$.' },
      { duree: 6, pause: 3, texte: 'Les rectangles de hauteur $\\frac1{k^2}$ posés sur $[k-1,k]$ sont sous la courbe.' },
      { duree: 2.5, pause: 2, texte: 'Une série à termes positifs converge si et seulement si ses sommes partielles sont majorées.' },
      { duree: 2.5, texte: 'Même méthode pour $\\alpha\\leq1$, avec les rectangles de l\'autre côté.' },
      { duree: 6, pause: 3, texte: 'Les rectangles posés sur $[k,k+1]$ recouvrent l\'aire, qui tend vers $+\\infty$.' },
      { duree: 2.5, texte: 'Le résultat à connaître (pour $\\alpha\\leq0$, le terme général ne tend même pas vers $0$).' }
    ]
  };
})();
