/* ln(1−x), ln(1+x) par intégration, puis ln((1+x)/(1−x)). */
(window.ANIMS = window.ANIMS || {})['a04-x06'] = (function () {
  function S(N) { return function (x) { var s = 0; for (var k = 1; k <= N; k++) s += (k % 2 ? 1 : -1) * Math.pow(x, k) / k; return s; }; }
  return {
    titre: 'Développements de $\\ln(1-x)$ et $\\ln(1+x)$',
    repere: { x: [-1.1, 1.45], y: [-2.3, 1.2], marge: 46, xticks: [[-1, '−1'], [0, '0'], [1, '1']], yticks: [[-2, '−2'], [-1, '−1'], [0, '0'], [1, '1']] },
    objets: [
      { type: 'segment', de_pt: [-1.1, 0], vers: [1.45, 0], couleur: 'gris', epaisseur: 1, de: 0 },
      { type: 'courbe', f: function (x) { return Math.log(1 + x); }, de_x: -0.9, a_x: 1.45, couleur: 'encre', epaisseur: 3.2, de: 2, trace: true },
      { type: 'tex', tex: '\\ln(1+x)', en: [1.1, Math.log(2.1) + 0.2], pos: 'o', couleur: 'encre', de: 2, t0: 0.7 },
      { type: 'courbe', f: S(5), de_x: -1, a_x: 1.4, couleur: 'orange', epaisseur: 2, de: 3, trace: true },
      { type: 'courbe', f: S(12), de_x: -1, a_x: 1.25, couleur: 'rouge', epaisseur: 2, de: 3, t0: 0.4, trace: true, m0: 0.4, m1: 1 },
      { type: 'bande', x0: 1, x1: 1.45, couleur: 'rouge', de: 3, t0: 0.8 }
    ],
    lignes: [
      { tex: '$\\frac1{1-x}=\\sum_{n\\geq0}x^n$ ($|x|<1$), on intègre terme à terme de $0$ à $x$ :', de: 0, t0: 0.15, petit: true },
      { tex: '$-\\ln(1-x)=\\sum_{n\\geq1}\\frac{x^n}{n}$', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: 'On remplace $x$ par $-x$ : $\\ln(1+x)=\\sum_{n\\geq1}\\frac{(-1)^{n+1}}{n}x^n$', de: 2, t0: 0.2, garde: true },
      { tex: 'Rayon $1$ : au-delà de $x=1$, les sommes partielles s\'affolent (zone rouge).', de: 3, t0: 0.85, petit: true, couleur: 'rouge', garde: true },
      { tex: 'Différence : $\\ln\\frac{1+x}{1-x}=2\\sum_{p\\geq0}\\frac{x^{2p+1}}{2p+1}$ (les termes pairs s\'annulent)', de: 4, t0: 0.2, couleur: 'vert', garde: true },
      { tex: 'Intégrer terme à terme conserve le rayon ; la constante se lit en $x=0$', de: 5, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On part de la série géométrique.' },
      { duree: 3, pause: 2.5, texte: 'Une primitive terme à terme : on obtient $-\\ln(1-x)$.' },
      { duree: 3, pause: 2, texte: 'Le changement $x\\to-x$ donne $\\ln(1+x)$.' },
      { duree: 5, pause: 3, texte: 'Les sommes partielles approchent $\\ln(1+x)$ sur $]-1,1]$, et divergent après.' },
      { duree: 3.5, pause: 3, texte: 'En combinant, seuls les termes impairs restent.' },
      { duree: 2.5, texte: 'À retenir.' }
    ]
  };
})();
