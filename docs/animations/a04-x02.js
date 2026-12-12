/* Rayon de convergence par d'Alembert, et série lacunaire. */
(window.ANIMS = window.ANIMS || {})['a04-x02'] = {
  titre: 'Rayon de convergence par la règle de d\'Alembert',
  figure: false,
  lignes: [
    { tex: 'Exemple : $\\sum\\frac{n^2}{2^n}x^n$, avec $a_n=\\frac{n^2}{2^n}\\neq0$', de: 0, t0: 0.15, titre: true },
    { tex: '$\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac{(n+1)^2}{n^2}\\cdot\\frac{2^n}{2^{n+1}}\\to\\frac12$', de: 1, t0: 0.15 },
    { tex: 'Règle de d\'Alembert pour les séries entières : $R=\\frac1{1/2}=2$', de: 1, t0: 0.55, couleur: 'bleu', garde: true },
    { tex: 'Mieux : appliquer d\'Alembert à la série numérique $\\sum|a_nx^n|$, à $x\\neq0$ fixé :', de: 2, t0: 0.1, petit: true },
    { tex: '$\\frac{|a_{n+1}x^{n+1}|}{|a_nx^n|}\\to\\frac{|x|}2$ : convergence si $|x|<2$, divergence si $|x|>2$', de: 2, t0: 0.4, garde: true },
    { tex: 'Indispensable pour une série lacunaire : $\\sum\\frac{x^{2n}}{4^n}$ ($a_{2n+1}=0$)', de: 3, t0: 0.1, couleur: 'orange' },
    { tex: '$\\frac{|x|^{2n+2}/4^{n+1}}{|x|^{2n}/4^n}=\\frac{|x|^2}4$ : convergence $\\iff|x|<2$, $\\ R=2$', de: 3, t0: 0.5, couleur: 'orange', garde: true },
    { tex: 'Si $\\left|\\frac{a_{n+1}}{a_n}\\right|\\to\\ell$, alors $R=\\frac1\\ell$ ; sinon, d\'Alembert sur $|u_n(x)|$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 1.5, texte: 'Un terme général avec $2^n$ : d\'Alembert.' },
    { duree: 3.5, pause: 2.5, texte: 'La limite du rapport des coefficients donne directement le rayon.' },
    { duree: 3.5, pause: 3, texte: 'Version plus sûre : on fixe $x$ et on étudie la série numérique.' },
    { duree: 4, pause: 3, texte: 'Quand la moitié des coefficients sont nuls, seule cette version marche.' },
    { duree: 2.5, texte: 'À retenir.' }
  ]
};
