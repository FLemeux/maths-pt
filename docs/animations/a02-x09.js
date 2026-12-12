/* Intégrales de Bertrand : changement de variable u = ln t. */
(window.ANIMS = window.ANIMS || {})['a02-x09'] = {
  titre: 'Intégrales de Bertrand',
  figure: false,
  lignes: [
    { tex: '$\\int_2^{+\\infty}\\frac{\\mathrm dt}{t(\\ln t)^\\beta}$', de: 0, t0: 0.1, titre: true },
    { tex: 'On pose $u=\\ln t$ : $\\ \\mathrm du=\\frac{\\mathrm dt}{t}$, et $t\\mapsto\\ln t$ est une bijection $\\mathcal C^1$ croissante de $[2,+\\infty[$ sur $[\\ln2,+\\infty[$.', de: 1, t0: 0.1, petit: true },
    { tex: '$\\int_2^{+\\infty}\\frac{\\mathrm dt}{t(\\ln t)^\\beta}$ a même nature que $\\int_{\\ln2}^{+\\infty}\\frac{\\mathrm du}{u^\\beta}$', de: 1, t0: 0.5, garde: true },
    { tex: 'Riemann en $+\\infty$ : converge $\\iff\\beta>1$', de: 2, t0: 0.2, encadre: true, garde: true },
    { tex: 'En $0$ : $\\int_0^{1/2}\\frac{\\mathrm dt}{t|\\ln t|^\\beta}$, avec $u=-\\ln t$ (décroissante) : même nature que $\\int_{\\ln2}^{+\\infty}\\frac{\\mathrm du}{u^\\beta}$', de: 3, t0: 0.2, garde: true },
    { tex: 'converge $\\iff\\beta>1$ aussi', de: 3, t0: 0.6, couleur: 'bleu', garde: true },
    { tex: 'À retenir : un facteur $\\ln$ ne change la nature qu\'au cas limite $\\alpha=1$ ; sinon les puissances de $t$ décident.', de: 4, t0: 0.1, petit: true, garde: true }
  ],
  etapes: [
    { duree: 2, texte: 'Le cas limite des intégrales de Riemann, corrigé par un logarithme.' },
    { duree: 4, pause: 3, texte: 'Le changement de variable $u=\\ln t$ fait disparaître le $\\frac{\\mathrm dt}{t}$.' },
    { duree: 2.5, pause: 2, texte: 'On est ramené à une intégrale de Riemann.' },
    { duree: 4, pause: 3, texte: 'Même chose en $0$.' },
    { duree: 2.5, texte: 'La morale.' }
  ]
};
