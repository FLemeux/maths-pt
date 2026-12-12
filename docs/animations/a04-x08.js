/* Produit de Cauchy : sommer sur les anti-diagonales. */
(window.ANIMS = window.ANIMS || {})['a04-x08'] = (function () {
  var N = 5, objets = [];
  for (var p = 0; p <= N; p++) for (var q = 0; q <= N; q++) {
    var d = p + q;
    objets.push({ type: 'point', en: [p, q], couleur: 'grisclair', rayon: 5, de: 0 });
    if (d <= N) objets.push({ type: 'point', en: [p, q], couleur: ['bleu', 'vert', 'orange', 'rouge', 'violet', 'bleu'][d], rayon: 6.5, de: 1, t0: 0.12 * d, t1: 0.12 * d + 0.12 });
  }
  for (var n = 0; n <= N; n++)
    objets.push({ type: 'segment', de_pt: [n + 0.25, -0.25], vers: [-0.25, n + 0.25], couleur: ['bleu', 'vert', 'orange', 'rouge', 'violet', 'bleu'][n], epaisseur: 1.4, pointille: '4 4', de: 1, t0: 0.12 * n, t1: 0.12 * n + 0.12 });
  return {
    titre: 'Produit de Cauchy de deux séries entières',
    repere: { x: [-0.6, N + 0.6], y: [-0.6, N + 0.6], ortho: true, axes: false },
    objets: objets.concat([
      { type: 'tex', tex: 'p\\ (a_px^p)', en: [N / 2, -0.55], pos: 's', couleur: 'encre', de: 0 },
      { type: 'tex', tex: 'q\\ (b_qx^q)', en: [-0.5, N / 2], pos: 'o', couleur: 'encre', de: 0 }
    ]),
    lignes: [
      { tex: '$\\left(\\sum a_px^p\\right)\\left(\\sum b_qx^q\\right)=\\sum_{p,q}a_pb_q\\,x^{p+q}$', de: 0, t0: 0.3 },
      { tex: 'On regroupe les termes de même degré $n=p+q$ : une anti-diagonale.', de: 1, t0: 0.4, petit: true },
      { tex: '$c_n=\\sum_{k=0}^{n}a_kb_{n-k}$, rayon au moins $\\min(R_a,R_b)$', de: 1, t0: 0.85, garde: true },
      { tex: '$\\frac1{(1-x)^2}=\\left(\\sum x^n\\right)^2$ : $c_n=\\sum_{k=0}^{n}1\\cdot1=n+1$', de: 2, t0: 0.2, couleur: 'bleu', garde: true },
      { tex: '$-\\frac{\\ln(1-x)}{1-x}=\\left(\\sum_{k\\geq1}\\frac{x^k}k\\right)\\left(\\sum x^j\\right)$ : $c_n=\\sum_{k=1}^{n}\\frac1k=H_n$', de: 3, t0: 0.2, couleur: 'orange', garde: true },
      { tex: '$-\\frac{\\ln(1-x)}{1-x}=\\sum_{n\\geq1}H_nx^n$ pour $|x|<1$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Tous les produits $a_px^p\\cdot b_qx^q$, rangés dans un tableau.' },
      { duree: 5, pause: 3, texte: 'Les termes de même degré sont sur une même anti-diagonale.' },
      { duree: 3, pause: 2.5, texte: 'Premier exemple : le carré de la série géométrique.' },
      { duree: 3.5, pause: 3, texte: 'Deuxième exemple : on voit apparaître les sommes harmoniques.' },
      { duree: 2.5, texte: 'Le résultat.' }
    ]
  };
})();
