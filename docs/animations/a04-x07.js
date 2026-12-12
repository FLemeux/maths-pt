/* Calculs avec l'exponentielle : ch, sh, sum n^2/n!, sum n/(n+1)!. */
(window.ANIMS = window.ANIMS || {})['a04-x07'] = {
  titre: 'Sommes de séries avec l\'exponentielle',
  figure: false,
  lignes: [
    { tex: '$e^x=\\sum_{n\\geq0}\\frac{x^n}{n!}$ pour tout $x\\in\\mathbb R$', de: 0, t0: 0.1, titre: true, garde: true },
    { tex: 'Parties paire et impaire : $\\operatorname{ch}x=\\sum_{p\\geq0}\\frac{x^{2p}}{(2p)!}$, $\\ \\operatorname{sh}x=\\sum_{p\\geq0}\\frac{x^{2p+1}}{(2p+1)!}$', de: 1, t0: 0.2, couleur: 'bleu', garde: true },
    { tex: '$\\sum_{n\\geq0}\\frac{n^2}{n!}$ : on écrit $n^2=n(n-1)+n$ pour simplifier la factorielle', de: 2, t0: 0.1, petit: true },
    { tex: '$\\sum_{n\\geq2}\\frac{n(n-1)}{n!}+\\sum_{n\\geq1}\\frac{n}{n!}=\\sum_{n\\geq2}\\frac{1}{(n-2)!}+\\sum_{n\\geq1}\\frac1{(n-1)!}=e+e=2e$', de: 2, t0: 0.35, couleur: 'orange', garde: true },
    { tex: '$\\sum_{n\\geq0}\\frac{n}{(n+1)!}$ : on écrit $n=(n+1)-1$', de: 3, t0: 0.1, petit: true },
    { tex: '$\\sum_{n\\geq0}\\left(\\frac1{n!}-\\frac1{(n+1)!}\\right)=e-(e-1)=1$', de: 3, t0: 0.35, couleur: 'vert', garde: true },
    { tex: 'Faire apparaître au numérateur les facteurs de la factorielle : $n$, $n(n-1)$, $n+1$…', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 1.5, texte: 'La série de référence.' },
    { duree: 3, pause: 2.5, texte: 'On sépare les termes pairs et impairs.' },
    { duree: 4.5, pause: 3, texte: 'Un polynôme en $n$ sur $n!$ : on l\'écrit dans la base $1$, $n$, $n(n-1)$.' },
    { duree: 4, pause: 3, texte: 'Avec $(n+1)!$ au dénominateur, on fait apparaître $n+1$.' },
    { duree: 2.5, texte: 'Le réflexe.' }
  ]
};
