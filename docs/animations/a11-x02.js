/* Réflexion S_θ : pourquoi l'axe fait l'angle θ/2. */
(window.ANIMS = window.ANIMS || {})['a11-x02'] = (function () {
  var T = 2 * Math.PI / 3, A = T / 2;          // θ = 120°, axe à 60°
  var u2 = function (u) { return 2 * A * u; };
  return {
    titre: 'Réflexion $S_\\theta$ : pourquoi un angle $\\frac\\theta2$ ?',
    repere: { ortho: true, x: [-1.9, 1.9], y: [-1.25, 1.6] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1, t); }, couleur: 'grisclair', epaisseur: 1.4, pointille: '4 5', de: 0 },
      { type: 'vecteur', vers: [1, 0], couleur: 'bleu', nom: 'e_1', pos: 'se', de: 0, t0: 0.2, jusqua: 5, reste: 0.35 },
      { type: 'vecteur', vers: [0, 1], couleur: 'vert', nom: 'e_2', pos: 'ne', de: 0, t0: 0.35, jusqua: 5, reste: 0.35 },
      // l'axe Δ, d'angle α
      { type: 'droite', dir: G.pol(1, A), longueur: 1.6, couleur: 'violet', epaisseur: 2, pointille: '8 5', nom: '\\Delta', posNom: G.pol(1.45, A), pos: 'e', de: 1 },
      { type: 'arc', a0: 0, a1: A, r: 0.55, couleur: 'violet', nom: '\\alpha', de: 1, t0: 0.3, jusqua: 3, reste: 0 },
      // image de e1 : symétrique par rapport à Δ, angle 2α
      { type: 'vecteur', vers: function (n, u) { return G.pol(1, u2(u)); }, couleur: 'bleu', nom: 'S(e_1)', pos: 'no', de: 2, t1: 0.1, m0: 0.1, m1: 0.75, jusqua: 5, reste: 0.35 },
      { type: 'arc', a0: 0, a1: function (n, u) { return Math.min(A, u2(u)); }, r: 0.38, couleur: 'bleu', nom: '\\alpha', ecart: 0.12, de: 2, m0: 0.1, m1: 0.75, fleche: false, jusqua: 5, reste: 0.35 },
      { type: 'arc', a0: A, a1: function (n, u) { return Math.max(A, u2(u)); }, r: 0.38, couleur: 'bleu', nom: '\\alpha', ecart: 0.12, de: 2, t0: 0.4, m0: 0.1, m1: 0.75, jusqua: 5, reste: 0.35 },
      { type: 'segment', de_pt: [1, 0], vers: G.pol(1, T), couleur: 'bleu', epaisseur: 1.2, pointille: '3 4', de: 2, t0: 0.8, jusqua: 5, reste: 0.35 },
      // image de e2 : angle 2α − π/2
      { type: 'vecteur', vers: function (n, u) { return G.pol(1, Math.PI / 2 + (T - Math.PI) * u); }, couleur: 'vert', nom: 'S(e_2)', pos: 'e', de: 3, t1: 0.1, m0: 0.1, m1: 0.75, jusqua: 5, reste: 0.35 },
      { type: 'segment', de_pt: [0, 1], vers: G.pol(1, T - Math.PI / 2), couleur: 'vert', epaisseur: 1.2, pointille: '3 4', de: 3, t0: 0.8, jusqua: 5, reste: 0.35 },
      // le vecteur directeur de l'axe est invariant
      { type: 'vecteur', vers: G.pol(1, A), couleur: 'rouge', epaisseur: 3.2, nom: 'u', pos: 'no', de: 5 }
    ],
    lignes: [
      { tex: 'Réflexion d\'axe $\\Delta$ faisant l\'angle $\\alpha$ avec $(Ox)$.', de: 1, t0: 0.2, petit: true },
      { tex: '$e_1$ fait l\'angle $\\alpha$ avec $\\Delta$, son image aussi, de l\'autre côté : $S(e_1)$ fait l\'angle $2\\alpha$ avec $(Ox)$.', de: 2, t0: 0.75, petit: true, couleur: 'bleu' },
      { tex: 'On pose $\\theta=2\\alpha$ : $S(e_1)=(\\cos\\theta,\\ \\sin\\theta)$', de: 2, t0: 0.85, couleur: 'bleu' },
      { tex: '$S(e_2)=(\\sin\\theta,\\ -\\cos\\theta)$ (angle $\\theta-\\frac\\pi2$)', de: 3, t0: 0.75, couleur: 'vert' },
      { tex: '$S_\\theta=\\begin{pmatrix}\\cos\\theta&\\sin\\theta\\\\ \\sin\\theta&-\\cos\\theta\\end{pmatrix}$', de: 4, t0: 0.1, garde: true },
      { tex: 'Symétrique, orthogonale, $\\det S_\\theta=-1$, $S_\\theta^2=I_2$.', de: 4, t0: 0.5, petit: true, garde: true },
      { tex: 'Vérification : $u=(\\cos\\frac\\theta2,\\ \\sin\\frac\\theta2)$ vérifie $S_\\theta u=u$', de: 5, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: '$\\theta=(e_1,S(e_1))$, axe d\'angle $\\frac\\theta2$', de: 5, t0: 0.6, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Le cercle unité et la base canonique.' },
      { duree: 2.5, pause: 1.5, texte: 'L\'axe de la réflexion fait un angle $\\alpha$ avec $(Ox)$.' },
      { duree: 4.5, pause: 3, texte: 'L\'image de $e_1$ est de l\'autre côté de l\'axe, au même angle : elle fait $2\\alpha$ avec $(Ox)$.' },
      { duree: 4, pause: 2.5, texte: 'De même pour $e_2$ : son image fait l\'angle $2\\alpha-\\frac\\pi2$.' },
      { duree: 3, pause: 2.5, texte: 'On range les images en colonnes : la matrice s\'écrit avec $\\theta=2\\alpha$.' },
      { duree: 4, texte: 'Avec $\\cos\\theta\\cos\\frac\\theta2+\\sin\\theta\\sin\\frac\\theta2=\\cos\\frac\\theta2$, le vecteur $u$ est bien fixe : c\'est l\'axe.' }
    ]
  };
})();
