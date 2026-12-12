/* Projecteur sur F parallèlement à G, puis symétrie s = 2p − id (deux animations). */
(function () {
  var F = [2 / Math.sqrt(5), 1 / Math.sqrt(5)], Gd = [-0.6, 1];          // F = Vect(2,1), G = Vect(−0.6, 1)
  var X = [0.4, 1.9];
  // décomposition X = a F + b G
  var det = F[0] * Gd[1] - F[1] * Gd[0];
  var a = (X[0] * Gd[1] - X[1] * Gd[0]) / det, b = (F[0] * X[1] - F[1] * X[0]) / det;
  var PX = [a * F[0], a * F[1]], GX = [b * Gd[0], b * Gd[1]], SX = [PX[0] - GX[0], PX[1] - GX[1]];
  var base = [
    { type: 'droite', dir: F, longueur: 4, couleur: 'bleu', epaisseur: 2.2, nom: 'F', posNom: [2.5, 1.25], pos: 'n', de: 0 },
    { type: 'droite', dir: [Gd[0] / G.norme(Gd), Gd[1] / G.norme(Gd)], longueur: 4, couleur: 'vert', epaisseur: 2.2, nom: 'G', posNom: [-1.1, 1.85], pos: 'o', de: 0, t0: 0.3 },
    { type: 'vecteur', vers: X, couleur: 'orange', nom: 'x', pos: 'ne', de: 1 }
  ];
  var rep = { ortho: true, x: [-2.4, 2.9], y: [-1.9, 2.3] };
  (window.ANIMS = window.ANIMS || {})['a03-x02'] = {
    titre: 'Projecteur sur $F$ parallèlement à $G$',
    repere: rep,
    objets: base.concat([
      { type: 'segment', de_pt: X, vers: function (n, u) { return G.lin(X, PX, u); }, couleur: 'vert', epaisseur: 1.4, pointille: '4 4', de: 2, m0: 0.1, m1: 0.7 },
      { type: 'vecteur', vers: PX, couleur: 'bleu', epaisseur: 3, nom: 'p(x)', pos: 'se', de: 2, t0: 0.6 },
      { type: 'vecteur', vers: GX, couleur: 'vert', epaisseur: 3, nom: 'x-p(x)', pos: 'o', de: 3 }
    ]),
    lignes: [
      { tex: '$E=F\\oplus G$ : tout $x$ s\'écrit de façon unique $x=x_F+x_G$.', de: 0, t0: 0.5, petit: true },
      { tex: 'On glisse parallèlement à $G$ jusqu\'à $F$ : $p(x)=x_F$', de: 2, t0: 0.7, couleur: 'bleu', garde: true },
      { tex: '$x-p(x)=x_G\\in G$', de: 3, t0: 0.4, couleur: 'vert', garde: true },
      { tex: '$\\operatorname{Im}p=F=\\operatorname{Ker}(p-\\mathrm{id})$, $\\quad\\operatorname{Ker}p=G$', de: 4, t0: 0.1, garde: true },
      { tex: '$p\\circ p=p$ ; réciproquement, si $p^2=p$, $p$ est le projecteur sur $\\operatorname{Im}p$ parallèlement à $\\operatorname{Ker}p$', de: 4, t0: 0.45, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Deux droites supplémentaires du plan.' },
      { duree: 1.5, texte: 'Un vecteur $x$.' },
      { duree: 4, pause: 2.5, texte: 'On le projette sur $F$ en suivant la direction de $G$.' },
      { duree: 2.5, pause: 2.5, texte: 'Ce qu\'on a enlevé est dans $G$.' },
      { duree: 3, texte: 'Les propriétés à retenir.' }
    ]
  };
  (window.ANIMS = window.ANIMS || {})['a03-x03'] = {
    titre: 'Symétrie : $s=2p-\\mathrm{id}$',
    repere: rep,
    objets: base.concat([
      { type: 'vecteur', vers: PX, couleur: 'bleu', epaisseur: 1.6, pointille: '5 4', nom: 'p(x)', pos: 'se', de: 2 },
      { type: 'vecteur', depuis: PX, vers: X, couleur: 'vert', epaisseur: 1.6, pointille: '5 4', de: 2, t0: 0.3 },
      { type: 'vecteur', depuis: PX, vers: function (n, u) { return G.lin(X, SX, u); }, couleur: 'vert', epaisseur: 2.4, de: 3, m0: 0.1, m1: 0.7 },
      { type: 'vecteur', vers: function (n, u) { return G.lin(X, SX, u); }, couleur: 'rouge', epaisseur: 3, nom: 's(x)', pos: 'se', de: 3, t0: 0.1, m0: 0.1, m1: 0.7 }
    ]),
    lignes: [
      { tex: '$x=x_F+x_G$ ; la symétrie par rapport à $F$ parallèlement à $G$ :', de: 1, t0: 0.4, petit: true },
      { tex: '$s(x)=x_F-x_G$', de: 3, t0: 0.75, couleur: 'rouge', garde: true },
      { tex: '$s(x)=p(x)-(x-p(x))=2p(x)-x$', de: 4, t0: 0.1, garde: true },
      { tex: '$s=2p-\\mathrm{id}$, $\\quad s^2=\\mathrm{id}$', de: 4, t0: 0.45, encadre: true, garde: true },
      { tex: '$F=\\operatorname{Ker}(s-\\mathrm{id})$, $\\ G=\\operatorname{Ker}(s+\\mathrm{id})$', de: 4, t0: 0.7, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Les mêmes droites $F$ et $G$.' },
      { duree: 1.5, texte: 'Un vecteur $x$.' },
      { duree: 2.5, pause: 1.5, texte: 'On le décompose : $p(x)$ dans $F$, et le reste dans $G$.' },
      { duree: 4, pause: 2.5, texte: 'On garde $x_F$ et on retourne $x_G$.' },
      { duree: 3, texte: 'Le lien avec le projecteur.' }
    ]
  };
})();
