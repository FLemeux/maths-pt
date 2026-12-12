/* Composée de deux réflexions : une rotation d'angle double de l'angle entre les axes. */
(window.ANIMS = window.ANIMS || {})['a11-x04'] = (function () {
  var F = Math.PI / 6, T = 5 * Math.PI / 6;       // axes d'angles φ/2 = 15° et θ/2 = 75°
  var M = G.pol(1.3, -0.35), M1 = G.refl(M, F / 2), M2 = G.refl(M1, T / 2);
  return {
    titre: 'Deux réflexions donnent une rotation',
    repere: { ortho: true, x: [-1.9, 1.9], y: [-1.45, 1.6] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1.3, t); }, couleur: 'grisclair', epaisseur: 1.2, pointille: '4 5', de: 0 },
      { type: 'droite', dir: G.pol(1, F / 2), longueur: 1.8, couleur: 'bleu', epaisseur: 2, pointille: '8 5', nom: 'D_1', posNom: G.pol(1.7, F / 2), pos: 'n', de: 0 },
      { type: 'droite', dir: G.pol(1, T / 2), longueur: 1.75, couleur: 'vert', epaisseur: 2, pointille: '8 5', nom: 'D_2', posNom: G.pol(1.62, T / 2), pos: 'e', de: 0, t0: 0.3 },
      { type: 'arc', a0: F / 2, a1: T / 2, r: 0.38, couleur: 'violet', nom: '\\beta', de: 0, t0: 0.6, fleche: false },
      { type: 'point', en: M, couleur: 'orange', nom: 'M', pos: 'e', de: 1 },
      // M -> M1 = S_φ(M)
      { type: 'segment', de_pt: M, vers: function (n, u) { return G.lin(M, M1, u); }, couleur: 'bleu', epaisseur: 1.4, pointille: '3 4', de: 2, m0: 0.1, m1: 0.6 },
      { type: 'point', en: function (n, u) { return G.lin(M, M1, u); }, couleur: 'bleu', nom: 'M_1', pos: 'ne', de: 2, t0: 0.1, m0: 0.1, m1: 0.6 },
      // M1 -> M2 = S_θ(M1)
      { type: 'segment', de_pt: M1, vers: function (n, u) { return G.lin(M1, M2, u); }, couleur: 'vert', epaisseur: 1.4, pointille: '3 4', de: 3, m0: 0.1, m1: 0.6 },
      { type: 'point', en: function (n, u) { return G.lin(M1, M2, u); }, couleur: 'vert', nom: 'M_2', pos: 'o', de: 3, t0: 0.1, m0: 0.1, m1: 0.6 },
      // l'angle (OM, OM2) = 2β
      { type: 'segment', de_pt: [0, 0], vers: M, couleur: 'rouge', epaisseur: 1.6, de: 4 },
      { type: 'segment', de_pt: [0, 0], vers: M2, couleur: 'rouge', epaisseur: 1.6, de: 4 },
      { type: 'arc', a0: G.ang(M), a1: function (n, u) { return G.ang(M) + (T - F) * u; }, r: 0.75, couleur: 'rouge', nom: '2\\beta', de: 4, m0: 0.1, m1: 0.7 }
    ],
    lignes: [
      { tex: 'Axes $D_1$ d\'angle $\\frac\\varphi2$ et $D_2$ d\'angle $\\frac\\theta2$ : ils font l\'angle $\\beta=\\frac{\\theta-\\varphi}2$.', de: 0, t0: 0.6, petit: true },
      { tex: '$M_1=S_\\varphi(M)$', de: 2, t0: 0.6, couleur: 'bleu' },
      { tex: '$M_2=S_\\theta(M_1)=S_\\theta S_\\varphi(M)$', de: 3, t0: 0.6, couleur: 'vert' },
      { tex: '$S_\\theta S_\\varphi=R_\\theta S_0\\,R_\\varphi S_0=R_\\theta R_{-\\varphi}S_0S_0=R_{\\theta-\\varphi}$', de: 4, t0: 0.3, garde: true },
      { tex: 'car $S_0R_\\varphi=R_{-\\varphi}S_0$ et $S_0^2=I_2$.', de: 4, t0: 0.45, petit: true, garde: true },
      { tex: '$S_\\theta S_\\varphi=R_{\\theta-\\varphi}$ : rotation d\'angle $2\\beta$', de: 5, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'L\'ordre compte : $S_\\varphi S_\\theta=R_{\\varphi-\\theta}$, rotation en sens inverse.', de: 5, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, pause: 2, texte: 'Deux droites $D_1$ et $D_2$ passant par $O$, qui font entre elles un angle $\\beta$.' },
      { duree: 1.5, texte: 'Un point $M$.' },
      { duree: 3, pause: 1.5, texte: 'On applique la réflexion d\'axe $D_1$.' },
      { duree: 3, pause: 1.5, texte: 'Puis la réflexion d\'axe $D_2$.' },
      { duree: 4, pause: 3, texte: 'Le point a tourné autour de $O$ d\'un angle double de l\'angle entre les axes.' },
      { duree: 3, texte: 'À retenir, avec l\'ordre des réflexions.' }
    ]
  };
})();
