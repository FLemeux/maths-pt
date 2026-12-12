/* Somme directe de trois sous-espaces : le piège des intersections deux à deux. */
(window.ANIMS = window.ANIMS || {})['a03-x08'] = (function () {
  var D = [[1, 0], [0.6, 0.8], [-0.6, 0.8]];
  return {
    titre: 'Somme de trois sous-espaces : le piège',
    repere: { ortho: true, x: [-2.4, 2.4], y: [-1.6, 1.8] },
    objets: [
      { type: 'droite', dir: D[0], longueur: 3, couleur: 'bleu', epaisseur: 2.4, nom: 'F_1', posNom: [2.1, 0], pos: 'n', de: 0 },
      { type: 'droite', dir: D[1], longueur: 3, couleur: 'vert', epaisseur: 2.4, nom: 'F_2', posNom: [1.05, 1.4], pos: 'e', de: 0, t0: 0.3 },
      { type: 'droite', dir: D[2], longueur: 3, couleur: 'violet', epaisseur: 2.4, nom: 'F_3', posNom: [-1.05, 1.4], pos: 'o', de: 0, t0: 0.6 },
      // 0 = u1 + u2 + u3 avec ui ∈ Fi non nuls
      { type: 'vecteur', vers: [-1.2, 0], couleur: 'bleu', epaisseur: 3, nom: 'u_1', pos: 's', de: 2 },
      { type: 'vecteur', depuis: [-1.2, 0], vers: [-0.6, 0.8], couleur: 'vert', epaisseur: 3, nom: 'u_2', pos: 'o', de: 2, t0: 0.3 },
      { type: 'vecteur', depuis: [-0.6, 0.8], vers: [0, 0], couleur: 'violet', epaisseur: 3, nom: 'u_3', pos: 'e', de: 2, t0: 0.6 }
    ],
    lignes: [
      { tex: 'Trois droites du plan, distinctes : $F_i\\cap F_j=\\{0\\}$ pour $i\\neq j$.', de: 1, t0: 0.1 },
      { tex: 'La somme $F_1+F_2+F_3$ est-elle directe ?', de: 1, t0: 0.5, petit: true },
      { tex: 'Non : $u_1+u_2+u_3=0$ avec $u_i\\in F_i$ non nuls.', de: 2, t0: 0.85, couleur: 'rouge', garde: true },
      { tex: 'Ou : $\\dim F_1+\\dim F_2+\\dim F_3=3>2=\\dim(F_1+F_2+F_3)$.', de: 3, t0: 0.15, garde: true },
      { tex: 'Somme directe $\\iff$ unicité de l\'écriture de $0$ $\\iff\\dim\\sum F_i=\\sum\\dim F_i$', de: 3, t0: 0.5, encadre: true, petit: true, garde: true },
      { tex: 'Le critère $F_i\\cap F_j=\\{0\\}$ ne marche que pour deux sous-espaces.', de: 3, t0: 0.8, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Trois droites passant par $O$.' },
      { duree: 3, pause: 2, texte: 'Deux à deux, elles ne se coupent qu\'en $0$.' },
      { duree: 4, pause: 3, texte: 'Et pourtant, on peut écrire $0$ autrement que $0+0+0$.' },
      { duree: 3, texte: 'Les bons critères.' }
    ]
  };
})();
