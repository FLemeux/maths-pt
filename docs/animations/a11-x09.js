/* Image du cercle unité par une matrice symétrique : une ellipse d'axes propres. */
(window.ANIMS = window.ANIMS || {})['a11-x09'] = (function () {
  var S = [[2, 1], [1, 2]], r2 = Math.SQRT2, V1 = [1 / r2, 1 / r2], V2 = [-1 / r2, 1 / r2];
  function img(t, u) { var X = G.pol(1, t); return G.lin(X, G.mat(S, X), u); }
  var pts = [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return k * Math.PI / 4 + 0.35; });
  var objets = [
    { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1, t); }, couleur: 'grisclair', epaisseur: 1.4, pointille: '4 5', de: 0 },
    { type: 'param', t: [0, 2 * Math.PI], f: function (t, n, u) { return img(t, u); }, couleur: 'orange', epaisseur: 2.6, de: 1, m0: 0.1, m1: 0.8 },
    { type: 'droite', dir: V1, longueur: 4, couleur: 'bleu', epaisseur: 1.4, pointille: '6 5', de: 2 },
    { type: 'droite', dir: V2, longueur: 4, couleur: 'vert', epaisseur: 1.4, pointille: '6 5', de: 2, t0: 0.2 },
    { type: 'segment', de_pt: [0, 0], vers: [3 / r2, 3 / r2], couleur: 'bleu', epaisseur: 3, nom: '3', milieu: true, pos: 'se', de: 2, t0: 0.4 },
    { type: 'segment', de_pt: [0, 0], vers: [-1 / r2, 1 / r2], couleur: 'vert', epaisseur: 3, nom: '1', milieu: true, pos: 'ne', de: 2, t0: 0.55 }
  ];
  pts.forEach(function (t) {
    objets.push({ type: 'point', en: function (n, u) { return img(t, u); }, couleur: 'orange', rayon: 3.5, de: 1, m0: 0.1, m1: 0.8 });
    objets.push({ type: 'segment', de_pt: G.pol(1, t), vers: function (n, u) { return img(t, u); }, couleur: 'orange', epaisseur: 1, pointille: '2 3', de: 1, m0: 0.1, m1: 0.8 });
  });
  return {
    titre: 'Image du cercle unité par une matrice symétrique',
    repere: { ortho: true, x: [-3, 3], y: [-2.45, 2.45] },
    objets: objets,
    lignes: [
      { tex: '$S=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ : on applique $S$ aux points du cercle.', de: 0, t0: 0.3, petit: true, garde: true },
      { tex: 'Dans la base orthonormée $(v_1,v_2)$ : $S$ agit par $(y_1,y_2)\\mapsto(3y_1,\\ y_2)$.', de: 2, t0: 0.2, petit: true, garde: true },
      { tex: '$y_1^2+y_2^2=1\\ \\longmapsto\\ \\frac{Y_1^2}{9}+Y_2^2=1$', de: 2, t0: 0.6, garde: true },
      { tex: 'Ellipse d\'axes les droites propres, de demi-axes les valeurs propres $3$ et $1$', de: 3, t0: 0.15, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le cercle unité.' },
      { duree: 4.5, pause: 2.5, texte: 'Chaque point $X$ du cercle part vers $SX$.' },
      { duree: 3.5, pause: 3, texte: 'Les axes de l\'ellipse sont les directions propres.' },
      { duree: 3, texte: 'C\'est le théorème spectral vu géométriquement.' }
    ]
  };
})();
