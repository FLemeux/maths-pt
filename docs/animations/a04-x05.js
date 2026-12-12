/* Séries géométriques dérivées : sum x^n, sum n x^n, sum n^2 x^n. */
(window.ANIMS = window.ANIMS || {})['a04-x05'] = {
  titre: 'Séries géométriques et leurs dérivées',
  figure: false,
  lignes: [
    { tex: 'Pour $|x|<1$ : $\\sum_{n=0}^{+\\infty}x^n=\\frac1{1-x}$', de: 0, t0: 0.1, titre: true, garde: true },
    { tex: 'On dérive terme à terme (rayon inchangé) : $\\sum_{n=1}^{+\\infty}nx^{n-1}=\\frac1{(1-x)^2}$', de: 1, t0: 0.15 },
    { tex: 'On multiplie par $x$ : $\\sum_{n=0}^{+\\infty}nx^n=\\frac{x}{(1-x)^2}$', de: 1, t0: 0.55, couleur: 'bleu', garde: true },
    { tex: 'Pour $n^2$ : on applique encore « dériver puis multiplier par $x$ »', de: 2, t0: 0.1, petit: true },
    { tex: '$\\sum_{n=0}^{+\\infty}n^2x^n=x\\left(\\frac{x}{(1-x)^2}\\right)\'=\\frac{x(1+x)}{(1-x)^3}$', de: 2, t0: 0.4, couleur: 'vert', garde: true },
    { tex: 'Ou : $n^2=n(n-1)+n$, avec $\\sum n(n-1)x^{n-2}=\\frac{2}{(1-x)^3}$.', de: 3, t0: 0.1, petit: true, garde: true },
    { tex: 'Application : $\\sum_{n\\geq1}\\frac{n}{2^n}=\\frac{1/2}{(1/2)^2}=2$, $\\ \\sum_{n\\geq1}\\frac{n^2}{2^n}=\\frac{\\frac12\\cdot\\frac32}{\\frac18}=6$', de: 3, t0: 0.45, couleur: 'orange', garde: true },
    { tex: 'Réflexe : $\\left(x\\frac{\\mathrm d}{\\mathrm dx}\\right)$ multiplie le coefficient de $x^n$ par $n$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 1.5, texte: 'Le point de départ.' },
    { duree: 4, pause: 3, texte: 'Dériver fait descendre l\'exposant ; on le remonte en multipliant par $x$.' },
    { duree: 3.5, pause: 3, texte: 'On recommence pour obtenir $n^2$.' },
    { duree: 4, pause: 3, texte: 'Une autre décomposition, et deux valeurs à savoir retrouver.' },
    { duree: 2.5, texte: 'La règle d\'or.' }
  ]
};
