/* Théorème du rang : un supplémentaire du noyau est envoyé bijectivement sur l'image. */
(window.ANIMS = window.ANIMS || {})['a03-x01'] = (function () {
  // u(x, y) = (x + y)·(1, 1/2) : noyau = Vect(1, −1), image = Vect(2, 1)
  function u(P) { var s = P[0] + P[1]; return [s, s / 2]; }
  var K = [1, -1], S = [1, 0], M = [1.3, 0.9];
  var Mk = [-0.9, 0.9], Ms = [2.2, 0];          // M = Mk + Ms avec Mk ∈ Ker u, Ms ∈ S
  return {
    titre: 'Théorème du rang',
    repere: { ortho: true, x: [-2.3, 3], y: [-1.6, 2.2], grille: true },
    objets: [
      { type: 'droite', dir: [K[0] / Math.SQRT2, K[1] / Math.SQRT2], longueur: 4, couleur: 'rouge', epaisseur: 2.2, nom: '\\operatorname{Ker}u', posNom: [-1.6, 1.6], pos: 'e', de: 1 },
      { type: 'droite', dir: [2 / Math.sqrt(5), 1 / Math.sqrt(5)], longueur: 4, couleur: 'vert', epaisseur: 2.2, nom: '\\operatorname{Im}u', posNom: [-1.7, -0.85], pos: 'se', de: 2 },
      { type: 'droite', dir: S, longueur: 4, couleur: 'bleu', epaisseur: 1.6, pointille: '7 5', nom: 'S', posNom: [2.8, 0], pos: 's', de: 3 },
      { type: 'point', en: M, couleur: 'orange', nom: 'x', pos: 'ne', de: 4 },
      { type: 'segment', de_pt: M, vers: function (n, v) { return G.lin(M, Ms, v); }, couleur: 'rouge', epaisseur: 1.4, pointille: '3 4', de: 4, t0: 0.2, m0: 0.2, m1: 0.6 },
      { type: 'point', en: function (n, v) { return G.lin(M, Ms, v); }, couleur: 'bleu', nom: 's', pos: 's', de: 4, t0: 0.2, m0: 0.2, m1: 0.6 },
      { type: 'point', en: function (n, v) { return G.lin(M, u(M), v); }, couleur: 'vert', nom: 'u(x)=u(s)', pos: 'e', de: 5, m0: 0.1, m1: 0.6 }
    ],
    lignes: [
      { tex: '$u:\\mathbb R^2\\to\\mathbb R^2$, $\\ u(x,y)=(x+y)\\left(1,\\frac12\\right)$', de: 0, t0: 0.2 },
      { tex: '$\\operatorname{Ker}u=\\operatorname{Vect}(1,-1)$', de: 1, t0: 0.5, couleur: 'rouge' },
      { tex: '$\\operatorname{Im}u=\\operatorname{Vect}(2,1)$', de: 2, t0: 0.5, couleur: 'vert' },
      { tex: 'On choisit un supplémentaire $S$ du noyau : $E=\\operatorname{Ker}u\\oplus S$.', de: 3, t0: 0.4, petit: true, garde: true },
      { tex: '$x=k+s$, $\\ k\\in\\operatorname{Ker}u$ : $\\ u(x)=u(s)$', de: 4, t0: 0.7, garde: true },
      { tex: '$u_{|S}:S\\to\\operatorname{Im}u$ est un isomorphisme (injectif car $S\\cap\\operatorname{Ker}u=\\{0\\}$, surjectif par ce qui précède).', de: 5, t0: 0.65, petit: true, garde: true },
      { tex: '$\\dim E=\\dim\\operatorname{Ker}u+\\operatorname{rg}u$', de: 6, t0: 0.15, encadre: true, garde: true },
      { tex: 'Attention : $\\operatorname{Ker}u$ et $\\operatorname{Im}u$ ne sont pas forcément supplémentaires.', de: 6, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une application linéaire de rang $1$ du plan.' },
      { duree: 2.5, pause: 1.5, texte: 'Les vecteurs envoyés sur $0$ forment le noyau.' },
      { duree: 2.5, pause: 1.5, texte: 'Les images forment une droite.' },
      { duree: 2.5, pause: 2, texte: 'On prend un supplémentaire $S$ du noyau (ici l\'axe des abscisses).' },
      { duree: 4, pause: 2.5, texte: 'On décompose $x$ en une partie dans le noyau et une partie dans $S$.' },
      { duree: 4, pause: 3, texte: 'La partie dans le noyau ne compte pas : $u(x)$ ne dépend que de $s$.' },
      { duree: 3, texte: 'Le théorème.' }
    ]
  };
})();
