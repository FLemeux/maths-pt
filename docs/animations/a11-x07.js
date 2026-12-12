/* Pourquoi det(u, x, r(x)) a le signe de sin θ. */
(window.ANIMS = window.ANIMS || {})['a11-x07'] = (function () {
  var r3 = Math.sqrt(3), k = 1.25, T = Math.PI / 3;
  var U = [1 / r3, 1 / r3, 1 / r3], Xv = [k / Math.SQRT2, -k / Math.SQRT2, 0];
  var W = [k / Math.sqrt(6), k / Math.sqrt(6), -2 * k / Math.sqrt(6)];          // u ∧ x
  function add(a, b) { return a.map(function (x, i) { return x + b[i]; }); }
  function mul(a, v) { return v.map(function (x) { return a * x; }); }
  function cercle(t) { return add(mul(Math.cos(t), Xv), mul(Math.sin(t), W)); }
  var CX = mul(Math.cos(T), Xv), SW = mul(Math.sin(T), W), RX = add(CX, SW);
  return {
    titre: 'Le signe de $\\sin\\theta$ par $\\det(u,x,r(x))$',
    repere: { ortho: true, vue: [10, 20], x: [-1.7, 1.7], y: [-1.5, 1.7] },
    objets: [
      { type: 'droite', dir: U, longueur: 1.9, couleur: 'violet', epaisseur: 2, pointille: '8 5', de: 0 },
      { type: 'vecteur', vers: mul(1.2, U), couleur: 'violet', epaisseur: 3, nom: 'u', pos: 'e', de: 0, t0: 0.2 },
      { type: 'param', t: [0, 2 * Math.PI], f: cercle, couleur: 'violet', remplir: 0.08, epaisseur: 1, pointille: '4 5', de: 0, t0: 0.4 },
      { type: 'vecteur', vers: Xv, couleur: 'bleu', nom: 'x', pos: 's', de: 1 },
      { type: 'vecteur', vers: W, couleur: 'vert', nom: 'u\\wedge x', pos: 'so', de: 1, t0: 0.4 },
      // r(x) = cos θ x + sin θ (u ∧ x)
      { type: 'vecteur', vers: function (n, u) { return mul(u, CX); }, couleur: 'bleu', epaisseur: 1.6, pointille: '5 4', de: 2, m0: 0.05, m1: 0.35 },
      { type: 'segment', de_pt: CX, vers: function (n, u) { return add(CX, mul(u, SW)); }, couleur: 'vert', epaisseur: 1.6, pointille: '5 4', de: 2, t0: 0.35, m0: 0.35, m1: 0.65 },
      { type: 'vecteur', vers: RX, couleur: 'rouge', epaisseur: 3, nom: 'r(x)', pos: 'so', de: 2, t0: 0.7 },
      { type: 'param', t: [0, T], f: function (t) { return mul(0.5, cercle(t)); }, couleur: 'rouge', epaisseur: 1.8, de: 2, t0: 0.75, trace: true, m0: 0.75, m1: 1 },
      { type: 'tex', tex: '\\theta', en: mul(0.65, cercle(T / 2)), couleur: 'rouge', de: 2, t0: 0.9 }
    ],
    lignes: [
      { tex: '$u$ unitaire dirige et oriente l\'axe ; $x\\perp u$.', de: 0, t0: 0.5, petit: true },
      { tex: '$(u,\\ \\frac{x}{\\|x\\|},\\ \\frac{u\\wedge x}{\\|x\\|})$ est une base orthonormée directe, où $r$ a pour matrice', de: 1, t0: 0.6, petit: true },
      { tex: '$\\begin{pmatrix}1&0&0\\\\0&\\cos\\theta&-\\sin\\theta\\\\0&\\sin\\theta&\\cos\\theta\\end{pmatrix}$', de: 1, t0: 0.75 },
      { tex: '$r(x)=\\cos\\theta\\,x+\\sin\\theta\\,(u\\wedge x)$', de: 2, t0: 0.75, couleur: 'rouge', garde: true },
      { tex: '$\\det(u,x,r(x))=\\sin\\theta\\,\\det(u,x,u\\wedge x)=\\sin\\theta\\,\\|x\\|^2$', de: 3, t0: 0.15, garde: true },
      { tex: 'Si $x$ n\'est pas orthogonal à $u$ : $x=\\lambda u+x\'$ avec $x\'\\perp u$, et le déterminant ne change pas (multilinéarité, $u$ répété).', de: 3, t0: 0.55, petit: true, garde: true },
      { tex: '$\\det(u,x,r(x))$ a le signe de $\\sin\\theta$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, pause: 1.5, texte: 'L\'axe orienté par $u$, et le plan orthogonal à l\'axe.' },
      { duree: 3, pause: 2, texte: 'Dans ce plan, $x$ et $u\\wedge x$ sont orthogonaux et de même norme.' },
      { duree: 5, pause: 3, texte: '$r(x)$ s\'obtient comme pour une rotation du plan, dans la base $(x,u\\wedge x)$.' },
      { duree: 4, pause: 3, texte: 'Le déterminant tue la composante sur $x$ : il reste $\\sin\\theta$ fois un nombre positif.' },
      { duree: 3, texte: 'À retenir.' }
    ]
  };
})();
