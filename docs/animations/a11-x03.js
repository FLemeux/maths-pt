/* S_θ = R_θ S_0 : une réflexion = réflexion par rapport à (Ox), puis rotation. */
(window.ANIMS = window.ANIMS || {})['a11-x03'] = (function () {
  var T = 2 * Math.PI / 3, M = [1.25, 0.5], M1 = [1.25, -0.5], M2 = G.rot(M1, T);
  return {
    titre: 'Toute réflexion s\'écrit $S_\\theta=R_\\theta S_0$',
    repere: { ortho: true, x: [-1.9, 1.9], y: [-1.15, 1.7] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(G.norme(M), t); }, couleur: 'grisclair', epaisseur: 1.2, pointille: '4 5', de: 0 },
      { type: 'point', en: M, couleur: 'orange', nom: 'M', pos: 'e', de: 0, t0: 0.3 },
      // S_0 : symétrie par rapport à (Ox)
      { type: 'segment', de_pt: M, vers: function (n, u) { return G.lin(M, M1, u); }, couleur: 'bleu', epaisseur: 1.4, pointille: '3 4', de: 1, m0: 0.1, m1: 0.6 },
      { type: 'point', en: function (n, u) { return G.lin(M, M1, u); }, couleur: 'bleu', nom: 'M_1=S_0(M)', pos: 'e', de: 1, t0: 0.1, m0: 0.1, m1: 0.6 },
      // R_θ : rotation de M1
      { type: 'param', t: [0, 1], f: function (t, n, u) { return G.rot(M1, T * t * u); }, couleur: 'vert', epaisseur: 1.6, pointille: '3 4', de: 2, m0: 0.1, m1: 0.75 },
      { type: 'arc', a0: G.ang(M1), a1: function (n, u) { return G.ang(M1) + T * u; }, r: 0.45, couleur: 'vert', nom: '\\theta', de: 2, m0: 0.1, m1: 0.75 },
      { type: 'point', en: function (n, u) { return G.rot(M1, T * u); }, couleur: 'vert', nom: 'M_2', pos: 'o', de: 2, t0: 0.1, m0: 0.1, m1: 0.75 },
      // l'axe d'angle θ/2 : M2 est le symétrique de M
      { type: 'droite', dir: G.pol(1, T / 2), longueur: 1.8, couleur: 'violet', epaisseur: 2, pointille: '8 5', nom: '\\Delta_{\\theta/2}', posNom: G.pol(1.6, T / 2), pos: 'e', de: 3 },
      { type: 'segment', de_pt: M, vers: M2, couleur: 'rouge', epaisseur: 1.6, de: 3, t0: 0.3 },
      { type: 'arc', a0: 0, a1: T / 2, r: 0.3, couleur: 'violet', nom: '\\frac\\theta2', de: 3, t0: 0.15 }
    ],
    lignes: [
      { tex: '$S_0=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$ : réflexion par rapport à $(Ox)$', de: 1, t0: 0.5, couleur: 'bleu' },
      { tex: 'puis la rotation $R_\\theta$', de: 2, t0: 0.5, couleur: 'vert', petit: true },
      { tex: '$R_\\theta S_0=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$', de: 3, t0: 0.05, garde: true },
      { tex: '$\\phantom{R_\\theta S_0}=\\begin{pmatrix}\\cos\\theta&\\sin\\theta\\\\ \\sin\\theta&-\\cos\\theta\\end{pmatrix}=S_\\theta$', de: 3, t0: 0.25, garde: true },
      { tex: 'On retrouve $S_\\theta$ : $M_2$ est le symétrique de $M$ par rapport à l\'axe d\'angle $\\frac\\theta2$.', de: 3, t0: 0.55, petit: true, couleur: 'rouge', garde: true },
      { tex: '$S_\\theta=R_\\theta S_0$', de: 4, t0: 0.1, encadre: true, garde: true },
      { tex: 'Conséquences : $S_\\theta S_0=R_\\theta$ et, en transposant, $S_0R_{-\\theta}=S_\\theta$.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un point $M$ du plan.' },
      { duree: 3, pause: 2, texte: 'On commence par la réflexion par rapport à l\'axe $(Ox)$.' },
      { duree: 4, pause: 2, texte: 'Puis on tourne d\'un angle $\\theta$.' },
      { duree: 4, pause: 3, texte: 'Le produit des matrices donne exactement $S_\\theta$ : on a fait une seule réflexion.' },
      { duree: 3, texte: 'Une formule pratique pour composer rotations et réflexions.' }
    ]
  };
})();
