/* Constante d'Euler : H_n − ln(n+1) croît et reste majorée par 1. */
(window.ANIMS = window.ANIMS || {})['a01-x03'] = (function () {
  var n = 5;
  // morceau k : entre le haut du rectangle (hauteur 1/k sur [k, k+1]) et la courbe 1/t
  function morceau(k) {
    return function (nn, u) {
      var d = -(k - 1) * u, P = [[k + d, 1 / k]];
      for (var i = 0; i <= 24; i++) { var t = k + 1 - i / 24; P.push([t + d, 1 / t]); }
      return P;
    };
  }
  var objets = [
    { type: 'courbe', f: function (t) { return 1 / t; }, de_x: 1, a_x: n + 1.5, couleur: 'bleu', de: 0, trace: true },
    { type: 'rects', liste: (function () { var L = []; for (var k = 1; k <= n; k++) L.push([k, k + 1, 1 / k]); return L; })(), couleur: 'orange', opacite: 0.12, de: 0, t0: 0.6, jusqua: 2, reste: 0.35 },
    { type: 'polygone', sommets: [[1, 0], [2, 0], [2, 1], [1, 1]], couleur: 'rouge', epaisseur: 2, de: 2, t0: 0 }
  ];
  for (var k = 1; k <= n; k++)       // les morceaux à leur place (étape 1)…
    objets.push({ type: 'polygone', sommets: morceau(k)(0, 0), couleur: 'orange', remplir: 0.55, epaisseur: 1.2, de: 1, t0: 0.1 * k, t1: 0.1 * k + 0.2, jusqua: 2 });
  for (var j = 1; j <= n; j++)       // …puis qui glissent vers la gauche (étape 2)
    objets.push({ type: 'polygone', sommets: morceau(j), couleur: 'orange', remplir: 0.55, epaisseur: 1.2, de: 2, t0: 0, t1: 0.01, m0: 0.15, m1: 0.85 });
  return {
    titre: 'Constante d\'Euler : $H_n-\\ln n$ converge',
    n: n,
    repere: {
      x: [0, n + 1.6], y: [0, 1.18],
      xticks: [[1, '1'], [2, '2'], [3, '3'], [4, ''], [5, 'n'], [6, 'n+1']],
      yticks: [[1, '1'], [0.5, '1/2']],
      pointilles: function () { return [3, 5]; }
    },
    objets: objets,
    lignes: [
      { tex: '$v_n=H_n-\\ln(n+1)=\\sum_{k=1}^{n}\\left(\\frac1k-\\int_k^{k+1}\\frac{\\mathrm dt}{t}\\right)$', de: 1, t0: 0.1 },
      { tex: 'Chaque terme est l\'aire d\'un morceau orange, positive : $(v_n)$ est croissante.', de: 1, t0: 0.7, petit: true, couleur: 'orange' },
      { tex: 'Les morceaux glissent dans le carré $[1,2]\\times[0,1]$ sans se chevaucher : $v_n\\leq1$.', de: 2, t0: 0.85, petit: true, couleur: 'rouge', garde: true },
      { tex: 'Croissante et majorée : $v_n\\to\\gamma$', de: 3, t0: 0.1, garde: true },
      { tex: 'et $H_n-\\ln n=v_n+\\ln\\left(1+\\frac1n\\right)\\to\\gamma$', de: 3, t0: 0.4, garde: true },
      { tex: '$H_n=\\ln n+\\gamma+o(1)$, $\\ \\gamma\\approx0{,}577$', de: 3, t0: 0.7, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La courbe de $t\\mapsto\\frac1t$ et les rectangles de hauteur $\\frac1k$ sur $[k,k+1]$.' },
      { duree: 4, pause: 3, texte: 'Ce qui dépasse de la courbe : un petit morceau par rectangle.' },
      { duree: 5, pause: 3, texte: 'On fait glisser chaque morceau vers la gauche, jusqu\'au premier rectangle.' },
      { duree: 4, texte: 'D\'où la convergence et le développement asymptotique.' }
    ]
  };
})();
