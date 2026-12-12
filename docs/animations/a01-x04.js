/* Reste de la série de Riemann sum 1/k^2 : R_n ~ 1/n. */
(window.ANIMS = window.ANIMS || {})['a01-x04'] = (function () {
  var n = 3, N = 9, f = function (t) { return 1 / (t * t); };
  function rects(dec) { var L = []; for (var k = n + 1; k <= N; k++) L.push(dec ? [k - 1, k, f(k)] : [k, k + 1, f(k)]); return L; }
  return {
    titre: 'Reste de $\\sum\\frac1{k^2}$ : $R_n\\sim\\frac1n$',
    repere: {
      x: [1.5, N + 1.2], y: [0, 0.125], marge: 84,
      xticks: [[3, 'n'], [4, 'n+1'], [5, 'n+2'], [6, ''], [7, ''], [8, ''], [9, ''], [10, '']],
      yticks: [[1 / 9, '1/n²'], [1 / 16, '1/(n+1)²']]
    },
    objets: [
      { type: 'courbe', f: f, de_x: 2.8, a_x: N + 1.1, couleur: 'bleu', de: 0, trace: true },
      { type: 'texte', texte: 'y = 1/t²', x: 5.6, y: 0.05, couleur: 'bleu', de: 0, t0: 0.7 },
      { type: 'rects', liste: rects(true), cascade: true, couleur: 'vert', opacite: 0.35, de: 1, jusqua: 2, reste: 0.3 },
      { type: 'aire', f: f, de_x: n, a_x: N, couleur: 'bleu', de: 1, t0: 0.6, jusqua: 2 },
      { type: 'rects', liste: rects(false), cascade: true, couleur: 'orange', opacite: 0.22, de: 2 },
      { type: 'aire', f: f, de_x: n + 1, a_x: N + 1, couleur: 'bleu', de: 2, t0: 0.6 }
    ],
    lignes: [
      { tex: '$R_n=\\sum_{k=n+1}^{+\\infty}\\frac1{k^2}$ : on encadre chaque terme par une intégrale.', de: 0, t0: 0.4, petit: true },
      { tex: 'Rectangles sous la courbe : $\\frac1{k^2}\\leq\\int_{k-1}^{k}\\frac{\\mathrm dt}{t^2}$', de: 1, t0: 0.2, couleur: 'vert' },
      { tex: '$R_n\\leq\\int_n^{+\\infty}\\frac{\\mathrm dt}{t^2}=\\frac1n$', de: 1, t0: 0.8, couleur: 'vert', garde: true },
      { tex: 'Rectangles au-dessus : $\\frac1{k^2}\\geq\\int_{k}^{k+1}\\frac{\\mathrm dt}{t^2}$', de: 2, t0: 0.2, couleur: 'orange' },
      { tex: '$R_n\\geq\\int_{n+1}^{+\\infty}\\frac{\\mathrm dt}{t^2}=\\frac1{n+1}$', de: 2, t0: 0.8, couleur: 'orange', garde: true },
      { tex: '$\\frac{n}{n+1}\\leq nR_n\\leq1$ donc $nR_n\\to1$', de: 3, t0: 0.2, garde: true },
      { tex: '$R_n\\sim\\frac1n$', de: 3, t0: 0.6, encadre: true, garde: true },
      { tex: 'Même méthode : $\\sum_{k>n}\\frac1{k^\\alpha}\\sim\\frac{1}{(\\alpha-1)n^{\\alpha-1}}$ pour $\\alpha>1$.', de: 3, t0: 0.85, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'On regarde la queue de la série, au-delà du rang $n$.' },
      { duree: 6, pause: 3, texte: 'Les termes à partir de $n+1$, posés à gauche, sont sous la courbe : majoration.' },
      { duree: 6, pause: 3, texte: 'Posés à droite, ils recouvrent l\'aire : minoration.' },
      { duree: 4, texte: 'L\'encadrement donne l\'équivalent.' }
    ]
  };
})();
