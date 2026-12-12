/* A^T A est symétrique positive ; définie positive ssi A injective. */
(window.ANIMS = window.ANIMS || {})['a11-x10'] = (function () {
  var A = [[1, 1], [0.5, -0.5]], B = [[1, 2], [0.5, 1]];          // B non inversible : Ker B dirigé par (2, -1)
  function img(M, t, u) { var X = G.pol(1, t); return G.lin(X, G.mat(M, X), u); }
  var t0 = 0.9, X0 = G.pol(1, t0), K = [2 / Math.sqrt(5), -1 / Math.sqrt(5)];
  return {
    titre: '$A^\\top A$ est symétrique positive',
    repere: { ortho: true, x: [-2.6, 2.6], y: [-1.75, 1.85] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1, t); }, couleur: 'grisclair', epaisseur: 1.4, pointille: '4 5', de: 0 },
      { type: 'vecteur', vers: X0, couleur: 'bleu', nom: 'X', pos: 'n', de: 1, jusqua: 3 },
      { type: 'vecteur', vers: function (n, u) { return G.lin(X0, G.mat(A, X0), u); }, couleur: 'orange', nom: 'AX', pos: 'e', de: 1, t0: 0.3, m0: 0.3, m1: 0.8, jusqua: 3 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t, n, u) { return img(A, t, u); }, couleur: 'orange', epaisseur: 2, de: 2, m0: 0.1, m1: 0.8, jusqua: 3 },
      // A non injective : le cercle s'écrase sur un segment
      { type: 'param', t: [0, 2 * Math.PI], f: function (t, n, u) { return img(B, t, u); }, couleur: 'rouge', epaisseur: 2.4, de: 3, m0: 0.1, m1: 0.8 },
      { type: 'vecteur', vers: K, couleur: 'violet', epaisseur: 3, nom: 'X\\in\\operatorname{Ker}A', pos: 'se', de: 3, t0: 0.8 }
    ],
    lignes: [
      { tex: '$(A^\\top A)^\\top=A^\\top(A^\\top)^\\top=A^\\top A$ : symétrique.', de: 0, t0: 0.3 },
      { tex: '$X^\\top A^\\top AX=(AX)^\\top(AX)=\\|AX\\|^2\\geq0$', de: 1, t0: 0.75, couleur: 'orange', garde: true },
      { tex: 'Donc $A^\\top A\\in\\mathcal S_n^+(\\mathbb R)$ : ses valeurs propres sont positives.', de: 2, t0: 0.6, petit: true, garde: true },
      { tex: '$X^\\top A^\\top AX=0\\iff AX=0$ : définie positive $\\iff\\operatorname{Ker}A=\\{0\\}$.', de: 3, t0: 0.75, couleur: 'rouge', garde: true },
      { tex: '$A^\\top A\\in\\mathcal S_n^{++}(\\mathbb R)\\iff A$ inversible (cas carré)', de: 4, t0: 0.15, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, pause: 1.5, texte: 'La symétrie se vérifie en transposant.' },
      { duree: 3, pause: 2.5, texte: 'La forme quadratique de $A^\\top A$ est le carré de la norme de $AX$.' },
      { duree: 3.5, pause: 2, texte: 'Quand $X$ parcourt le cercle, $\\|AX\\|$ ne s\'annule pas si $A$ est inversible.' },
      { duree: 4, pause: 3, texte: 'Si $A$ n\'est pas injective, le cercle s\'écrase : un vecteur non nul donne $\\|AX\\|=0$.' },
      { duree: 3, texte: 'À retenir.' }
    ]
  };
})();
