/* Interpolation de Lagrange. */
(window.ANIMS = window.ANIMS || {})['a03-x05'] = (function () {
  var A = [0, 1, 3], Yv = [1, 2.5, 0.5];
  function L(i) { return function (x) { var p = 1; for (var j = 0; j < 3; j++) if (j !== i) p *= (x - A[j]) / (A[i] - A[j]); return p; }; }
  var P = function (x) { return Yv[0] * L(0)(x) + Yv[1] * L(1)(x) + Yv[2] * L(2)(x); };
  var C = ['bleu', 'vert', 'violet'];
  var objets = [{ type: 'segment', de_pt: [-0.7, 0], vers: [3.7, 0], couleur: 'gris', epaisseur: 1, de: 0 }];
  A.forEach(function (a, i) {
    objets.push({ type: 'point', en: [a, Yv[i]], couleur: 'orange', rayon: 5, de: 0, t0: 0.2 * i });
    objets.push({ type: 'courbe', f: L(i), de_x: -0.6, a_x: 3.6, couleur: C[i], epaisseur: 2, de: 1 + i, trace: true, jusqua: 4, reste: 0.3 });
    objets.push({ type: 'point', en: [a, 1], couleur: C[i], rayon: 3.5, de: 1 + i, t0: 0.6, jusqua: 4, reste: 0 });
  });
  objets.push({ type: 'courbe', f: P, de_x: -0.6, a_x: 3.6, couleur: 'rouge', epaisseur: 3, de: 4, trace: true });
  return {
    titre: 'Interpolation de Lagrange',
    repere: { x: [-0.7, 3.7], y: [-1.3, 3.4], marge: 46, xticks: [[0, 'a₀'], [1, 'a₁'], [3, 'a₂']], yticks: [[1, '1'], [2, '2'], [3, '3']] },
    objets: objets,
    lignes: [
      { tex: 'Trouver $P\\in\\mathbb R_2[X]$ avec $P(a_i)=y_i$ pour $i=0,1,2$.', de: 0, t0: 0.5, petit: true },
      { tex: '$L_0=\\frac{(X-a_1)(X-a_2)}{(a_0-a_1)(a_0-a_2)}$ : vaut $1$ en $a_0$, $0$ en $a_1$ et $a_2$', de: 1, t0: 0.6, couleur: 'bleu' },
      { tex: '$L_1$ vaut $1$ en $a_1$ et $0$ ailleurs', de: 2, t0: 0.6, couleur: 'vert' },
      { tex: '$L_2$ vaut $1$ en $a_2$ et $0$ ailleurs', de: 3, t0: 0.6, couleur: 'violet' },
      { tex: '$P=y_0L_0+y_1L_1+y_2L_2$', de: 4, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: 'Unicité : la différence de deux solutions, de degré $\\leq2$, a $3$ racines.', de: 5, t0: 0.1, petit: true, garde: true },
      { tex: '$P\\mapsto(P(a_0),\\dots,P(a_n))$ est un isomorphisme de $\\mathbb R_n[X]$ sur $\\mathbb R^{n+1}$, de base associée $(L_i)$', de: 5, t0: 0.45, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Trois points d\'abscisses distinctes.' },
      { duree: 3, pause: 1.5, texte: 'Un polynôme qui « allume » le premier point et éteint les autres.' },
      { duree: 3, pause: 1.5, texte: 'Même chose pour le deuxième…' },
      { duree: 3, pause: 1.5, texte: '…et pour le troisième.' },
      { duree: 3.5, pause: 3, texte: 'On combine avec les valeurs voulues : la courbe passe par les trois points.' },
      { duree: 3, texte: 'Existence, unicité, et la structure derrière.' }
    ]
  };
})();
