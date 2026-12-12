/* La trace d'un projecteur est égale à son rang. */
(window.ANIMS = window.ANIMS || {})['a03-x10'] = {
  titre: 'Trace d\'un projecteur $=$ rang',
  figure: false,
  lignes: [
    { tex: '$p$ projecteur : $E=\\operatorname{Im}p\\oplus\\operatorname{Ker}p$, avec $p=\\mathrm{id}$ sur $\\operatorname{Im}p$.', de: 0, t0: 0.2 },
    { tex: 'Base adaptée : $(e_1,\\dots,e_r)$ de $\\operatorname{Im}p$, complétée par $(e_{r+1},\\dots,e_n)$ de $\\operatorname{Ker}p$.', de: 1, t0: 0.15, petit: true },
    { tex: '$\\operatorname{Mat}(p)=\\begin{pmatrix}I_r&0\\\\0&0\\end{pmatrix}$', de: 1, t0: 0.5, couleur: 'bleu', garde: true },
    { tex: 'La trace ne dépend pas de la base : $\\operatorname{tr}p=r=\\operatorname{rg}p$', de: 2, t0: 0.2, encadre: true, garde: true },
    { tex: 'Exemple : $A=\\frac13\\begin{pmatrix}1&1&1\\\\1&1&1\\\\1&1&1\\end{pmatrix}$ vérifie $A^2=A$ et $\\operatorname{tr}A=1$ : projecteur de rang $1$.', de: 3, t0: 0.15, petit: true, garde: true },
    { tex: 'Pour une symétrie $s$ : $\\operatorname{tr}s=\\dim F-\\dim G$.', de: 3, t0: 0.55, petit: true, garde: true }
  ],
  etapes: [
    { duree: 2.5, texte: 'Un projecteur est l\'identité sur son image et nul sur son noyau.' },
    { duree: 4, pause: 3, texte: 'Dans une base adaptée, sa matrice est diagonale, avec des $1$ et des $0$.' },
    { duree: 2.5, pause: 2.5, texte: 'La trace compte les $1$.' },
    { duree: 3, texte: 'Application immédiate.' }
  ]
};
