/* DSE par une équation différentielle : y'' + x y' + y = 0, cas n = 2p et n = 2p + 1. */
(window.ANIMS = window.ANIMS || {})['a04-x10'] = {
  titre: 'DSE par une équation différentielle : $y\'\'+xy\'+y=0$',
  figure: false,
  lignes: [
    { tex: 'On cherche $y=\\sum a_nx^n$ (rayon $R>0$ supposé).', de: 0, t0: 0.15, petit: true },
    { tex: '$y\'\'=\\sum_{n\\geq0}(n+2)(n+1)a_{n+2}x^n$, $\\ xy\'=\\sum_{n\\geq0}na_nx^n$', de: 1, t0: 0.1 },
    { tex: 'Unicité du DSE : $(n+2)(n+1)a_{n+2}+(n+1)a_n=0$, soit $a_{n+2}=-\\frac{a_n}{n+2}$', de: 1, t0: 0.5, couleur: 'bleu', garde: true },
    { tex: 'La récurrence saute de $2$ en $2$ : on sépare $n=2p$ et $n=2p+1$.', de: 2, t0: 0.1, petit: true, garde: true },
    { tex: 'Pairs : $a_{2p}=\\frac{(-1)^pa_0}{2\\times4\\times\\cdots\\times2p}=\\frac{(-1)^pa_0}{2^p\\,p!}$', de: 2, t0: 0.35, couleur: 'vert', garde: true },
    { tex: 'Impairs : $a_{2p+1}=\\frac{(-1)^pa_1}{3\\times5\\times\\cdots\\times(2p+1)}=\\frac{(-1)^p\\,2^p\\,p!}{(2p+1)!}a_1$', de: 3, t0: 0.15, couleur: 'orange', garde: true },
    { tex: 'On a bouché les trous du produit des impairs avec les pairs : $1\\times3\\times\\cdots\\times(2p+1)=\\frac{(2p+1)!}{2^p\\,p!}$.', de: 3, t0: 0.5, petit: true, garde: true },
    { tex: 'D\'Alembert : rayon infini. Et la partie paire se reconnaît : $\\sum\\frac{(-1)^p}{2^pp!}x^{2p}=e^{-x^2/2}$.', de: 4, t0: 0.15, garde: true },
    { tex: '$y=a_0e^{-x^2/2}+a_1\\sum_{p\\geq0}\\frac{(-1)^p2^pp!}{(2p+1)!}x^{2p+1}$', de: 4, t0: 0.55, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 1.5, texte: 'On injecte une série entière dans l\'équation.' },
    { duree: 4, pause: 3, texte: 'On réindexe pour avoir $x^n$ partout, puis on identifie les coefficients.' },
    { duree: 3.5, pause: 3, texte: 'Les coefficients pairs ne dépendent que de $a_0$.' },
    { duree: 4, pause: 3.5, texte: 'Les impairs ne dépendent que de $a_1$ : on complète le produit des impairs par les pairs.' },
    { duree: 4, texte: 'Rayon, et une partie qui se reconnaît.' }
  ]
};
