/* Déterminant 2×2 et aire du parallélogramme ; invariance par C2 ← C2 − λC1. */
(window.ANIMS = window.ANIMS || {})['a05-x01'] = (function () {
  var U = [3, 1], V = [1, 2], L = 0.3;                   // V − 0,3 U = (0,1 ; 1,7)
  function Vu(u) { return [V[0] - L * U[0] * u, V[1] - L * U[1] * u]; }
  function para(u) { var W = Vu(u); return [[0, 0], U, [U[0] + W[0], U[1] + W[1]], W]; }
  return {
    titre: 'Déterminant $2\\times2$ et aire',
    repere: { ortho: true, x: [-0.8, 4.6], y: [-0.6, 3.4], grille: true },
    objets: [
      { type: 'polygone', sommets: function (n, u) { return para(0); }, couleur: 'bleu', remplir: 0.18, epaisseur: 1.4, de: 1, jusqua: 3 },
      { type: 'polygone', sommets: function (n, u) { return para(u); }, couleur: 'violet', remplir: 0.18, epaisseur: 1.4, de: 3, m0: 0.1, m1: 0.8 },
      { type: 'vecteur', vers: U, couleur: 'bleu', epaisseur: 3, nom: 'u=(3,1)', pos: 'se', de: 0 },
      { type: 'vecteur', vers: V, couleur: 'vert', epaisseur: 3, nom: 'v=(1,2)', pos: 'no', de: 0, t0: 0.3, jusqua: 3, reste: 0.3 },
      { type: 'vecteur', vers: function (n, u) { return Vu(u); }, couleur: 'violet', epaisseur: 3, nom: 'v-0{,}3u', pos: 'o', de: 3, m0: 0.1, m1: 0.8 }
    ],
    lignes: [
      { tex: '$\\det(u,v)=\\begin{vmatrix}3&1\\\\1&2\\end{vmatrix}=3\\times2-1\\times1=5$', de: 0, t0: 0.4 },
      { tex: '$|\\det(u,v)|$ est l\'aire du parallélogramme construit sur $u$ et $v$', de: 1, t0: 0.5, couleur: 'bleu', garde: true },
      { tex: 'Le signe dit l\'orientation : positif si on tourne de $u$ vers $v$ dans le sens direct.', de: 2, t0: 0.2, petit: true, garde: true },
      { tex: '$C_2\\leftarrow C_2-\\lambda C_1$ : on fait glisser le sommet parallèlement à $u$.', de: 3, t0: 0.1, petit: true, couleur: 'violet' },
      { tex: 'Même base, même hauteur : même aire, $\\det(u,v-\\lambda u)=\\det(u,v)$', de: 3, t0: 0.85, couleur: 'violet', garde: true },
      { tex: '$\\det$ est bilinéaire alternée : $\\det(u,u)=0$ (parallélogramme aplati)', de: 4, t0: 0.15, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Deux vecteurs du plan.' },
      { duree: 2.5, pause: 2, texte: 'Le parallélogramme qu\'ils engendrent.' },
      { duree: 2.5, pause: 2, texte: 'Le déterminant est une aire orientée.' },
      { duree: 4.5, pause: 3, texte: 'Une opération sur les colonnes ne change pas l\'aire.' },
      { duree: 2.5, texte: 'La propriété fondamentale.' }
    ]
  };
})();
