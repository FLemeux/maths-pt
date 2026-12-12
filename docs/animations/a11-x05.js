/* Rotation et réflexion composées : une réflexion. */
(window.ANIMS = window.ANIMS || {})['a11-x05'] = (function () {
  var F = Math.PI / 3, T = Math.PI / 2;           // S_φ (axe à 30°), puis R_θ (90°)
  var M = G.pol(1.3, -0.6), M1 = G.refl(M, F / 2), M2 = G.rot(M1, T);
  return {
    titre: 'Rotation et réflexion composées : une réflexion',
    repere: { ortho: true, x: [-1.9, 1.9], y: [-1.45, 1.6] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1.3, t); }, couleur: 'grisclair', epaisseur: 1.2, pointille: '4 5', de: 0 },
      { type: 'droite', dir: G.pol(1, F / 2), longueur: 1.8, couleur: 'bleu', epaisseur: 2, pointille: '8 5', nom: '\\Delta_{\\varphi/2}', posNom: G.pol(1.65, F / 2), pos: 'n', de: 0 },
      { type: 'point', en: M, couleur: 'orange', nom: 'M', pos: 'e', de: 0, t0: 0.4 },
      { type: 'segment', de_pt: M, vers: function (n, u) { return G.lin(M, M1, u); }, couleur: 'bleu', epaisseur: 1.4, pointille: '3 4', de: 1, m0: 0.1, m1: 0.6 },
      { type: 'point', en: function (n, u) { return G.lin(M, M1, u); }, couleur: 'bleu', nom: 'M_1', pos: 'ne', de: 1, t0: 0.1, m0: 0.1, m1: 0.6 },
      { type: 'param', t: [0, 1], f: function (t, n, u) { return G.rot(M1, T * t * u); }, couleur: 'vert', epaisseur: 1.6, pointille: '3 4', de: 2, m0: 0.1, m1: 0.75 },
      { type: 'arc', a0: G.ang(M1), a1: function (n, u) { return G.ang(M1) + T * u; }, r: 0.5, couleur: 'vert', nom: '\\theta', de: 2, m0: 0.1, m1: 0.75 },
      { type: 'point', en: function (n, u) { return G.rot(M1, T * u); }, couleur: 'vert', nom: 'M_2', pos: 'n', de: 2, t0: 0.1, m0: 0.1, m1: 0.75 },
      { type: 'droite', dir: G.pol(1, (T + F) / 2), longueur: 1.75, couleur: 'violet', epaisseur: 2.2, pointille: '8 5', nom: '\\Delta_{(\\theta+\\varphi)/2}', posNom: G.pol(1.6, (T + F) / 2), pos: 'e', de: 3 },
      { type: 'segment', de_pt: M, vers: M2, couleur: 'rouge', epaisseur: 1.8, de: 3, t0: 0.3 }
    ],
    lignes: [
      { tex: '$M_1=S_\\varphi(M)$, puis $M_2=R_\\theta(M_1)$', de: 2, t0: 0.6 },
      { tex: '$R_\\theta S_\\varphi=R_\\theta R_\\varphi S_0=R_{\\theta+\\varphi}S_0=S_{\\theta+\\varphi}$', de: 3, t0: 0.15, garde: true },
      { tex: 'Réflexion d\'axe d\'angle $\\frac{\\theta+\\varphi}2$ : $M_2$ est le symétrique de $M$.', de: 3, t0: 0.5, petit: true, couleur: 'rouge', garde: true },
      { tex: 'Dans l\'autre ordre : $S_\\varphi R_\\theta=R_\\varphi S_0R_\\theta=R_\\varphi R_{-\\theta}S_0=S_{\\varphi-\\theta}$', de: 4, t0: 0.15, garde: true },
      { tex: '$R_\\theta S_\\varphi=S_{\\theta+\\varphi}$, $\\quad S_\\varphi R_\\theta=S_{\\varphi-\\theta}$', de: 4, t0: 0.55, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Un point $M$ et l\'axe de la réflexion $S_\\varphi$.' },
      { duree: 3, pause: 1.5, texte: 'Réflexion $S_\\varphi$ d\'abord.' },
      { duree: 3.5, pause: 2, texte: 'Puis rotation $R_\\theta$.' },
      { duree: 4, pause: 3, texte: 'Le résultat est une réflexion : son axe fait l\'angle $\\frac{\\theta+\\varphi}2$.' },
      { duree: 4, texte: 'Avec $S_\\theta=R_\\theta S_0$, on compose sans dessin.' }
    ]
  };
})();
