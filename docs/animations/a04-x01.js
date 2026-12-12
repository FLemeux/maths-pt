/* Lemme d'Abel et disque de convergence. */
(window.ANIMS = window.ANIMS || {})['a04-x01'] = (function () {
  var r0 = 1.5, Z = [0.75, 0.55], z0 = G.pol(r0, 0.7);
  return {
    titre: 'Lemme d\'Abel et disque de convergence',
    repere: { ortho: true, x: [-2.4, 2.4], y: [-1.85, 1.9] },
    objets: [
      { type: 'point', en: z0, couleur: 'bleu', nom: 'z_0', pos: 'ne', de: 0 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(r0, t); }, couleur: 'bleu', epaisseur: 1.8, pointille: '6 4', remplir: 0.08, de: 1, trace: true },
      { type: 'point', en: Z, couleur: 'orange', nom: 'z', pos: 'se', de: 2 },
      { type: 'segment', de_pt: [0, 0], vers: Z, couleur: 'orange', epaisseur: 1.4, de: 2, t0: 0.2 },
      { type: 'segment', de_pt: [0, 0], vers: z0, couleur: 'bleu', epaisseur: 1.4, de: 2, t0: 0.2 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return G.pol(1.75, t); }, couleur: 'rouge', epaisseur: 2.4, de: 4, trace: true },
      { type: 'tex', tex: 'R', en: G.pol(1.75, -0.6), pos: 'e', couleur: 'rouge', de: 4, t0: 0.6 },
      { type: 'tex', tex: '\\text{convergence absolue}', en: [0, -0.95], pos: 'c', couleur: 'rouge', de: 4, t0: 0.8 },
      { type: 'tex', tex: '\\text{divergence grossière}', en: [-1.75, 1.75], pos: 'c', couleur: 'gris', de: 4, t0: 0.8 }
    ],
    lignes: [
      { tex: 'Hypothèse : $(a_nz_0^n)$ est bornée, par $M$.', de: 0, t0: 0.4 },
      { tex: 'Pour $|z|<|z_0|$ : $|a_nz^n|=|a_nz_0^n|\\left|\\frac{z}{z_0}\\right|^n\\leq M\\left|\\frac{z}{z_0}\\right|^n$', de: 2, t0: 0.4, couleur: 'orange', garde: true },
      { tex: 'Série géométrique de raison $<1$ : $\\sum a_nz^n$ converge absolument.', de: 3, t0: 0.1, garde: true },
      { tex: 'Rayon : $R=\\sup\\{r\\geq0\\mid(a_nr^n)\\text{ bornée}\\}$', de: 4, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: '$|z|<R$ : convergence absolue ; $|z|>R$ : divergence grossière ; $|z|=R$ : tout peut arriver', de: 4, t0: 0.5, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un point $z_0$ où les termes $a_nz_0^n$ restent bornés.' },
      { duree: 2.5, pause: 1.5, texte: 'On regarde le disque de rayon $|z_0|$.' },
      { duree: 3.5, pause: 3, texte: 'Pour $z$ plus proche de $0$, on factorise par $z_0^n$.' },
      { duree: 2.5, pause: 2, texte: 'On domine par une série géométrique.' },
      { duree: 4, texte: 'Le plus grand disque où cela marche : le disque de convergence.' }
    ]
  };
})();
