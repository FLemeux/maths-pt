/* Vecteur propre : la droite conservée ; puis la rotation, sans vecteur propre réel (deux animations). */
(function () {
  var A = [[3, 1], [0, 2]];                       // valeurs propres 3 (1,0) et 2 (1,−1)
  var R = [[0, -1], [1, 0]];
  function tour(M, coulX, coulY) {
    return [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1, t); }, couleur: 'grisclair', epaisseur: 1.2, pointille: '4 5', de: 0 },
      { type: 'vecteur', vers: function (n, u) { return G.pol(1, Math.PI * u); }, couleur: coulX, epaisseur: 2.6, nom: 'X', pos: 'ne', de: 1, m0: 0, m1: 1 },
      { type: 'vecteur', vers: function (n, u) { return G.mat(M, G.pol(1, Math.PI * u)); }, couleur: coulY, epaisseur: 2.6, nom: 'AX', pos: 'ne', de: 1, m0: 0, m1: 1 },
      { type: 'droite', dir: function (n, u) { return G.pol(1, Math.PI * u); }, longueur: 4, couleur: coulX, epaisseur: 1, pointille: '3 5', de: 1, m0: 0, m1: 1 }
    ];
  }
  (window.ANIMS = window.ANIMS || {})['a06-x01'] = {
    titre: 'Vecteur propre : une droite conservée',
    repere: { ortho: true, x: [-3.6, 3.6], y: [-2.3, 2.6] },
    objets: tour(A, 'bleu', 'orange').concat([
      { type: 'droite', dir: [1, 0], longueur: 5, couleur: 'rouge', epaisseur: 2.6, nom: 'E_3', posNom: [3.2, 0], pos: 'n', de: 2 },
      { type: 'droite', dir: [Math.SQRT1_2, -Math.SQRT1_2], longueur: 5, couleur: 'vert', epaisseur: 2.6, nom: 'E_2', posNom: [-1.9, 1.9], pos: 'e', de: 2, t0: 0.3 }
    ]),
    lignes: [
      { tex: '$A=\\begin{pmatrix}3&1\\\\0&2\\end{pmatrix}$ : on regarde $AX$ quand $X$ tourne.', de: 0, t0: 0.3 },
      { tex: 'En général, $AX$ n\'est pas sur la droite de $X$ (pointillés)…', de: 1, t0: 0.15, petit: true },
      { tex: '…sauf pour deux directions : $AX=\\lambda X$.', de: 1, t0: 0.6, petit: true, couleur: 'rouge' },
      { tex: '$A\\begin{pmatrix}1\\\\0\\end{pmatrix}=3\\begin{pmatrix}1\\\\0\\end{pmatrix}$, $\\quad A\\begin{pmatrix}1\\\\-1\\end{pmatrix}=2\\begin{pmatrix}1\\\\-1\\end{pmatrix}$', de: 2, t0: 0.5, garde: true },
      { tex: '$X\\neq0$ est vecteur propre $\\iff AX\\in\\mathbb RX$ ; les valeurs propres sont les racines de $\\chi_A$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Ici $\\chi_A=(X-3)(X-2)$ : valeurs propres sur la diagonale (matrice triangulaire).', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une matrice du plan et un vecteur $X$ qui va tourner.' },
      { duree: 9, pause: 2, texte: 'Regardez quand le vecteur orange $AX$ passe sur la droite de $X$.' },
      { duree: 3, pause: 2.5, texte: 'Ces deux directions sont les droites propres.' },
      { duree: 3, texte: 'La définition.' }
    ]
  };
  (window.ANIMS = window.ANIMS || {})['a06-x08'] = {
    titre: 'Une rotation sans vecteur propre réel',
    repere: { ortho: true, x: [-2, 2], y: [-1.4, 1.5] },
    objets: tour(R, 'bleu', 'rouge').concat([
      { type: 'arc', a0: function (n, u) { return Math.PI * u; }, a1: function (n, u) { return Math.PI * u + Math.PI / 2; }, r: 0.3, couleur: 'rouge', nom: '\\frac\\pi2', de: 1, m0: 0, m1: 1, fleche: false }
    ]),
    lignes: [
      { tex: '$A=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ : rotation d\'angle $\\frac\\pi2$', de: 0, t0: 0.3 },
      { tex: '$AX$ est toujours orthogonal à $X$ : jamais colinéaire.', de: 1, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: '$\\chi_A=X^2+1$ : pas de racine réelle, aucune valeur propre réelle', de: 2, t0: 0.1, garde: true },
      { tex: 'Sur $\\mathbb C$ : valeurs propres $\\pm i$, simples, donc $A$ est diagonalisable dans $\\mathcal M_2(\\mathbb C)$', de: 2, t0: 0.45, encadre: true, petit: true, garde: true },
      { tex: 'Vecteurs propres complexes : $(1,-i)$ pour $i$ et $(1,i)$ pour $-i$.', de: 2, t0: 0.75, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une rotation d\'un quart de tour.' },
      { duree: 8, pause: 2, texte: 'Quelle que soit la direction de $X$, l\'image fait un angle droit avec elle.' },
      { duree: 4, texte: 'Le polynôme caractéristique le confirme, et sur $\\mathbb C$ tout s\'arrange.' }
    ]
  };
})();
