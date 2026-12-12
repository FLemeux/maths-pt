/* Règle de d'Alembert sur sum n!/n^n. */
(window.ANIMS = window.ANIMS || {})['a01-x07'] = (function () {
  var N = 14, objets = [
    { type: 'segment', de_pt: [0.5, 1 / Math.E], vers: [N + 0.6, 1 / Math.E], couleur: 'rouge', epaisseur: 1.4, pointille: '6 5', de: 2 },
    { type: 'texte', texte: '1/e', x: N - 0.4, y: 1 / Math.E - 0.06, couleur: 'rouge', de: 2 },
    { type: 'segment', de_pt: [0.5, 1], vers: [N + 0.6, 1], couleur: 'gris', epaisseur: 1, pointille: '3 4', de: 2 }
  ];
  for (var n = 1; n <= N; n++)
    objets.push({ type: 'point', en: [n, Math.pow(n / (n + 1), n)], couleur: 'bleu', rayon: 4.5, de: 2, t0: 0.05 + 0.6 * n / N, t1: 0.1 + 0.6 * n / N });
  return {
    titre: 'Règle de d\'Alembert : $\\sum\\frac{n!}{n^n}$',
    repere: {
      x: [0, N + 1], y: [0, 1.1], marge: 60,
      xticks: (function () { var T = []; for (var k = 1; k <= N; k++) T.push([k, k % 5 === 0 || k === 1 ? String(k) : '']); return T; })(),
      yticks: [[0.5, '0,5'], [1, '1']]
    },
    objets: objets,
    lignes: [
      { tex: '$u_n=\\frac{n!}{n^n}>0$ : présence de $n!$ et de $n^n$, on regarde $\\frac{u_{n+1}}{u_n}$.', de: 0, t0: 0.2, petit: true },
      { tex: '$\\frac{u_{n+1}}{u_n}=\\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{n!}=\\frac{(n+1)\\,n^n}{(n+1)^{n+1}}=\\left(\\frac{n}{n+1}\\right)^n$', de: 1, t0: 0.15 },
      { tex: '$\\left(\\frac{n}{n+1}\\right)^n=\\exp\\left(-n\\ln\\left(1+\\frac1n\\right)\\right)\\to e^{-1}$', de: 1, t0: 0.6 },
      { tex: '$\\frac{u_{n+1}}{u_n}\\to\\frac1e<1$ : la série converge.', de: 2, t0: 0.8, couleur: 'bleu', garde: true },
      { tex: 'Si $\\frac{u_{n+1}}{u_n}\\to\\ell$ : $\\ell<1$ converge, $\\ell>1$ diverge, $\\ell=1$ on ne sait pas', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Factorielles et puissances : le réflexe d\'Alembert.' },
      { duree: 4.5, pause: 3, texte: 'On simplifie le quotient, puis on passe à l\'exponentielle pour la limite.' },
      { duree: 4.5, pause: 2.5, texte: 'Les valeurs du rapport s\'approchent de $\\frac1e\\approx0{,}37$.' },
      { duree: 3, texte: 'La règle et son cas douteux.' }
    ]
  };
})();
