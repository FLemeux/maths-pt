/* DSE de cos(x²), sin(x²) par substitution, puis de leurs primitives. */
(window.ANIMS = window.ANIMS || {})['a04-x11'] = (function () {
  function S(N) { return function (x) { var s = 0, f = 1; for (var p = 0; p <= N; p++) { if (p > 0) f *= (2 * p - 1) * (2 * p); s += (p % 2 ? -1 : 1) * Math.pow(x, 4 * p) / f; } return s; }; }
  var g = function (x) { return Math.cos(x * x); };
  return {
    titre: 'DSE de $\\cos(x^2)$, $\\sin(x^2)$ et de leurs primitives',
    repere: { x: [-2.6, 2.6], y: [-1.7, 1.7], marge: 46, xticks: [[-2, '−2'], [-1, '−1'], [0, '0'], [1, '1'], [2, '2']], yticks: [[-1, '−1'], [0, '0'], [1, '1']] },
    objets: [
      { type: 'segment', de_pt: [-2.6, 0], vers: [2.6, 0], couleur: 'gris', epaisseur: 1, de: 0 },
      { type: 'courbe', f: g, de_x: -2.6, a_x: 2.6, couleur: 'encre', epaisseur: 3, points: 300, de: 0, trace: true },
      { type: 'courbe', f: S(1), de_x: -1.6, a_x: 1.6, couleur: 'orange', epaisseur: 2, de: 2, trace: true },
      { type: 'courbe', f: S(3), de_x: -2.2, a_x: 2.2, couleur: 'rouge', epaisseur: 2, points: 300, de: 2, t0: 0.4, trace: true, m0: 0.4, m1: 1 }
    ],
    lignes: [
      { tex: '$\\cos u=\\sum_{p\\geq0}\\frac{(-1)^pu^{2p}}{(2p)!}$ pour tout $u$ : on remplace $u$ par $x^2$', de: 1, t0: 0.1 },
      { tex: '$\\cos(x^2)=\\sum_{p\\geq0}\\frac{(-1)^p}{(2p)!}x^{4p}$', de: 1, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '$\\sin(x^2)=\\sum_{p\\geq0}\\frac{(-1)^p}{(2p+1)!}x^{4p+2}$', de: 1, t0: 0.65, couleur: 'bleu', garde: true },
      { tex: 'Rayon infini ; seuls les exposants multiples de $4$ (ou $\\equiv2$ modulo $4$) apparaissent.', de: 2, t0: 0.8, petit: true, garde: true },
      { tex: 'Primitive nulle en $0$, terme à terme :', de: 3, t0: 0.1, petit: true },
      { tex: '$\\int_0^x\\cos(t^2)\\,\\mathrm dt=\\sum_{p\\geq0}\\frac{(-1)^p}{(2p)!\\,(4p+1)}x^{4p+1}$', de: 3, t0: 0.3, couleur: 'vert', garde: true },
      { tex: '$\\int_0^x\\sin(t^2)\\,\\mathrm dt=\\sum_{p\\geq0}\\frac{(-1)^p}{(2p+1)!\\,(4p+3)}x^{4p+3}$', de: 3, t0: 0.6, couleur: 'vert', garde: true },
      { tex: 'Substitution $u=x^2$ (ou $-x^2$, $2x$…) puis intégration terme à terme', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La fonction $x\\mapsto\\cos(x^2)$ oscille de plus en plus vite.' },
      { duree: 3.5, pause: 3, texte: 'Pas de calcul de dérivées : on substitue dans un développement connu.' },
      { duree: 4, pause: 2.5, texte: 'Quelques sommes partielles.' },
      { duree: 4.5, pause: 3.5, texte: 'Les primitives (intégrales de Fresnel) n\'ont pas d\'expression simple, mais un DSE explicite.' },
      { duree: 2.5, texte: 'La méthode.' }
    ]
  };
})();
