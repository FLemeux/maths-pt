/* Séries télescopiques. */
(window.ANIMS = window.ANIMS || {})['a01-x08'] = {
  titre: 'Séries télescopiques',
  figure: false,
  lignes: [
    { tex: '$\\frac{1}{k(k+1)}=\\frac1k-\\frac1{k+1}$', de: 0, t0: 0.2, titre: true },
    { tex: '$\\sum_{k=1}^{n}\\frac{1}{k(k+1)}=\\left(1-\\frac12\\right)+\\left(\\frac12-\\frac13\\right)+\\cdots+\\left(\\frac1n-\\frac1{n+1}\\right)$', de: 1, t0: 0.1, jusqua: 2 },
    { tex: '$\\sum_{k=1}^{n}\\frac{1}{k(k+1)}=\\left(1-\\cancel{\\frac12}\\right)+\\left(\\cancel{\\frac12}-\\cancel{\\frac13}\\right)+\\cdots+\\left(\\cancel{\\frac1n}-\\frac1{n+1}\\right)$', de: 2, t0: 0, t1: 0.2, garde: true },
    { tex: '$=1-\\frac1{n+1}\\longrightarrow1$', de: 2, t0: 0.5, couleur: 'bleu', garde: true },
    { tex: '$\\ln\\left(1-\\frac1{k^2}\\right)=\\ln\\frac{(k-1)(k+1)}{k^2}=\\big[\\ln(k+1)-\\ln k\\big]-\\big[\\ln k-\\ln(k-1)\\big]$', de: 3, t0: 0.15, garde: true },
    { tex: 'Avec $a_k=\\ln(k+1)-\\ln k$ : $\\ \\sum_{k=2}^{n}(a_k-a_{k-1})=a_n-a_1=\\ln\\frac{n+1}{n}-\\ln2\\longrightarrow-\\ln2$', de: 4, t0: 0.15, couleur: 'bleu', garde: true },
    { tex: '$\\sum(a_{k+1}-a_k)$ converge $\\iff(a_n)$ converge, et la somme vaut $\\lim a_n-a_0$', de: 5, t0: 0.1, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 2, pause: 1.5, texte: 'Décomposition en éléments simples.' },
    { duree: 2.5, pause: 1.5, texte: 'On écrit la somme partielle en extension.' },
    { duree: 3.5, pause: 3, texte: 'Tout se simplifie, sauf le premier et le dernier terme.' },
    { duree: 3, pause: 3, texte: 'Deuxième exemple : on fait apparaître une différence de deux termes consécutifs.' },
    { duree: 3, pause: 3, texte: 'Le télescopage donne la somme.' },
    { duree: 2.5, texte: 'Le principe général.' }
  ]
};
