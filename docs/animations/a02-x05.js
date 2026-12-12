/* Fonction Γ : convergence et Γ(n+1) = n!. */
(window.ANIMS = window.ANIMS || {})['a02-x05'] = (function () {
  function f(x) { return function (t) { return Math.pow(t, x - 1) * Math.exp(-t); }; }
  return {
    titre: 'La fonction $\\Gamma(x)=\\int_0^{+\\infty}t^{x-1}e^{-t}\\,\\mathrm dt$',
    repere: { x: [0, 10.5], y: [0, 2.6], marge: 46, xticks: [[1, '1'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10']], yticks: [[1, '1'], [2, '2']] },
    objets: [
      { type: 'courbe', f: f(0.5), de_x: 0.15, a_x: 10.4, couleur: 'rouge', de: 0, trace: true },
      { type: 'tex', tex: 'x=\\frac12', en: [0.45, 2.1], pos: 'e', couleur: 'rouge', de: 0, t0: 0.6 },
      { type: 'courbe', f: f(2), de_x: 0, a_x: 10.4, couleur: 'bleu', de: 0, t0: 0.3, trace: true },
      { type: 'tex', tex: 'x=2', en: [2.3, 0.42], pos: 'e', couleur: 'bleu', de: 0, t0: 0.7 },
      { type: 'courbe', f: f(4), de_x: 0, a_x: 10.4, couleur: 'vert', de: 0, t0: 0.5, trace: true },
      { type: 'tex', tex: 'x=4', en: [3.2, 1.3], pos: 'n', couleur: 'vert', de: 0, t0: 0.8 },
      { type: 'aire', f: f(4), de_x: 0, a_x: 10.4, couleur: 'vert', opacite: 0.2, de: 3 }
    ],
    lignes: [
      { tex: 'En $0$ : $t^{x-1}e^{-t}\\sim t^{x-1}=\\frac1{t^{1-x}}$, intégrable $\\iff1-x<1\\iff x>0$', de: 1, t0: 0.1 },
      { tex: 'En $+\\infty$ : $t^{x-1}e^{-t}=o\\left(\\frac1{t^2}\\right)$ (croissances comparées)', de: 1, t0: 0.55 },
      { tex: '$\\Gamma$ est définie sur $]0,+\\infty[$', de: 1, t0: 0.85, petit: true, garde: true },
      { tex: 'IPP : $\\int_0^{X}t^xe^{-t}\\mathrm dt=\\left[-t^xe^{-t}\\right]_0^X+x\\int_0^Xt^{x-1}e^{-t}\\mathrm dt$', de: 2, t0: 0.15, garde: true },
      { tex: '$\\Gamma(x+1)=x\\,\\Gamma(x)$', de: 2, t0: 0.6, encadre: true, garde: true },
      { tex: '$\\Gamma(1)=\\int_0^{+\\infty}e^{-t}\\mathrm dt=1$, donc $\\Gamma(n+1)=n!$ (ici $\\Gamma(4)=6$, l\'aire verte)', de: 3, t0: 0.2, couleur: 'vert', garde: true }
    ],
    etapes: [
      { duree: 4, texte: 'Quelques intégrandes : en $0$ elles explosent si $x<1$, en $+\\infty$ l\'exponentielle écrase tout.' },
      { duree: 4, pause: 3, texte: 'Deux bornes à étudier séparément.' },
      { duree: 4, pause: 3, texte: 'Une intégration par parties donne la relation fondamentale.' },
      { duree: 3, texte: 'Par récurrence, $\\Gamma$ prolonge la factorielle.' }
    ]
  };
})();
