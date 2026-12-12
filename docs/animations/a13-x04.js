/* Chapitre 13 : règle de la chaîne et laplacien en polaires (calculs). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a13-x04'] = {
    titre: 'Règle de la chaîne le long d\'une courbe', figure: false,
    lignes: [
      { tex: '$g(t)=f\\big(x(t),y(t)\\big)$ avec $f$ de classe $\\mathcal C^1$, $x$, $y$ dérivables', de: 0, t0: 0.15 },
      { tex: '$g\'(t)=x\'(t)\\,\\frac{\\partial f}{\\partial x}\\big(x(t),y(t)\\big)+y\'(t)\\,\\frac{\\partial f}{\\partial y}\\big(x(t),y(t)\\big)$', de: 1, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Exemple : $f(x,y)=x^2y$ sur le cercle $(\\cos t,\\sin t)$ : $\\ \\partial_xf=2xy$, $\\partial_yf=x^2$', de: 2, t0: 0.1, garde: true },
      { tex: '$g\'(t)=-\\sin t\\cdot2\\cos t\\sin t+\\cos t\\cdot\\cos^2t=\\cos^3t-2\\cos t\\sin^2t$', de: 3, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Vérification : $g(t)=\\cos^2t\\sin t$, on retrouve la même dérivée.', de: 3, t0: 0.5, petit: true, garde: true },
      { tex: 'Écriture vectorielle : $g\'(t)=\\big(\\nabla f(M(t))\\,\\big|\\,M\'(t)\\big)$', de: 4, t0: 0.1, couleur: 'rouge', garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une fonction de deux variables évaluée le long d\'une courbe.' },
      { duree: 3, pause: 2.5, texte: 'La formule : une contribution par variable.' },
      { duree: 3, pause: 2, texte: 'Un exemple.' },
      { duree: 4, pause: 2.5, texte: 'Le calcul, et une vérification directe.' },
      { duree: 2.5, texte: 'Le lien avec le gradient.' }
    ]
  };
  A['a13-x05'] = {
    titre: 'Règle de la chaîne : $g(u,v)=f(u+v,u-v)$', figure: false,
    lignes: [
      { tex: '$g(u,v)=f(x,y)$ avec $x=u+v$, $y=u-v$ ; $\\partial_1f$, $\\partial_2f$ évaluées en $(u+v,u-v)$', de: 0, t0: 0.15, petit: true },
      { tex: '$\\frac{\\partial g}{\\partial u}=\\frac{\\partial x}{\\partial u}\\partial_1f+\\frac{\\partial y}{\\partial u}\\partial_2f=\\partial_1f+\\partial_2f$', de: 1, t0: 0.1, garde: true },
      { tex: '$\\frac{\\partial g}{\\partial v}=\\partial_1f-\\partial_2f$', de: 1, t0: 0.45, garde: true },
      { tex: 'Ordre $2$ : on redérive $\\partial_1f+\\partial_2f$ par rapport à $v$, chaque terme par la règle de la chaîne', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: '$\\frac{\\partial^2g}{\\partial v\\,\\partial u}=(\\partial_{11}f-\\partial_{12}f)+(\\partial_{21}f-\\partial_{22}f)=\\partial_{11}f-\\partial_{22}f$', de: 2, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: 'Les termes croisés se compensent grâce au théorème de Schwarz ($f$ de classe $\\mathcal C^2$).', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: 'Pour dériver $\\partial_1f(x,y)$, ne pas oublier que $x$ et $y$ dépendent de $u$ et $v$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Un changement de variables linéaire.' },
      { duree: 4, pause: 2.5, texte: 'Les dérivées premières.' },
      { duree: 5, pause: 3, texte: 'Une dérivée seconde.' },
      { duree: 2.5, pause: 2, texte: 'Schwarz.' },
      { duree: 2.5, texte: 'Le piège classique.' }
    ]
  };
  A['a13-x07'] = {
    titre: 'Le laplacien en coordonnées polaires', figure: false,
    lignes: [
      { tex: '$g(r,\\theta)=f(r\\cos\\theta,r\\sin\\theta)$, $f$ de classe $\\mathcal C^2$ ; $c=\\cos\\theta$, $s=\\sin\\theta$', de: 0, t0: 0.15, petit: true },
      { tex: '$g_r=c\\,f_1+s\\,f_2$, $\\ g_{rr}=c^2f_{11}+2cs\\,f_{12}+s^2f_{22}$', de: 1, t0: 0.1, garde: true },
      { tex: '$g_\\theta=-rs\\,f_1+rc\\,f_2$, $\\ g_{\\theta\\theta}=-r(cf_1+sf_2)+r^2(s^2f_{11}-2cs\\,f_{12}+c^2f_{22})$', de: 2, t0: 0.1, garde: true },
      { tex: 'Donc $\\frac1{r^2}g_{\\theta\\theta}=-\\frac1rg_r+s^2f_{11}-2cs\\,f_{12}+c^2f_{22}$', de: 3, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\Delta f=f_{11}+f_{22}=\\frac{\\partial^2g}{\\partial r^2}+\\frac1r\\frac{\\partial g}{\\partial r}+\\frac1{r^2}\\frac{\\partial^2g}{\\partial\\theta^2}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Application : $f$ radiale harmonique, $g(r)$ avec $g\'\'+\\frac{g\'}r=0$, soit $(rg\')\'=0$ : $g=a\\ln r+b$', de: 5, t0: 0.1, couleur: 'rouge', petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Notations courtes pour alléger.' },
      { duree: 4, pause: 2.5, texte: 'Par rapport à $r$ : deux fois la règle de la chaîne.' },
      { duree: 5, pause: 3, texte: 'Par rapport à $\\theta$ : attention, $r$ et les dérivées de $f$ dépendent de $\\theta$.' },
      { duree: 3, pause: 2.5, texte: 'On divise par $r^2$.' },
      { duree: 3, pause: 2.5, texte: 'On additionne : les termes croisés disparaissent.' },
      { duree: 3.5, texte: 'Les fonctions harmoniques radiales.' }
    ]
  };
})();
