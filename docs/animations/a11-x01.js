/* Rotation R_θ du plan : matrice et action. */
(window.ANIMS = window.ANIMS || {})['a11-x01'] = (function () {
  var T = Math.PI / 3, M = [1.25, 0.45];
  var cercle = { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1, t); }, couleur: 'grisclair', epaisseur: 1.4, pointille: '4 5', de: 0 };
  return {
    titre: 'Rotation $R_\\theta$ du plan',
    repere: { ortho: true, x: [-1.9, 1.9], y: [-1.25, 1.6] },
    objets: [
      cercle,
      { type: 'vecteur', vers: [1, 0], couleur: 'bleu', nom: 'e_1', pos: 'se', de: 0, t0: 0.2, jusqua: 4, reste: 0.35 },
      { type: 'vecteur', vers: [0, 1], couleur: 'vert', nom: 'e_2', pos: 'no', de: 0, t0: 0.35, jusqua: 4, reste: 0.35 },
      // image de e1
      { type: 'vecteur', vers: function (n, u) { return G.pol(1, T * u); }, couleur: 'bleu', nom: 'R_\\theta(e_1)', pos: 'ne', de: 1, t0: 0, t1: 0.15, m0: 0.1, m1: 0.8, jusqua: 4, reste: 0.35 },
      { type: 'arc', a0: 0, a1: function (n, u) { return T * u; }, r: 0.42, couleur: 'bleu', nom: '\\theta', de: 1, t0: 0.1, m0: 0.1, m1: 0.8, jusqua: 4, reste: 0.35 },
      // image de e2
      { type: 'vecteur', vers: function (n, u) { return G.pol(1, Math.PI / 2 + T * u); }, couleur: 'vert', nom: 'R_\\theta(e_2)', pos: 'no', de: 2, t0: 0, t1: 0.15, m0: 0.1, m1: 0.8, jusqua: 4, reste: 0.35 },
      { type: 'arc', a0: Math.PI / 2, a1: function (n, u) { return Math.PI / 2 + T * u; }, r: 0.3, couleur: 'vert', nom: '\\theta', de: 2, t0: 0.1, m0: 0.1, m1: 0.8, jusqua: 4, reste: 0.35 },
      // coordonnées de R_θ(e1)
      { type: 'segment', de_pt: G.pol(1, T), vers: [Math.cos(T), 0], couleur: 'gris', epaisseur: 1.2, pointille: true, de: 3, jusqua: 4 },
      { type: 'segment', de_pt: G.pol(1, T), vers: [0, Math.sin(T)], couleur: 'gris', epaisseur: 1.2, pointille: true, de: 3, jusqua: 4 },
      { type: 'tex', tex: '\\cos\\theta', en: [Math.cos(T), 0], pos: 's', couleur: 'bleu', de: 3, jusqua: 4 },
      { type: 'tex', tex: '\\sin\\theta', en: [0, Math.sin(T)], pos: 'o', couleur: 'bleu', de: 3, jusqua: 4 },
      // un point M quelconque
      { type: 'segment', de_pt: [0, 0], vers: M, couleur: 'orange', epaisseur: 1.6, de: 4 },
      { type: 'point', en: M, couleur: 'orange', nom: 'M', pos: 'e', de: 4 },
      { type: 'param', t: [0, 1], f: function (t, n, u) { return G.rot(M, T * t * u); }, couleur: 'orange', epaisseur: 1.4, pointille: '3 4', de: 4, m0: 0.2, m1: 0.8 },
      { type: 'segment', de_pt: [0, 0], vers: function (n, u) { return G.rot(M, T * u); }, couleur: 'orange', epaisseur: 1.6, de: 4, t0: 0.2, m0: 0.2, m1: 0.8 },
      { type: 'point', en: function (n, u) { return G.rot(M, T * u); }, couleur: 'rouge', nom: "M'", pos: 'no', de: 4, t0: 0.2, m0: 0.2, m1: 0.8 },
      { type: 'arc', a0: G.ang(M), a1: function (n, u) { return G.ang(M) + T * u; }, r: 0.62, couleur: 'rouge', nom: '\\theta', de: 4, t0: 0.2, m0: 0.2, m1: 0.8 }
    ],
    lignes: [
      { tex: 'Rotation d\'angle $\\theta$ : on cherche les images de $e_1$ et $e_2$.', de: 0, t0: 0.3, petit: true },
      { tex: '$R_\\theta(e_1)=(\\cos\\theta,\\ \\sin\\theta)$', de: 1, t0: 0.6, couleur: 'bleu' },
      { tex: '$R_\\theta(e_2)=(-\\sin\\theta,\\ \\cos\\theta)$', de: 2, t0: 0.6, couleur: 'vert' },
      { tex: 'Les colonnes de la matrice sont les images de $e_1$ et $e_2$ :', de: 3, t0: 0.2, petit: true, garde: true },
      { tex: '$R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{pmatrix}$', de: 3, t0: 0.4, garde: true },
      { tex: '$\\|R_\\theta X\\|=\\|X\\|$ : $OM\'=OM$, l\'angle $(\\overrightarrow{OM},\\overrightarrow{OM\'})$ vaut $\\theta$.', de: 4, t0: 0.85, petit: true, garde: true, couleur: 'rouge' },
      { tex: '$\\det R_\\theta=\\cos^2\\theta+\\sin^2\\theta=1$', de: 5, t0: 0.1, garde: true },
      { tex: '$R_\\theta R_\\varphi=R_{\\theta+\\varphi}$ (formules d\'addition)', de: 5, t0: 0.45, garde: true },
      { tex: '$R_\\theta^{-1}=R_{-\\theta}=R_\\theta^\\top$', de: 5, t0: 0.75, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Le cercle unité et la base canonique $(e_1,e_2)$.' },
      { duree: 3.5, pause: 2, texte: 'On tourne $e_1$ d\'un angle $\\theta$ : il arrive en $(\\cos\\theta,\\sin\\theta)$.' },
      { duree: 3.5, pause: 2, texte: 'On tourne $e_2$ du même angle : il arrive en $(-\\sin\\theta,\\cos\\theta)$.' },
      { duree: 3, pause: 3, texte: 'On lit les coordonnées sur les axes et on range les images en colonnes.' },
      { duree: 4, pause: 2.5, texte: 'Pour un point $M$ quelconque : même distance à $O$, angle $\\theta$.' },
      { duree: 4, texte: 'Les propriétés à retenir.' }
    ]
  };
})();
