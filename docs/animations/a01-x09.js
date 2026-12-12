/* Nature de sum ln(1 + (-1)^n / sqrt n) par un développement limité. */
(window.ANIMS = window.ANIMS || {})['a01-x09'] = (function () {
  var N = 60, S = [0, 0], pts = [];
  for (var n = 2; n <= N; n++) { S[n] = S[n - 1] + Math.log(1 + (n % 2 ? -1 : 1) / Math.sqrt(n)); pts.push([n, S[n]]); }
  var c = S[N] + 0.5 * Math.log(N);           // constante pour la courbe −½ ln n + c
  var objets = [
    { type: 'courbe', f: function (t) { return -0.5 * Math.log(t) + c; }, de_x: 2, a_x: N + 2, couleur: 'rouge', epaisseur: 2, pointille: '6 5', de: 3 },
    { type: 'texte', texte: '−½ ln n + c', x: 30, y: -0.5 * Math.log(30) + c + 0.22, couleur: 'rouge', de: 3, t0: 0.4 }
  ];
  objets.push({ type: 'param', t: [0, pts.length - 1], points: pts.length - 1, f: function (t) { return pts[Math.round(t)]; }, couleur: 'bleu', epaisseur: 1.6, de: 0, trace: true });
  return {
    titre: 'Nature de $\\sum\\ln\\left(1+\\frac{(-1)^n}{\\sqrt n}\\right)$',
    repere: {
      x: [0, N + 3], y: [-2.6, 0.6], marge: 54,
      xticks: [[10, '10'], [20, '20'], [30, '30'], [40, '40'], [50, '50'], [60, '60']],
      yticks: [[0, '0'], [-1, '−1'], [-2, '−2']]
    },
    objets: objets,
    lignes: [
      { tex: 'Piège : $u_n\\sim\\frac{(-1)^n}{\\sqrt n}$, terme d\'une série convergente… mais pas de signe constant.', de: 0, t0: 0.3, petit: true },
      { tex: '$\\ln(1+x)=x-\\frac{x^2}2+O(x^3)$ avec $x=\\frac{(-1)^n}{\\sqrt n}$ :', de: 1, t0: 0.1, petit: true },
      { tex: '$u_n=\\frac{(-1)^n}{\\sqrt n}-\\frac1{2n}+O\\left(\\frac1{n^{3/2}}\\right)$', de: 1, t0: 0.4, garde: true },
      { tex: '$\\sum\\frac{(-1)^n}{\\sqrt n}$ converge (CSA) ; $\\ \\sum O\\left(\\frac1{n^{3/2}}\\right)$ converge absolument', de: 2, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: '$\\sum\\frac1{2n}$ diverge : la série diverge (vers $-\\infty$).', de: 2, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: 'Termes de signe non constant : développer jusqu\'à un terme absolument convergent', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 5, pause: 2, texte: 'Les sommes partielles oscillent… et descendent.' },
      { duree: 3.5, pause: 3, texte: 'Les équivalents ne suffisent pas : on fait un développement limité à l\'ordre $2$.' },
      { duree: 4, pause: 3, texte: 'On étudie chaque morceau séparément.' },
      { duree: 3, pause: 2.5, texte: 'Le terme $-\\frac1{2n}$ fait descendre les sommes partielles comme $-\\frac12\\ln n$.' },
      { duree: 2.5, texte: 'La méthode à retenir.' }
    ]
  };
})();
