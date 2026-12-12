/* Endomorphisme nilpotent d'indice 2 : Im u ⊂ Ker u. */
(window.ANIMS = window.ANIMS || {})['a03-x09'] = (function () {
  var N = [[1, -1], [1, -1]];                 // N² = 0, Ker N = Im N = Vect(1, 1)
  var X = [1.6, 0.3];
  return {
    titre: 'Nilpotent d\'indice $2$ : $\\operatorname{Im}u\\subset\\operatorname{Ker}u$',
    repere: { ortho: true, x: [-2.2, 2.6], y: [-1.4, 2.1], grille: true },
    objets: [
      { type: 'droite', dir: [Math.SQRT1_2, Math.SQRT1_2], longueur: 4, couleur: 'rouge', epaisseur: 2.4, nom: '\\operatorname{Ker}u=\\operatorname{Im}u', posNom: [1.4, 1.75], pos: 'o', de: 1 },
      { type: 'vecteur', vers: X, couleur: 'bleu', nom: 'x', pos: 'e', de: 2 },
      { type: 'vecteur', vers: function (n, u) { return G.lin(X, G.mat(N, X), u); }, couleur: 'orange', epaisseur: 3, nom: 'u(x)', pos: 'o', de: 2, t0: 0.2, m0: 0.2, m1: 0.7 },
      { type: 'point', en: function (n, u) { return G.lin(G.mat(N, X), [0, 0], u); }, couleur: 'violet', rayon: 6, nom: 'u^2(x)=0', pos: 'so', de: 3, m0: 0.1, m1: 0.6 }
    ],
    lignes: [
      { tex: '$A=\\begin{pmatrix}1&-1\\\\1&-1\\end{pmatrix}$, $\\ A\\neq0$ et $A^2=0$', de: 0, t0: 0.3 },
      { tex: '$\\operatorname{Ker}A=\\operatorname{Im}A=\\operatorname{Vect}(1,1)$', de: 1, t0: 0.5, couleur: 'rouge' },
      { tex: 'Tout vecteur est envoyé sur la droite rouge…', de: 2, t0: 0.75, petit: true, couleur: 'orange' },
      { tex: '…qui est ensuite envoyée sur $0$ : $u^2=0\\iff\\operatorname{Im}u\\subset\\operatorname{Ker}u$', de: 3, t0: 0.6, couleur: 'violet', garde: true },
      { tex: 'Avec le théorème du rang : $\\operatorname{rg}u\\leq\\dim\\operatorname{Ker}u=n-\\operatorname{rg}u$, donc $\\operatorname{rg}u\\leq\\frac n2$', de: 4, t0: 0.15, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une matrice non nulle de carré nul.' },
      { duree: 2.5, pause: 1.5, texte: 'Son noyau et son image sont la même droite.' },
      { duree: 3.5, pause: 2, texte: 'On applique $u$ une fois.' },
      { duree: 3, pause: 2.5, texte: 'Puis une deuxième fois : on tombe sur $0$.' },
      { duree: 3, texte: 'Une conséquence classique.' }
    ]
  };
})();
