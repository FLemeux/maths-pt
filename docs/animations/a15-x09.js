/* Chapitre 15 : intégrales à paramètre (calculs). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a15-x02'] = {
    titre: 'Dérivation sous l\'intégrale, puis IPP', figure: false,
    lignes: [
      { tex: '$F(x)=\\int_0^{+\\infty}e^{-t^2}\\cos(xt)\\,\\mathrm dt$', de: 0, t0: 0.15 },
      { tex: '$\\left|\\frac{\\partial}{\\partial x}\\big(e^{-t^2}\\cos(xt)\\big)\\right|=|t\\,e^{-t^2}\\sin(xt)|\\leq t\\,e^{-t^2}$, intégrable, indépendant de $x$', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Donc $F$ est $\\mathcal C^1$ sur $\\mathbb R$ et $F\'(x)=-\\int_0^{+\\infty}t\\,e^{-t^2}\\sin(xt)\\,\\mathrm dt$', de: 1, t0: 0.4, couleur: 'bleu', garde: true },
      { tex: 'IPP avec $-te^{-t^2}=\\left(\\frac{e^{-t^2}}2\\right)\'$ : $F\'(x)=\\left[\\frac{e^{-t^2}}2\\sin(xt)\\right]_0^{+\\infty}-\\frac x2\\int_0^{+\\infty}e^{-t^2}\\cos(xt)\\,\\mathrm dt$', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Le crochet est nul : $F\'(x)=-\\frac x2F(x)$, une équation différentielle linéaire', de: 2, t0: 0.5, garde: true },
      { tex: '$F(x)=F(0)e^{-x^2/4}=\\frac{\\sqrt\\pi}2e^{-x^2/4}$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Schéma : théorème (domination de la dérivée), puis IPP ou changement de variable pour retrouver $F$.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une intégrale classique.' },
      { duree: 4.5, pause: 3, texte: 'D\'abord le théorème : on domine la dérivée partielle.' },
      { duree: 5, pause: 3, texte: 'Ensuite on fait réapparaître $F$ par une intégration par parties.' },
      { duree: 2.5, pause: 2, texte: 'On résout, avec l\'intégrale de Gauss en $0$.' },
      { duree: 2.5, texte: 'Le schéma général.' }
    ]
  };
  A['a15-x04'] = {
    titre: 'La fonction $\\Gamma$ : relation fonctionnelle et $\\Gamma(\\frac12)$', figure: false,
    lignes: [
      { tex: '$\\Gamma(x)=\\int_0^{+\\infty}t^{x-1}e^{-t}\\,\\mathrm dt$, $\\ x>0$', de: 0, t0: 0.15 },
      { tex: 'IPP : $\\Gamma(x+1)=\\left[-t^xe^{-t}\\right]_0^{+\\infty}+x\\int_0^{+\\infty}t^{x-1}e^{-t}\\,\\mathrm dt=x\\,\\Gamma(x)$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\Gamma(1)=1$, donc par récurrence $\\Gamma(n+1)=n!$', de: 2, t0: 0.1, garde: true },
      { tex: '$\\Gamma\\left(\\frac12\\right)=\\int_0^{+\\infty}\\frac{e^{-t}}{\\sqrt t}\\,\\mathrm dt$ ; changement de variable $t=u^2$, $\\mathrm dt=2u\\,\\mathrm du$', de: 3, t0: 0.1, garde: true },
      { tex: '$\\Gamma\\left(\\frac12\\right)=2\\int_0^{+\\infty}e^{-u^2}\\,\\mathrm du=\\sqrt\\pi$', de: 3, t0: 0.45, couleur: 'rouge', garde: true },
      { tex: '$\\Gamma(x+1)=x\\Gamma(x)$, $\\ \\Gamma(n+1)=n!$, $\\ \\Gamma(\\frac12)=\\sqrt\\pi$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'La fonction Gamma.' },
      { duree: 4, pause: 3, texte: 'Une IPP : le crochet est nul aux deux bornes.' },
      { duree: 2.5, pause: 2, texte: 'Gamma prolonge la factorielle.' },
      { duree: 5, pause: 3, texte: 'Changement de variable vers l\'intégrale de Gauss.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };
  A['a15-x05'] = {
    titre: 'Calculer par changement de variable, puis dériver', figure: false,
    lignes: [
      { tex: '$F(x)=\\int_0^{+\\infty}e^{-xt^2}\\,\\mathrm dt$, $\\ x>0$', de: 0, t0: 0.15 },
      { tex: '$u=\\sqrt x\\,t$ : $F(x)=\\frac1{\\sqrt x}\\int_0^{+\\infty}e^{-u^2}\\,\\mathrm du=\\frac{\\sqrt\\pi}{2\\sqrt x}$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Sur $[a,+\\infty[$ ($a>0$) : $\\left|\\frac{\\partial}{\\partial x}e^{-xt^2}\\right|=t^2e^{-xt^2}\\leq t^2e^{-at^2}$, intégrable', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Donc $F\'(x)=-\\int_0^{+\\infty}t^2e^{-xt^2}\\,\\mathrm dt$, et aussi $F\'(x)=-\\frac{\\sqrt\\pi}4x^{-3/2}$', de: 2, t0: 0.45, garde: true },
      { tex: 'En $x=1$ : $\\int_0^{+\\infty}t^2e^{-t^2}\\,\\mathrm dt=\\frac{\\sqrt\\pi}4$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Idée : dériver une formule connue par rapport à un paramètre fournit de nouvelles intégrales.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une gaussienne avec un paramètre.' },
      { duree: 3.5, pause: 2.5, texte: 'Le changement de variable donne $F$ explicitement.' },
      { duree: 5, pause: 3, texte: 'Le théorème de dérivation, avec domination locale.' },
      { duree: 2.5, pause: 2, texte: 'On identifie les deux expressions.' },
      { duree: 2, texte: 'L\'idée.' }
    ]
  };
  A['a15-x08'] = {
    titre: 'Équivalent d\'une intégrale à paramètre', figure: false,
    lignes: [
      { tex: '$F(x)=\\int_0^{+\\infty}\\frac{e^{-xt}}{1+t}\\,\\mathrm dt$ ; équivalent quand $x\\to+\\infty$ ?', de: 0, t0: 0.15 },
      { tex: 'Changement de variable $u=xt$ : $F(x)=\\frac1x\\int_0^{+\\infty}\\frac{e^{-u}}{1+u/x}\\,\\mathrm du$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$|xF(x)-1|=\\int_0^{+\\infty}e^{-u}\\,\\frac{u/x}{1+u/x}\\,\\mathrm du\\leq\\frac1x\\int_0^{+\\infty}ue^{-u}\\,\\mathrm du=\\frac1x$', de: 2, t0: 0.1, garde: true },
      { tex: 'Donc $xF(x)\\to1$ :', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: '$F(x)\\underset{x\\to+\\infty}{\\sim}\\frac1x$', de: 3, t0: 0.3, encadre: true, petit: true, garde: true },
      { tex: 'Méthode : le changement de variable sort la dépendance en $x$, puis on compare à la valeur limite.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Comportement quand $x$ devient grand.' },
      { duree: 3.5, pause: 2.5, texte: 'On adapte la variable à l\'échelle $\\frac1x$.' },
      { duree: 4.5, pause: 3, texte: 'On majore l\'écart à $1$.' },
      { duree: 2, pause: 2, texte: 'Conclusion.' },
      { duree: 2, texte: 'La méthode.' }
    ]
  };
  A['a15-x09'] = {
    titre: '$\\int_0^1\\frac{t^x-1}{\\ln t}\\,\\mathrm dt=\\ln(1+x)$', figure: false,
    lignes: [
      { tex: '$F(x)=\\int_0^1\\frac{t^x-1}{\\ln t}\\,\\mathrm dt$, $\\ x>-1$ (intégrande prolongeable en $0$ et en $1$)', de: 0, t0: 0.15, petit: true },
      { tex: '$\\frac{\\partial}{\\partial x}\\frac{t^x-1}{\\ln t}=\\frac{t^x\\ln t}{\\ln t}=t^x$ : le $\\ln t$ disparaît', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Sur $[a,+\\infty[$ avec $a>-1$ : $0<t^x\\leq t^a$ pour $t\\in]0,1]$, intégrable', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: '$F\'(x)=\\int_0^1t^x\\,\\mathrm dt=\\frac1{x+1}$ et $F(0)=0$', de: 2, t0: 0.4, garde: true },
      { tex: '$F(x)=\\ln(1+x)$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Quand une dérivée partielle se simplifie beaucoup, dériver par rapport au paramètre est souvent la clé.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une intégrale qu\'on ne sait pas calculer directement.' },
      { duree: 3, pause: 2.5, texte: 'Sa dérivée en $x$ est très simple.' },
      { duree: 5, pause: 3, texte: 'Domination locale, puis calcul de $F\'$.' },
      { duree: 2, pause: 2, texte: 'On intègre.' },
      { duree: 2, texte: 'L\'idée.' }
    ]
  };
})();
