/* Rotation de l'espace : trouver l'axe et l'angle (exemple complet). */
(window.ANIMS = window.ANIMS || {})['a11-x06'] = (function () {
  var r3 = Math.sqrt(3), k = 1;
  var U = [1 / r3, 1 / r3, 1 / r3];                                   // axe orienté
  var Xv = [k, -k, 0], W = [k / r3, k / r3, -2 * k / r3];              // x ⊥ u et u ∧ x (même norme)
  var MX = [k, 0, -k];                                                 // image de x
  function cercle(t) { return [Math.cos(t) * Xv[0] + Math.sin(t) * W[0], Math.cos(t) * Xv[1] + Math.sin(t) * W[1], Math.cos(t) * Xv[2] + Math.sin(t) * W[2]]; }
  function mul(a, v) { return v.map(function (x) { return a * x; }); }
  return {
    titre: 'Rotation de l\'espace : axe et angle',
    repere: { ortho: true, vue: [10, 20], x: [-1.7, 1.7], y: [-1.5, 1.7] },
    objets: [
      // l'axe
      { type: 'droite', dir: U, longueur: 1.9, couleur: 'violet', epaisseur: 2, pointille: '8 5', de: 1 },
      { type: 'vecteur', vers: mul(1.3, U), couleur: 'violet', epaisseur: 3, nom: 'u=(1,1,1)', pos: 'e', de: 1, t0: 0.2 },
      // le plan orthogonal (cercle) et le vecteur x
      { type: 'param', t: [0, 2 * Math.PI], f: cercle, couleur: 'violet', remplir: 0.08, epaisseur: 1, pointille: '4 5', de: 3 },
      { type: 'vecteur', vers: Xv, couleur: 'bleu', nom: 'x', pos: 's', de: 3, t0: 0.15 },
      { type: 'vecteur', vers: MX, couleur: 'rouge', nom: 'Mx', pos: 'so', de: 3, t0: 0.35 },
      { type: 'param', t: [0, Math.PI / 3], f: function (t) { return mul(0.55, cercle(t)); }, couleur: 'rouge', epaisseur: 1.8, de: 3, t0: 0.5, trace: true, m0: 0.5, m1: 0.9 },
      { type: 'tex', tex: '\\theta', en: mul(0.7, cercle(Math.PI / 6)), couleur: 'rouge', de: 3, t0: 0.8 }
    ],
    lignes: [
      { tex: '$M=\\frac13\\begin{pmatrix}2&-1&2\\\\2&2&-1\\\\-1&2&2\\end{pmatrix}$', de: 0, t0: 0.1, garde: true },
      { tex: '1. Colonnes de norme $1$, deux à deux orthogonales, et $\\det M=1$ : rotation.', de: 0, t0: 0.5, petit: true, garde: true },
      { tex: '2. Axe : $MX=X\\iff x=y=z$, dirigé par $u=(1,1,1)$.', de: 1, t0: 0.5, petit: true, garde: true, couleur: 'violet' },
      { tex: '3. Dans une base orthonormée directe $(u,v,w)$ avec $u$ unitaire sur l\'axe :', de: 2, t0: 0.05, petit: true, garde: true },
      { tex: '$\\begin{pmatrix}1&0&0\\\\0&\\cos\\theta&-\\sin\\theta\\\\0&\\sin\\theta&\\cos\\theta\\end{pmatrix}$, donc $\\operatorname{tr}M=1+2\\cos\\theta$ (la trace ne dépend pas de la base)', de: 2, t0: 0.2, garde: true },
      { tex: 'Ici $\\operatorname{tr}M=2$ : $\\cos\\theta=\\frac12$, $\\ \\theta=\\pm\\frac\\pi3$', de: 2, t0: 0.55, garde: true },
      { tex: '4. Signe : $x=(1,-1,0)\\perp u$, $Mx=(1,0,-1)$, $\\det(u,x,Mx)=3>0$ donc $\\sin\\theta>0$', de: 3, t0: 0.9, petit: true, garde: true, couleur: 'rouge' },
      { tex: 'Rotation d\'axe dirigé et orienté par $(1,1,1)$, d\'angle $\\frac\\pi3$', de: 4, t0: 0.15, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, pause: 2.5, texte: 'On vérifie d\'abord que $M$ est orthogonale, de déterminant $1$ : c\'est une rotation.' },
      { duree: 3, pause: 2, texte: 'L\'axe est l\'ensemble des vecteurs fixes : $\\operatorname{Ker}(M-I_3)$.' },
      { duree: 4.5, pause: 3.5, texte: 'Dans une base adaptée, la matrice est celle d\'une rotation du plan complétée par un $1$ : la trace donne $\\cos\\theta$, mais pas son signe.' },
      { duree: 5, pause: 3, texte: 'On prend $x$ orthogonal à l\'axe : il tourne dans le plan orthogonal, et $\\det(u,x,Mx)$ a le signe de $\\sin\\theta$.' },
      { duree: 3, texte: 'Conclusion.' }
    ]
  };
})();
