/* Déterminant 3×3 et volume du parallélépipède (vue 3D orientable). */
(window.ANIMS = window.ANIMS || {})['a05-x02'] = (function () {
  var U = [1.6, 0, 0], V = [0.4, 1.3, 0], W = [0.3, 0.35, 1.1];
  function add() { var r = [0, 0, 0]; for (var i = 0; i < arguments.length; i++) for (var j = 0; j < 3; j++) r[j] += arguments[i][j]; return r; }
  var O = [0, 0, 0], S = [O, U, V, W, add(U, V), add(U, W), add(V, W), add(U, V, W)];
  var aretes = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]];
  var objets = [
    { type: 'polygone', sommets: [O, U, add(U, V), V], couleur: 'bleu', remplir: 0.15, epaisseur: 1, de: 1 },
    { type: 'polygone', sommets: [W, add(U, W), add(U, V, W), add(V, W)], couleur: 'orange', remplir: 0.12, epaisseur: 1, de: 2, t0: 0.4 }
  ];
  aretes.forEach(function (a, i) { if (a[0] !== 0) objets.push({ type: 'segment', de_pt: S[a[0]], vers: S[a[1]], couleur: 'gris', epaisseur: 1.3, de: 1, t0: 0.05 * i, t1: 0.05 * i + 0.2 }); });
  objets.push({ type: 'vecteur', vers: U, couleur: 'bleu', epaisseur: 3, nom: 'u', pos: 's', de: 0 });
  objets.push({ type: 'vecteur', vers: V, couleur: 'vert', epaisseur: 3, nom: 'v', pos: 'e', de: 0, t0: 0.3 });
  objets.push({ type: 'vecteur', vers: W, couleur: 'orange', epaisseur: 3, nom: 'w', pos: 'n', de: 0, t0: 0.6 });
  objets.push({ type: 'segment', de_pt: W, vers: [W[0], W[1], 0], couleur: 'rouge', epaisseur: 1.6, pointille: '4 4', de: 2 });
  return {
    titre: 'Déterminant $3\\times3$ et volume',
    repere: { ortho: true, vue: [25, 22], axes: false, x: [-1.0, 1.55], y: [-0.85, 1.35] },
    objets: objets,
    lignes: [
      { tex: '$u=(1{,}6;0;0)$, $v=(0{,}4;1{,}3;0)$, $w=(0{,}3;0{,}35;1{,}1)$', de: 0, t0: 0.5, petit: true },
      { tex: '$|\\det(u,v,w)|$ est le volume du parallélépipède', de: 1, t0: 0.6, couleur: 'bleu', garde: true },
      { tex: 'Volume $=$ aire de la base $\\times$ hauteur $=(1{,}6\\times1{,}3)\\times1{,}1$', de: 2, t0: 0.3 },
      { tex: '$\\det\\begin{pmatrix}1{,}6&0{,}4&0{,}3\\\\0&1{,}3&0{,}35\\\\0&0&1{,}1\\end{pmatrix}=1{,}6\\times1{,}3\\times1{,}1=2{,}288$ (triangulaire)', de: 3, t0: 0.15, garde: true },
      { tex: '$\\det(u,v,w)=0\\iff$ parallélépipède aplati $\\iff(u,v,w)$ liée', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Trois vecteurs de l\'espace (faites glisser pour tourner la figure).' },
      { duree: 4, pause: 2, texte: 'Le parallélépipède qu\'ils engendrent.' },
      { duree: 3, pause: 2.5, texte: 'Base dans le plan horizontal, hauteur verticale.' },
      { duree: 3, pause: 2.5, texte: 'La matrice est triangulaire : le déterminant est le produit de la diagonale.' },
      { duree: 2.5, texte: 'À retenir.' }
    ]
  };
})();
