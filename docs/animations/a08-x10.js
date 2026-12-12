/* Chapitre 8 : courbes planes (tangente, points stationnaires, astroïde, cycloïde, Frenet, courbure, enveloppe, développée, gradient). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function plus(a, b, k) { k = k === undefined ? 1 : k; return [a[0] + k * b[0], a[1] + k * b[1]]; }
  function unit(v) { var r = Math.hypot(v[0], v[1]); return [v[0] / r, v[1] / r]; }
  function perp(v) { return [-v[1], v[0]]; }

  /* ---------- tangente ---------- */
  function fL(t) { return [2 * Math.sin(t), 1.2 * Math.sin(2 * t)]; }
  function dL(t) { return [2 * Math.cos(t), 2.4 * Math.cos(2 * t)]; }
  function tL(u) { return 0.3 + 2 * Math.PI * u; }
  A['a08-x01'] = {
    titre: 'Tangente en un point régulier',
    repere: { ortho: true, x: [-2.7, 2.7], y: [-1.65, 1.75] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: fL, couleur: 'bleu', de: 0, trace: true, points: 240 },
      { type: 'droite', par: function (n, u) { return fL(tL(u)); }, dir: function (n, u) { return unit(dL(tL(u))); }, longueur: 6, couleur: 'grisclair', epaisseur: 1.4, pointille: '5 4', de: 1, t0: 0, jusqua: 2 },
      { type: 'vecteur', depuis: function (n, u) { return fL(tL(u)); }, vers: function (n, u) { return plus(fL(tL(u)), dL(tL(u)), 0.4); }, couleur: 'orange', nom: "f'(t)", pos: 'ne', de: 1, t0: 0, jusqua: 2 },
      { type: 'point', en: function (n, u) { return fL(tL(u)); }, couleur: 'rouge', nom: 'M(t)', pos: 'so', de: 1, t0: 0, jusqua: 2 },
      { type: 'point', en: [Math.SQRT2, 1.2], couleur: 'rouge', nom: 'M(\\frac\\pi4)', pos: 'n', de: 2, t0: 0.1 },
      { type: 'droite', par: [Math.SQRT2, 1.2], dir: [1, 0], longueur: 6, couleur: 'rouge', epaisseur: 1.8, de: 2, t0: 0.4 },
      { type: 'vecteur', depuis: [Math.SQRT2, 1.2], vers: [Math.SQRT2 + 0.57, 1.2], couleur: 'orange', de: 2, t0: 0.2 }
    ],
    lignes: [
      { tex: '$f(t)=(2\\sin t,\\ 1{,}2\\sin 2t)$ ; $\\ f\'(t)=(2\\cos t,\\ 2{,}4\\cos 2t)$ ne s\'annule jamais', de: 0, t0: 0.4 },
      { tex: 'En un point régulier ($f\'(t)\\neq0$), la tangente est dirigée par $f\'(t)$.', de: 1, t0: 0.1, couleur: 'orange', garde: true },
      { tex: 'En $t=\\frac\\pi4$ : $f=(\\sqrt2,\\ 1{,}2)$, $f\'=(\\sqrt2,0)$ : tangente horizontale $y=1{,}2$', de: 2, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: 'Tangente en $f(t_0)$ : $\\det\\big(M-f(t_0),\\ f\'(t_0)\\big)=0$', de: 3, t0: 0.1, encadre: true, garde: true },
      { tex: 'Tangente horizontale : $y\'(t_0)=0$ ; verticale : $x\'(t_0)=0$ (si l\'autre coordonnée de $f\'$ est non nulle).', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'Une courbe paramétrée.' },
      { duree: 9, pause: 1.5, texte: 'Le vecteur vitesse $f\'(t)$ dirige la tangente en chaque point.' },
      { duree: 3, pause: 2.5, texte: 'Un exemple de calcul.' },
      { duree: 2.5, texte: 'À retenir.' }
    ]
  };

  /* ---------- points stationnaires ---------- */
  var CAS = [
    { f: function (t) { return [t, t * t]; }, t: 1.15, c: 'bleu' },
    { f: function (t) { return [t, t * t * t]; }, t: 1.1, c: 'vert' },
    { f: function (t) { return [t * t, t * t * t]; }, t: 1.1, c: 'orange' },
    { f: function (t) { return [t * t, t * t * t * t * (1 + t)]; }, t: 0.92, c: 'violet' }
  ];
  A['a08-x02'] = {
    titre: 'Allure locale : les entiers $p$ et $q$',
    repere: { ortho: true, x: [-1.5, 1.5], y: [-1.35, 1.45] },
    objets: [].concat.apply([], CAS.map(function (C, i) {
      return [
        { type: 'param', t: [-C.t, C.t], f: C.f, couleur: C.c, de: i + 1, t0: 0.1, trace: true, m0: 0.1, m1: 0.7, jusqua: i + 2 },
        { type: 'point', en: [0, 0], couleur: 'rouge', de: i + 1, t0: 0, jusqua: i + 2 }
      ];
    })).concat([
      { type: 'vecteur', depuis: [0, 0], vers: [0.7, 0], couleur: 'rouge', nom: 'f^{(p)}', pos: 's', de: 1, t0: 0.6, jusqua: 5 }
    ]),
    lignes: [
      { tex: '$p$ : premier indice avec $f^{(p)}(t_0)\\neq0$ (tangente) ; $q>p$ : premier indice avec $f^{(q)}(t_0)$ non colinéaire à $f^{(p)}(t_0)$', de: 0, t0: 0.15, petit: true, garde: true },
      { tex: '$(t,t^2)$ : $p=1$, $q=2$ : point ordinaire (régulier)', de: 1, t0: 0.6, couleur: 'bleu', garde: true },
      { tex: '$(t,t^3)$ : $p=1$, $q=3$ : inflexion (la courbe traverse sa tangente)', de: 2, t0: 0.6, couleur: 'vert', garde: true },
      { tex: '$(t^2,t^3)$ : $p=2$, $q=3$ : rebroussement de première espèce', de: 3, t0: 0.6, couleur: 'orange', garde: true },
      { tex: '$(t^2,t^4+t^5)$ : $p=2$, $q=4$ : rebroussement de seconde espèce', de: 4, t0: 0.6, couleur: 'violet', garde: true },
      { tex: '$p$ pair : la courbe rebrousse chemin ; $q$ impair : elle traverse sa tangente', de: 5, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Les deux entiers qui décident de l\'allure en $t_0=0$.' },
      { duree: 4, pause: 1.5, texte: 'Cas $p$ impair, $q$ pair.' },
      { duree: 4, pause: 1.5, texte: 'Cas $p$ impair, $q$ impair.' },
      { duree: 4, pause: 1.5, texte: 'Cas $p$ pair, $q$ impair : point stationnaire.' },
      { duree: 4, pause: 1.5, texte: 'Cas $p$ pair, $q$ pair : les deux branches restent du même côté.' },
      { duree: 2.5, texte: 'Règle de parité.' }
    ]
  };

  /* ---------- astroïde ---------- */
  function ast(t) { var c = Math.cos(t), s = Math.sin(t); return [c * c * c, s * s * s]; }
  function tA(u) { return 0.12 + (Math.PI / 2 - 0.24) * u; }
  A['a08-x03'] = {
    titre: 'L\'astroïde',
    repere: { ortho: true, x: [-1.35, 1.35], y: [-1.2, 1.3] },
    objets: [
      { type: 'param', t: [0, Math.PI / 2], f: ast, couleur: 'bleu', de: 1, t0: 0.1, trace: true, m0: 0.1, m1: 0.6 },
      { type: 'param', t: [Math.PI / 2, 2 * Math.PI], f: ast, couleur: 'bleu', epaisseur: 2, de: 2, t0: 0.1, trace: true, m0: 0.1, m1: 0.8 },
      { type: 'point', en: [1, 0], couleur: 'rouge', de: 2, t0: 0.85 }, { type: 'point', en: [0, 1], couleur: 'rouge', de: 2, t0: 0.85 },
      { type: 'point', en: [-1, 0], couleur: 'rouge', de: 2, t0: 0.85 }, { type: 'point', en: [0, -1], couleur: 'rouge', de: 2, t0: 0.85 },
      { type: 'segment', de_pt: function (n, u) { return [Math.cos(tA(u)), 0]; }, vers: function (n, u) { return [0, Math.sin(tA(u))]; }, couleur: 'orange', de: 3, t0: 0 },
      { type: 'point', en: function (n, u) { return ast(tA(u)); }, couleur: 'rouge', nom: 'M', pos: 'ne', de: 3, t0: 0 },
      { type: 'tex', tex: '1', en: function (n, u) { var t = tA(u); return [Math.cos(t) / 2, Math.sin(t) / 2]; }, pos: 'so', couleur: 'orange', de: 3, t0: 0.1 }
    ],
    lignes: [
      { tex: '$f(t)=(\\cos^3t,\\ \\sin^3t)$, $2\\pi$-périodique ; on étudie sur $[0,\\frac\\pi2]$ puis symétries', de: 0, t0: 0.15 },
      { tex: '$f\'(t)=3\\sin t\\cos t\\,(-\\cos t,\\ \\sin t)$', de: 1, t0: 0.1, garde: true },
      { tex: '$t\\mapsto-t$ : symétrie d\'axe $(Ox)$ ; $t\\mapsto\\pi-t$ : d\'axe $(Oy)$', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Points stationnaires en $t=k\\frac\\pi2$ : quatre rebroussements', de: 2, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: 'La tangente est dirigée par $(-\\cos t,\\sin t)$ ; elle coupe les axes en $(\\cos t,0)$ et $(0,\\sin t)$', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: 'Le segment de tangente entre les axes est de longueur constante $1$', de: 3, t0: 0.5, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Réduction du domaine d\'étude.' },
      { duree: 3.5, pause: 1.5, texte: 'Le vecteur vitesse, factorisé.' },
      { duree: 5, pause: 2, texte: 'Par symétries, la courbe complète.' },
      { duree: 8, texte: 'Une propriété remarquable de la tangente (voir l\'enveloppe de l\'échelle).' }
    ]
  };

  /* ---------- cycloïde ---------- */
  function cyc(t) { return [t - Math.sin(t), 1 - Math.cos(t)]; }
  A['a08-x10'] = {
    titre: 'La cycloïde et la longueur d\'une arche',
    repere: { ortho: true, x: [-0.5, 6.8], y: [-0.4, 2.7] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: cyc, couleur: 'bleu', de: 1, t0: 0, trace: true, m0: 0, m1: 1 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t, n, u) { var c = 2 * Math.PI * u; return [c + Math.cos(t), 1 + Math.sin(t)]; }, couleur: 'gris', epaisseur: 1.5, de: 1, t0: 0, jusqua: 2, reste: 0.25 },
      { type: 'segment', de_pt: function (n, u) { return [2 * Math.PI * u, 1]; }, vers: function (n, u) { return cyc(2 * Math.PI * u); }, couleur: 'gris', epaisseur: 1.5, de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return cyc(2 * Math.PI * u); }, couleur: 'rouge', de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'segment', de_pt: [0, 0], vers: [2 * Math.PI, 0], couleur: 'orange', epaisseur: 3, de: 3, t0: 0.4 },
      { type: 'tex', tex: '2\\pi', en: [Math.PI, 0], pos: 's', couleur: 'orange', de: 3, t0: 0.5 },
      { type: 'tex', tex: '8', en: [Math.PI, 2], pos: 'n', couleur: 'bleu', de: 3, t0: 0.5 }
    ],
    lignes: [
      { tex: 'Un point d\'un cercle de rayon $1$ qui roule : $f(t)=(t-\\sin t,\\ 1-\\cos t)$', de: 0, t0: 0.15 },
      { tex: '$f\'(t)=(1-\\cos t,\\ \\sin t)$, $\\ \\|f\'(t)\\|^2=2-2\\cos t=4\\sin^2\\frac t2$', de: 2, t0: 0.1, garde: true },
      { tex: 'Sur $[0,2\\pi]$ : $\\|f\'(t)\\|=2\\sin\\frac t2\\geq0$ (attention à la valeur absolue)', de: 2, t0: 0.4, petit: true, garde: true },
      { tex: '$L=\\int_0^{2\\pi}2\\sin\\frac t2\\,\\mathrm dt=\\left[-4\\cos\\frac t2\\right]_0^{2\\pi}=8$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'L\'arche mesure $8$, plus que le chemin parcouru au sol ($2\\pi$).', de: 3, t0: 0.6, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On suit un point de la roue.' },
      { duree: 9, pause: 1, texte: 'La roue fait un tour complet.' },
      { duree: 4, pause: 3, texte: 'La norme de la vitesse, avec la formule de l\'angle moitié.' },
      { duree: 4, texte: 'La longueur d\'une arche.' }
    ]
  };

  /* ---------- Frenet ---------- */
  function el(t) { return [2 * Math.cos(t), Math.sin(t)]; }
  function Tel(t) { return unit([-2 * Math.sin(t), Math.cos(t)]); }
  function tF(u) { return 0.5 + 1.8 * Math.PI * u; }
  A['a08-x11'] = {
    titre: 'Le repère de Frenet',
    repere: { ortho: true, x: [-2.8, 2.8], y: [-1.7, 1.75] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: el, couleur: 'bleu', de: 0, trace: true },
      { type: 'vecteur', depuis: function (n, u) { return el(tF(u)); }, vers: function (n, u) { return plus(el(tF(u)), Tel(tF(u)), 0.75); }, couleur: 'orange', nom: 'T', pos: 'ne', de: 1, t0: 0 },
      { type: 'vecteur', depuis: function (n, u) { return el(tF(u)); }, vers: function (n, u) { return plus(el(tF(u)), perp(Tel(tF(u))), 0.75); }, couleur: 'vert', nom: 'N', pos: 'ne', de: 1, t0: 0 },
      { type: 'point', en: function (n, u) { return el(tF(u)); }, couleur: 'rouge', nom: 'M', pos: 'so', de: 1, t0: 0 }
    ],
    lignes: [
      { tex: '$f(t)=(2\\cos t,\\ \\sin t)$, point régulier', de: 0, t0: 0.4 },
      { tex: '$T=\\frac{f\'(t)}{\\|f\'(t)\\|}$ (unitaire tangent), $\\ N$ : $T$ tourné de $+\\frac\\pi2$', de: 1, t0: 0.1, couleur: 'orange', garde: true },
      { tex: '$(T,N)$ est une base orthonormée directe, qui tourne avec le point.', de: 1, t0: 0.4, petit: true, garde: true },
      { tex: 'Abscisse curviligne : $\\frac{\\mathrm ds}{\\mathrm dt}=\\|f\'(t)\\|$', de: 2, t0: 0.1, garde: true },
      { tex: '$\\frac{\\mathrm dT}{\\mathrm ds}=\\gamma N$, $\\ \\frac{\\mathrm dN}{\\mathrm ds}=-\\gamma T$ ($\\gamma$ : courbure)', de: 2, t0: 0.45, encadre: true, petit: true, garde: true },
      { tex: '$N$ pointe vers l\'intérieur quand $\\gamma>0$ (la courbe tourne vers la gauche).', de: 2, t0: 0.75, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Une ellipse parcourue dans le sens direct.' },
      { duree: 10, pause: 1.5, texte: 'Le repère mobile $(M,T,N)$.' },
      { duree: 4, texte: 'Les formules de Frenet.' }
    ]
  };

  /* ---------- courbure (parabole) et développée ---------- */
  function par(t) { return [t, t * t / 2]; }
  function Rpar(t) { return Math.pow(1 + t * t, 1.5); }
  function Npar(t) { return unit([-t, 1]); }
  function Cpar(t) { return [-t * t * t, 1 + 1.5 * t * t]; }
  function tC(u) { return -0.85 + 1.7 * u; }
  A['a08-x12'] = {
    titre: 'Courbure par le repère de Frenet',
    repere: { ortho: true, x: [-3, 3], y: [-0.5, 3.6] },
    objets: [
      { type: 'courbe', f: function (x) { return x * x / 2; }, de_x: -2.6, a_x: 2.6, couleur: 'bleu', de: 0, trace: true },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t, n, u) { var p = tC(u), C = Cpar(p), R = Rpar(p); return [C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]; }, couleur: 'rouge', epaisseur: 1.6, de: 3, t0: 0 },
      { type: 'segment', de_pt: function (n, u) { return par(tC(u)); }, vers: function (n, u) { return Cpar(tC(u)); }, couleur: 'rouge', epaisseur: 1.3, pointille: '4 4', de: 3, t0: 0 },
      { type: 'point', en: function (n, u) { return Cpar(tC(u)); }, couleur: 'rouge', nom: 'C', pos: 'e', de: 3, t0: 0 },
      { type: 'vecteur', depuis: function (n, u) { return par(tC(u)); }, vers: function (n, u) { var t = tC(u); return plus(par(t), unit([1, t]), 0.8); }, couleur: 'orange', nom: 'T', pos: 'se', de: 3, t0: 0 },
      { type: 'vecteur', depuis: function (n, u) { return par(tC(u)); }, vers: function (n, u) { var t = tC(u); return plus(par(t), Npar(t), 0.8); }, couleur: 'vert', nom: 'N', pos: 'no', de: 3, t0: 0 },
      { type: 'point', en: function (n, u) { return par(tC(u)); }, couleur: 'encre', nom: 'M', pos: 's', de: 3, t0: 0 }
    ],
    lignes: [
      { tex: '$f(t)=(t,\\frac{t^2}2)$ : $f\'(t)=(1,t)$, $\\ \\frac{\\mathrm ds}{\\mathrm dt}=\\sqrt{1+t^2}$', de: 0, t0: 0.4 },
      { tex: '$T=\\frac{(1,t)}{\\sqrt{1+t^2}}$, $\\ N=\\frac{(-t,1)}{\\sqrt{1+t^2}}$', de: 1, t0: 0.1, garde: true },
      { tex: '$\\frac{\\mathrm dT}{\\mathrm dt}=\\frac{(-t,1)}{(1+t^2)^{3/2}}=\\frac{1}{1+t^2}\\,N$', de: 1, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '$\\frac{\\mathrm dT}{\\mathrm ds}=\\frac{\\mathrm dT/\\mathrm dt}{\\mathrm ds/\\mathrm dt}=\\frac{1}{(1+t^2)^{3/2}}N$, donc $\\gamma=\\frac1{(1+t^2)^{3/2}}$', de: 2, t0: 0.1, garde: true },
      { tex: 'Rayon $R=\\frac1\\gamma$, centre de courbure $C=M+RN$ : cercle osculateur', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Courbure maximale au sommet ($\\gamma=1$), puis le cercle grossit.', de: 3, t0: 0.6, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'La vitesse et sa norme.' },
      { duree: 4, pause: 3, texte: 'On dérive $T$ par rapport à $t$, on reconnaît $N$.' },
      { duree: 3, pause: 3, texte: 'Règle de dérivation composée : on divise par $\\frac{\\mathrm ds}{\\mathrm dt}$.' },
      { duree: 9, texte: 'Le cercle osculateur suit le point.' }
    ]
  };

  var NORM = [];
  for (var k = 0; k <= 16; k++) (function (t, k) {
    NORM.push({ type: 'droite', par: par(t), dir: Npar(t), longueur: 4, couleur: 'gris', epaisseur: 1, de: 2, t0: 0.05 + 0.6 * k / 16, t1: 0.1 + 0.6 * k / 16 });
  })(-1.2 + 2.4 * k / 16, k);
  A['a08-x14'] = {
    titre: 'Développée de la parabole',
    repere: { ortho: true, x: [-2.3, 2.3], y: [-0.4, 2.9] },
    objets: [
      { type: 'courbe', f: function (x) { return x * x / 2; }, de_x: -2.3, a_x: 2.3, couleur: 'bleu', de: 0, trace: true }
    ].concat(NORM).concat([
      { type: 'param', t: [-1.2, 1.2], f: Cpar, couleur: 'rouge', de: 2, t0: 0.65, trace: true, m0: 0.65, m1: 1 },
      { type: 'segment', de_pt: function (n, u) { return par(tC(u)); }, vers: function (n, u) { return Cpar(tC(u)); }, couleur: 'vert', epaisseur: 2, de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return Cpar(tC(u)); }, couleur: 'rouge', nom: 'C', pos: 'e', de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return par(tC(u)); }, couleur: 'encre', nom: 'M', pos: 'se', de: 1, t0: 0, jusqua: 2, reste: 0 }
    ]),
    lignes: [
      { tex: '$M=(t,\\frac{t^2}2)$, $\\ R=(1+t^2)^{3/2}$, $\\ N=\\frac{(-t,1)}{\\sqrt{1+t^2}}$ (exercice sur la courbure)', de: 0, t0: 0.3, petit: true },
      { tex: '$C=M+RN=(t,\\tfrac{t^2}2)+(1+t^2)(-t,1)=(-t^3,\\ 1+\\tfrac32t^2)$', de: 1, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'La développée est le lieu des centres de courbure ; c\'est aussi l\'enveloppe des normales', de: 2, t0: 0.7, encadre: true, petit: true, garde: true },
      { tex: 'Ici : $x^2=\\frac{8}{27}(y-1)^3$, avec un rebroussement en $(0,1)$ (centre de courbure du sommet).', de: 3, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'On reprend la parabole et son repère de Frenet.' },
      { duree: 7, pause: 2, texte: 'Le centre de courbure, quand $M$ parcourt la parabole.' },
      { duree: 7, pause: 2.5, texte: 'Les normales successives dessinent la développée.' },
      { duree: 2.5, texte: 'Équation cartésienne.' }
    ]
  };

  /* ---------- enveloppe : l'échelle ---------- */
  var ECH = [];
  for (var j = 0; j <= 18; j++) (function (t, j) {
    ECH.push({ type: 'segment', de_pt: [Math.cos(t), 0], vers: [0, Math.sin(t)], couleur: 'gris', epaisseur: 1, de: 1, t0: 0.05 + 0.85 * j / 18, t1: 0.08 + 0.85 * j / 18 });
  })(0.06 + (Math.PI / 2 - 0.12) * j / 18, j);
  function tE(u) { return 0.1 + (Math.PI / 2 - 0.2) * u; }
  A['a08-x13'] = {
    titre: 'Enveloppe : l\'échelle qui glisse',
    repere: { ortho: true, x: [-0.25, 1.3], y: [-0.2, 1.2] },
    objets: ECH.concat([
      { type: 'segment', de_pt: function (n, u) { return [Math.cos(tE(u)), 0]; }, vers: function (n, u) { return [0, Math.sin(tE(u))]; }, couleur: 'orange', epaisseur: 3, de: 1, t0: 0 },
      { type: 'point', en: function (n, u) { return [Math.cos(tE(u)), 0]; }, couleur: 'orange', nom: 'A(t)', pos: 's', de: 1, t0: 0 },
      { type: 'param', t: [0, Math.PI / 2], f: ast, couleur: 'rouge', de: 3, t0: 0.1, trace: true, m0: 0.1, m1: 0.6 },
      { type: 'point', en: function (n, u) { return ast(tE(u)); }, couleur: 'rouge', nom: 'M', pos: 'ne', de: 3, t0: 0.6 }
    ]),
    lignes: [
      { tex: '$D_t$ passe par $A(t)=(\\cos t,0)$, dirigée par $u(t)=(-\\cos t,\\sin t)$ : une échelle de longueur $1$', de: 0, t0: 0.1, petit: true, garde: true },
      { tex: 'Point de contact $M=A(t)+\\lambda(t)u(t)$, avec $\\det\\left(\\frac{\\mathrm dM}{\\mathrm dt},u\\right)=0$', de: 2, t0: 0.1, garde: true },
      { tex: '$\\frac{\\mathrm dM}{\\mathrm dt}=A\'+\\lambda u\'+\\lambda\'u$ : le terme $\\lambda\'u$ disparaît du déterminant', de: 2, t0: 0.4, petit: true, garde: true },
      { tex: '$\\det(A\'+\\lambda u\',u)=\\begin{vmatrix}(\\lambda-1)\\sin t&-\\cos t\\\\\\lambda\\cos t&\\sin t\\end{vmatrix}=\\lambda-\\sin^2t$', de: 2, t0: 0.65, couleur: 'bleu', garde: true },
      { tex: '$\\lambda=\\sin^2t$ : $M=(\\cos t-\\sin^2t\\cos t,\\ \\sin^3t)=(\\cos^3t,\\ \\sin^3t)$', de: 3, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'L\'enveloppe de l\'échelle est l\'astroïde', de: 3, t0: 0.6, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une échelle de longueur $1$ glisse le long d\'un mur.' },
      { duree: 8, pause: 1.5, texte: 'Les positions successives semblent tangentes à une courbe.' },
      { duree: 6, pause: 3, texte: 'Méthode : le point de contact annule le déterminant.' },
      { duree: 5, texte: 'On reconnaît l\'astroïde.' }
    ]
  };

  /* ---------- f(x,y)=0 et gradient ---------- */
  function grad(p) { return [p[0] / 2, 2 * p[1]]; }
  function tG(u) { return 0.4 + 1.8 * Math.PI * u; }
  var P0 = [Math.SQRT2, Math.SQRT1_2];
  A['a08-x15'] = {
    titre: 'Courbe $f(x,y)=0$ : le gradient est normal',
    repere: { ortho: true, x: [-2.8, 2.8], y: [-1.6, 1.85] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: el, couleur: 'bleu', de: 0, trace: true },
      { type: 'droite', par: function (n, u) { return el(tG(u)); }, dir: function (n, u) { return unit(perp(grad(el(tG(u))))); }, longueur: 5, couleur: 'grisclair', epaisseur: 1.4, pointille: '5 4', de: 1, t0: 0, jusqua: 2 },
      { type: 'vecteur', depuis: function (n, u) { return el(tG(u)); }, vers: function (n, u) { var p = el(tG(u)); return plus(p, grad(p), 0.45); }, couleur: 'violet', nom: '\\nabla f', pos: 'ne', de: 1, t0: 0, jusqua: 2 },
      { type: 'point', en: function (n, u) { return el(tG(u)); }, couleur: 'rouge', de: 1, t0: 0, jusqua: 2 },
      { type: 'point', en: P0, couleur: 'rouge', nom: '(\\sqrt2,\\frac{\\sqrt2}2)', pos: 'so', de: 2, t0: 0.1 },
      { type: 'vecteur', depuis: P0, vers: plus(P0, grad(P0), 0.45), couleur: 'violet', nom: '\\nabla f', pos: 'e', de: 2, t0: 0.2 },
      { type: 'droite', par: P0, dir: unit([2, -1]), longueur: 5, couleur: 'rouge', epaisseur: 1.8, de: 2, t0: 0.45 }
    ],
    lignes: [
      { tex: '$f(x,y)=\\frac{x^2}4+y^2-1$ ; $\\ \\nabla f(x,y)=\\left(\\frac x2,\\ 2y\\right)$', de: 0, t0: 0.4 },
      { tex: 'Point régulier si $\\nabla f\\neq0$ ; le gradient y est normal à la courbe.', de: 1, t0: 0.1, couleur: 'violet', garde: true },
      { tex: 'En $(\\sqrt2,\\frac{\\sqrt2}2)$ : $\\nabla f=(\\frac{\\sqrt2}2,\\sqrt2)$, tangente $x+2y=2\\sqrt2$', de: 2, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: 'Tangente en $(a,b)$ : $\\partial_xf(a,b)(x-a)+\\partial_yf(a,b)(y-b)=0$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'Une ellipse donnée par une équation cartésienne.' },
      { duree: 9, pause: 1.5, texte: 'Le gradient est orthogonal à la tangente en chaque point.' },
      { duree: 3.5, pause: 2.5, texte: 'Un calcul de tangente.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };
})();
