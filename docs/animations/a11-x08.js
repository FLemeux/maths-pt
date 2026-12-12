/* Théorème spectral sur une matrice symétrique 2×2. */
(window.ANIMS = window.ANIMS || {})['a11-x08'] = (function () {
  var r2 = Math.SQRT2, V1 = [1 / r2, 1 / r2], V2 = [-1 / r2, 1 / r2];
  function mul(a, v) { return v.map(function (x) { return a * x; }); }
  return {
    titre: 'Théorème spectral : $S=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$',
    repere: { ortho: true, x: [-2.6, 2.8], y: [-1.5, 2.6], grille: true },
    objets: [
      { type: 'droite', dir: V1, longueur: 4, couleur: 'bleu', epaisseur: 1.4, pointille: '6 5', de: 1, t0: 0.3 },
      { type: 'droite', dir: V2, longueur: 4, couleur: 'vert', epaisseur: 1.4, pointille: '6 5', de: 1, t0: 0.5 },
      { type: 'vecteur', vers: V1, couleur: 'bleu', epaisseur: 3, nom: 'v_1', pos: 'se', de: 1, t0: 0.3 },
      { type: 'vecteur', vers: V2, couleur: 'vert', epaisseur: 3, nom: 'v_2', pos: 'so', de: 1, t0: 0.5 },
      // S v1 = 3 v1, S v2 = v2
      { type: 'vecteur', vers: function (n, u) { return mul(1 + 2 * u, V1); }, couleur: 'bleu', epaisseur: 1.8, nom: 'Sv_1=3v_1', pos: 'e', de: 2, m0: 0.1, m1: 0.6 },
      { type: 'tex', tex: 'Sv_2=v_2', en: mul(2.2, V2), pos: 'no', couleur: 'vert', de: 2, t0: 0.6 },
      // angle droit
      { type: 'polygone', sommets: [[0, 0], mul(0.22, V1), [0, 0.22 * r2], mul(0.22, V2)], couleur: 'encre', epaisseur: 1.2, de: 3 }
    ],
    lignes: [
      { tex: '$\\chi_S=(X-2)^2-1=(X-1)(X-3)$', de: 0, t0: 0.2 },
      { tex: '$E_3=\\operatorname{Vect}(1,1)$, $\\quad E_1=\\operatorname{Vect}(-1,1)$', de: 1, t0: 0.6 },
      { tex: 'Les sous-espaces propres sont orthogonaux (toujours vrai pour $S$ symétrique réelle).', de: 3, t0: 0.2, petit: true, garde: true },
      { tex: 'On norme : $P=\\frac1{\\sqrt2}\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}\\in O_2(\\mathbb R)$ (c\'est $R_{\\pi/4}$)', de: 4, t0: 0.1, garde: true },
      { tex: '$D=\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}$, $\\ P^{-1}=P^\\top$', de: 4, t0: 0.35, garde: true },
      { tex: '$S=PDP^\\top$', de: 4, t0: 0.6, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2, pause: 1.5, texte: 'Les valeurs propres sont réelles : $1$ et $3$.' },
      { duree: 3, pause: 2, texte: 'Les vecteurs propres, unitaires.' },
      { duree: 3, pause: 2, texte: '$S$ étire la direction $v_1$ d\'un facteur $3$ et laisse $v_2$ fixe.' },
      { duree: 2.5, pause: 2, texte: 'Les deux directions propres sont orthogonales.' },
      { duree: 3.5, texte: 'Une base orthonormée de vecteurs propres : la matrice de passage est orthogonale.' }
    ]
  };
})();
