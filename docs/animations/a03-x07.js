/* Changement de base : P^{-1}AP. */
(window.ANIMS = window.ANIMS || {})['a03-x07'] = (function () {
  var A = [[1, 2], [2, 1]];                   // u(e'1) = 3e'1, u(e'2) = −e'2 avec e'1 = (1,1), e'2 = (1,−1)
  var E1 = [1, 1], E2 = [1, -1];
  return {
    titre: 'Changement de base : $A\'=P^{-1}AP$',
    repere: { ortho: true, x: [-3.4, 3.6], y: [-2.1, 3.3], grille: true },
    objets: [
      { type: 'vecteur', vers: [1, 0], couleur: 'gris', nom: 'e_1', pos: 's', de: 0 },
      { type: 'vecteur', vers: [0, 1], couleur: 'gris', nom: 'e_2', pos: 'o', de: 0 },
      { type: 'vecteur', vers: E1, couleur: 'bleu', epaisseur: 3, nom: "e'_1", pos: 'se', de: 1 },
      { type: 'vecteur', vers: E2, couleur: 'vert', epaisseur: 3, nom: "e'_2", pos: 'se', de: 1, t0: 0.3 },
      { type: 'vecteur', vers: function (n, u) { return G.lin(E1, G.mat(A, E1), u); }, couleur: 'bleu', epaisseur: 1.8, nom: "u(e'_1)=3e'_1", pos: 'o', de: 2, m0: 0.1, m1: 0.7 },
      { type: 'vecteur', vers: function (n, u) { return G.lin(E2, G.mat(A, E2), u); }, couleur: 'vert', epaisseur: 1.8, nom: "u(e'_2)=-e'_2", pos: 'o', de: 3, m0: 0.1, m1: 0.7 }
    ],
    lignes: [
      { tex: '$A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ dans la base canonique.', de: 0, t0: 0.3 },
      { tex: 'Nouvelle base : $e\'_1=(1,1)$, $e\'_2=(1,-1)$, $\\ P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ (colonnes = nouveaux vecteurs)', de: 1, t0: 0.5, petit: true },
      { tex: '$u(e\'_1)=A\\begin{pmatrix}1\\\\1\\end{pmatrix}=\\begin{pmatrix}3\\\\3\\end{pmatrix}=3e\'_1$', de: 2, t0: 0.75, couleur: 'bleu' },
      { tex: '$u(e\'_2)=A\\begin{pmatrix}1\\\\-1\\end{pmatrix}=\\begin{pmatrix}-1\\\\1\\end{pmatrix}=-e\'_2$', de: 3, t0: 0.75, couleur: 'vert' },
      { tex: 'Dans la base $(e\'_1,e\'_2)$ : $A\'=\\begin{pmatrix}3&0\\\\0&-1\\end{pmatrix}=P^{-1}AP$', de: 4, t0: 0.15, garde: true },
      { tex: '$X=PX\'$ (anciennes coordonnées en fonction des nouvelles) et $A\'=P^{-1}AP$', de: 4, t0: 0.55, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un endomorphisme du plan, donné par sa matrice dans la base canonique.' },
      { duree: 3, pause: 2, texte: 'Une autre base, mieux adaptée.' },
      { duree: 3.5, pause: 2, texte: '$u$ étire $e\'_1$ d\'un facteur $3$…' },
      { duree: 3.5, pause: 2, texte: '…et retourne $e\'_2$.' },
      { duree: 3, texte: 'Dans la nouvelle base, la matrice est diagonale.' }
    ]
  };
})();
