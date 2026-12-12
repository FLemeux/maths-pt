/* Chapitre 7 : équations différentielles (animations avec figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function ex2(x) { return Math.exp(-x * x); }
  function famille(f, liste, de, coul) {
    return liste.map(function (K, i) {
      return { type: 'courbe', f: function (x) { return f(x, K); }, de_x: -3.2, a_x: 3.2, couleur: coul || 'grisclair', epaisseur: 1.6, de: de, t0: 0.05 + 0.5 * i / liste.length, t1: 0.15 + 0.5 * i / liste.length };
    });
  }

  A['a07-x01'] = {
    titre: '$y\'+a(x)y=0$ : la famille des solutions',
    repere: { centre: true, x: [-2.6, 2.6], y: [-2.3, 2.5] },
    objets: famille(function (x, C) { return C * ex2(x); }, [-2, -1.5, -1, -0.5, 0, 0.5, 1, 2], 1, 'grisclair').concat([
      { type: 'courbe', f: function (x) { return 1.5 * ex2(x); }, de_x: -2.6, a_x: 2.6, couleur: 'rouge', de: 2, t0: 0.3, trace: true, m0: 0.3, m1: 0.9 },
      { type: 'point', en: [0, 1.5], couleur: 'rouge', nom: '(0,\\tfrac32)', pos: 'n', de: 2, t0: 0 },
      { type: 'tex', tex: 'y=Ce^{-x^2}', en: [1.55, -1.25], couleur: 'gris', de: 1, t0: 0.6 }
    ]),
    lignes: [
      { tex: '$y\'+2xy=0$ : de la forme $y\'+a(x)y=0$ avec $a(x)=2x$', de: 0, t0: 0.2 },
      { tex: 'Une primitive de $a$ : $A(x)=x^2$. Solutions : $y=Ce^{-A(x)}=Ce^{-x^2}$, $C\\in\\mathbb R$', de: 1, t0: 0.1, garde: true },
      { tex: 'Avec $y(0)=\\frac32$ : $C=\\frac32$, une seule solution (Cauchy-Lipschitz).', de: 2, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Deux courbes distinctes ne se croisent jamais ; une solution qui s\'annule une fois est nulle.', de: 2, t0: 0.6, petit: true, garde: true },
      { tex: '$y\'+a(x)y=0\\iff y=Ce^{-A(x)}$, $A$ primitive de $a$', de: 3, t0: 0.1, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une équation linéaire d\'ordre $1$ homogène.' },
      { duree: 5, pause: 2.5, texte: 'Une primitive suffit : on obtient toute une famille de courbes.' },
      { duree: 4, pause: 2.5, texte: 'Une condition initiale sélectionne une seule courbe.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };

  A['a07-x02'] = {
    titre: 'Variation de la constante',
    repere: { centre: true, x: [-3, 3], y: [-1.15, 1.75] },
    objets: famille(function (x, K) { return (x * x + K) * ex2(x); }, [-1, -0.5, 0.5, 1, 1.5], 3, 'grisclair').concat([
      { type: 'courbe', f: function (x) { return ex2(x); }, de_x: -3, a_x: 3, couleur: 'bleu', epaisseur: 2, de: 0, t0: 0.3, jusqua: 3, reste: 0.35 },
      { type: 'tex', tex: 'e^{-x^2}', en: [0.25, 1.05], pos: 'ne', couleur: 'bleu', de: 0, t0: 0.5, jusqua: 3 },
      { type: 'courbe', f: function (x) { return x * x * ex2(x); }, de_x: -3, a_x: 3, couleur: 'rouge', de: 2, t0: 0.5, trace: true, m0: 0.5, m1: 0.95 },
      { type: 'tex', tex: 'x^2e^{-x^2}', en: [1.6, 0.25], pos: 'ne', couleur: 'rouge', de: 2, t0: 0.8 }
    ]),
    lignes: [
      { tex: '$y\'+2xy=2xe^{-x^2}$ ; homogène : $y_H=Ce^{-x^2}$', de: 0, t0: 0.15 },
      { tex: 'On cherche $y=C(x)e^{-x^2}$ : $\\ y\'=C\'(x)e^{-x^2}-2xC(x)e^{-x^2}$', de: 1, t0: 0.1, garde: true },
      { tex: 'Dans l\'équation, les termes en $C(x)$ se simplifient : $C\'(x)e^{-x^2}=2xe^{-x^2}$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$C\'(x)=2x$, $C(x)=x^2$ : solution particulière $x^2e^{-x^2}$', de: 2, t0: 0.4, couleur: 'rouge', garde: true },
      { tex: '$y=(x^2+K)e^{-x^2}$, $K\\in\\mathbb R$ : solution particulière $+$ solutions homogènes', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'D\'abord l\'équation homogène.' },
      { duree: 3, pause: 2, texte: 'On remplace la constante par une fonction.' },
      { duree: 5, pause: 3, texte: 'La simplification est automatique : il ne reste que $C\'$.' },
      { duree: 4, texte: 'Toutes les solutions.' }
    ]
  };

  function mu(u) { return 0.6 - 1.4 * u; }
  A['a07-x03'] = {
    titre: 'Raccordement en $0$ : $xy\'-2y=0$',
    repere: { centre: true, x: [-2.3, 2.3], y: [-2.4, 2.6] },
    objets: [
      { type: 'courbe', f: function (x) { return 0.6 * x * x; }, de_x: 0, a_x: 2.3, couleur: 'bleu', de: 1, t0: 0, trace: true, m0: 0, m1: 0.35 },
      { type: 'courbe', f: function (x, n, u) { return mu(u) * x * x; }, de_x: -2.3, a_x: 0, couleur: 'orange', de: 1, t0: 0.35, m0: 0.45, m1: 0.95 },
      { type: 'tex', tex: '\\lambda x^2', en: [1.8, 1.95], pos: 'e', couleur: 'bleu', de: 1, t0: 0.2 },
      { type: 'tex', tex: '\\mu x^2', en: [-1.75, -2.2], pos: 'o', couleur: 'orange', de: 1, t0: 0.5 },
      { type: 'point', en: [0, 0], couleur: 'rouge', de: 2, t0: 0.1, rayon: 5.5 },
      { type: 'droite', par: [0, 0], dir: [1, 0], longueur: 0.8, couleur: 'rouge', epaisseur: 2, pointille: '5 4', de: 2, t0: 0.45, jusqua: 3 }
    ],
    lignes: [
      { tex: 'Sur $]0,+\\infty[$ : $y\'=\\frac2xy$, $\\ y=\\lambda x^2$. Sur $]-\\infty,0[$ : $y=\\mu x^2$.', de: 0, t0: 0.15 },
      { tex: 'Les constantes $\\lambda$ et $\\mu$ sont indépendantes de part et d\'autre de $0$.', de: 1, t0: 0.4, petit: true },
      { tex: 'En $0$ : l\'équation impose $y(0)=0$ ; les deux morceaux tendent vers $0$.', de: 2, t0: 0.1, garde: true },
      { tex: '$\\frac{y(x)-y(0)}{x}=\\lambda x$ ou $\\mu x$ : tend vers $0$, donc $y$ dérivable en $0$, $y\'(0)=0$, et l\'équation est vérifiée en $0$.', de: 2, t0: 0.4, petit: true, garde: true },
      { tex: 'Solutions sur $\\mathbb R$ : $\\lambda x^2$ pour $x\\geq0$, $\\mu x^2$ pour $x<0$ : un espace de dimension $2$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Contre-exemple : $xy\'+y=0$ donne $\\frac\\lambda x$ et $\\frac\\mu x$ ; la limite en $0$ impose $\\lambda=\\mu=0$.', de: 3, t0: 0.55, petit: true, couleur: 'gris', garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'On résout sur chaque intervalle où le coefficient de $y\'$ ne s\'annule pas.' },
      { duree: 6, pause: 2, texte: 'À gauche de $0$, la constante peut être choisie librement.' },
      { duree: 4, pause: 3, texte: 'On vérifie la continuité, la dérivabilité et l\'équation en $0$.' },
      { duree: 3, texte: 'Conclusion, et un cas où le raccord ne laisse que la solution nulle.' }
    ]
  };

  var b = Math.sqrt(1 - 0.0225);
  function pseudo(t) { return Math.exp(-0.15 * t) * (Math.cos(b * t) + 0.15 / b * Math.sin(b * t)); }
  function crit(t) { return (1 + t) * Math.exp(-t); }
  var r1 = -2 + Math.sqrt(3), r2 = -2 - Math.sqrt(3), Ca = r2 / (r2 - r1), Cb = -r1 / (r2 - r1);
  function aper(t) { return Ca * Math.exp(r1 * t) + Cb * Math.exp(r2 * t); }

  A['a07-x04'] = {
    titre: 'Coefficients constants : les trois cas',
    repere: { centre: true, x: [-0.5, 6.3], y: [-0.45, 1.2] },
    objets: [
      { type: 'courbe', f: function (x) { return 2 * Math.exp(-x) - Math.exp(-2 * x); }, de_x: 0, a_x: 6.3, couleur: 'bleu', de: 1, t0: 0.3, trace: true, m0: 0.3, m1: 0.9 },
      { type: 'courbe', f: crit, de_x: 0, a_x: 6.3, couleur: 'orange', de: 2, t0: 0.3, trace: true, m0: 0.3, m1: 0.9 },
      { type: 'courbe', f: function (x) { return Math.exp(-x) * (Math.cos(2 * x) + 0.5 * Math.sin(2 * x)); }, de_x: 0, a_x: 6.3, couleur: 'vert', de: 3, t0: 0.3, trace: true, m0: 0.3, m1: 0.9 },
      { type: 'courbe', f: function (x) { return Math.exp(-x); }, de_x: 0, a_x: 6.3, couleur: 'vert', epaisseur: 1.2, pointille: true, de: 3, t0: 0.85 },
      { type: 'courbe', f: function (x) { return -Math.exp(-x); }, de_x: 0, a_x: 6.3, couleur: 'vert', epaisseur: 1.2, pointille: true, de: 3, t0: 0.85 }
    ],
    lignes: [
      { tex: '$y\'\'+ay\'+by=0$ : équation caractéristique $r^2+ar+b=0$, de discriminant $\\Delta$', de: 0, t0: 0.15 },
      { tex: '$\\Delta>0$, racines $r_1\\neq r_2$ : $y=Ae^{r_1x}+Be^{r_2x}$. Ex. $y\'\'+3y\'+2y=0$, $r=-1,-2$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\Delta=0$, racine double $r$ : $y=(A+Bx)e^{rx}$. Ex. $y\'\'+2y\'+y=0$, $r=-1$', de: 2, t0: 0.1, couleur: 'orange', garde: true },
      { tex: '$\\Delta<0$, $r=\\alpha\\pm i\\beta$ : $y=e^{\\alpha x}(A\\cos\\beta x+B\\sin\\beta x)$. Ex. $y\'\'+2y\'+5y=0$, $r=-1\\pm2i$', de: 3, t0: 0.1, couleur: 'vert', garde: true },
      { tex: 'Dans chaque cas, deux constantes : $y(0)$ et $y\'(0)$ les déterminent (ici $y(0)=1$, $y\'(0)=0$).', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Tout se lit sur l\'équation caractéristique.' },
      { duree: 4, pause: 2.5, texte: 'Deux racines réelles : deux exponentielles.' },
      { duree: 4, pause: 2.5, texte: 'Racine double : on multiplie par un polynôme de degré $1$.' },
      { duree: 4.5, pause: 3, texte: 'Racines complexes : oscillations dans l\'enveloppe $e^{\\alpha x}$.' },
      { duree: 2, texte: 'Les conditions initiales.' }
    ]
  };

  A['a07-x05'] = {
    titre: 'Résonance : $y\'\'+y=\\cos(\\omega x)$',
    repere: { centre: true, x: [-0.3, 9.6], y: [-4.7, 4.9] },
    objets: [
      { type: 'courbe', f: function (x) { return -Math.cos(2 * x) / 3; }, de_x: 0, a_x: 9.6, couleur: 'bleu', de: 1, t0: 0.3, trace: true, m0: 0.3, m1: 0.9, jusqua: 3, reste: 0.3 },
      { type: 'courbe', f: function (x) { return x * Math.sin(x) / 2; }, de_x: 0, a_x: 9.6, couleur: 'rouge', de: 2, t0: 0.4, trace: true, m0: 0.4, m1: 0.95, points: 300 },
      { type: 'courbe', f: function (x) { return x / 2; }, de_x: 0, a_x: 9.6, couleur: 'rouge', epaisseur: 1.2, pointille: true, de: 2, t0: 0.9 },
      { type: 'courbe', f: function (x) { return -x / 2; }, de_x: 0, a_x: 9.6, couleur: 'rouge', epaisseur: 1.2, pointille: true, de: 2, t0: 0.9 },
      { type: 'tex', tex: '\\pm\\frac x2', en: [8.7, 4.3], pos: 'o', couleur: 'rouge', de: 2, t0: 0.95 }
    ],
    lignes: [
      { tex: 'Pulsation propre $1$ (racines $\\pm i$). On écrit $\\cos(\\omega x)=\\operatorname{Re}(e^{i\\omega x})$.', de: 0, t0: 0.15 },
      { tex: '$\\omega=2$ : on essaie $ae^{2ix}$, $(1-4)a=1$ : $y_p=-\\frac13\\cos(2x)$, bornée', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\omega=1$ : $i$ est racine simple, on essaie $axe^{ix}$ : $2ia=1$, $\\ y_p=\\operatorname{Re}\\left(\\frac{xe^{ix}}{2i}\\right)=\\frac{x\\sin x}2$', de: 2, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Forçage à la pulsation propre : amplitude qui croît linéairement (résonance)', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un oscillateur non amorti, forcé.' },
      { duree: 4, pause: 2, texte: 'Pulsation différente : la réponse reste bornée.' },
      { duree: 7, pause: 3, texte: 'Même pulsation : la solution particulière gagne un facteur $x$.' },
      { duree: 2, texte: 'Interprétation.' }
    ]
  };

  A['a07-x07'] = {
    titre: 'Oscillateur amorti : trois régimes',
    repere: { centre: true, x: [-0.3, 12.6], y: [-1.1, 1.2] },
    objets: [
      { type: 'courbe', f: pseudo, de_x: 0, a_x: 12.6, couleur: 'vert', de: 1, t0: 0.3, trace: true, m0: 0.3, m1: 0.95, points: 300 },
      { type: 'courbe', f: function (t) { return Math.exp(-0.15 * t); }, de_x: 0, a_x: 12.6, couleur: 'vert', epaisseur: 1.1, pointille: true, de: 1, t0: 0.9 },
      { type: 'courbe', f: function (t) { return -Math.exp(-0.15 * t); }, de_x: 0, a_x: 12.6, couleur: 'vert', epaisseur: 1.1, pointille: true, de: 1, t0: 0.9 },
      { type: 'courbe', f: crit, de_x: 0, a_x: 12.6, couleur: 'orange', de: 2, t0: 0.3, trace: true, m0: 0.3, m1: 0.9 },
      { type: 'courbe', f: aper, de_x: 0, a_x: 12.6, couleur: 'bleu', de: 3, t0: 0.3, trace: true, m0: 0.3, m1: 0.9 }
    ],
    lignes: [
      { tex: '$y\'\'+2\\alpha y\'+y=0$, $\\alpha>0$, $\\ y(0)=1$, $y\'(0)=0$ ; $\\ r^2+2\\alpha r+1=0$, $\\Delta\'=\\alpha^2-1$', de: 0, t0: 0.15 },
      { tex: '$\\alpha<1$ (ici $0{,}15$) : pseudo-périodique, $e^{-\\alpha t}(A\\cos\\beta t+B\\sin\\beta t)$, $\\beta=\\sqrt{1-\\alpha^2}$', de: 1, t0: 0.1, couleur: 'vert', petit: true, garde: true },
      { tex: '$\\alpha=1$ : critique, $(1+t)e^{-t}$', de: 2, t0: 0.1, couleur: 'orange', garde: true },
      { tex: '$\\alpha>1$ (ici $2$) : apériodique, $Ae^{r_1t}+Be^{r_2t}$, $r_{1,2}=-2\\pm\\sqrt3$', de: 3, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Le régime critique revient le plus vite à $0$ sans osciller.', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un ressort lâché sans vitesse, avec un frottement de coefficient $\\alpha$.' },
      { duree: 6, pause: 2.5, texte: 'Faible frottement : oscillations amorties.' },
      { duree: 4, pause: 2, texte: 'Racine double.' },
      { duree: 4, pause: 2, texte: 'Fort frottement : retour lent, sans oscillation.' },
      { duree: 2, texte: 'Comparaison.' }
    ]
  };
})();
