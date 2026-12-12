/* Chapitre 12 : coniques. */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function add(a, b, k) { k = k === undefined ? 1 : k; return a.map(function (x, i) { return x + k * b[i]; }); }
  function mul(k, a) { return a.map(function (x) { return k * x; }); }
  function lerp(a, b, u) { return add(a, add(b, a, -1), u); }
  function unit(v) { var r = Math.hypot(v[0], v[1]); return [v[0] / r, v[1] / r]; }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function f2(x) { return x.toFixed(2).replace('.', '{,}'); }

  /* Point d'une conique de foyer O, directrice x = d, excentricité e (paramétrage interne, angle th). */
  function conique(e, d, th) { var r = e * d / (1 + e * Math.cos(th)); return [r * Math.cos(th), r * Math.sin(th)]; }
  function thMax(e) { return e < 1 ? Math.PI : Math.acos(-1 / e) - 0.09; }

  /* ---------- foyer-directrice ---------- */
  var E1 = 0.6, D1 = 2;
  function th1(u) { return -Math.PI + 0.02 + (2 * Math.PI - 0.04) * u; }
  function M1(u) { return conique(E1, D1, th1(u)); }
  A['a12-x01'] = {
    titre: 'Définition par foyer et directrice',
    repere: { ortho: true, x: [-3.4, 2.6], y: [-1.9, 2] },
    objets: [
      { type: 'droite', par: [D1, 0], dir: [0, 1], longueur: 3, couleur: 'violet', epaisseur: 2, nom: '\\mathcal D', posNom: [D1, 1.7], pos: 'e', de: 0 },
      { type: 'point', en: [0, 0], couleur: 'rouge', nom: 'F', pos: 'so', de: 0 },
      { type: 'param', t: [-Math.PI, Math.PI], f: function (t) { return conique(E1, D1, t); }, couleur: 'bleu', de: 1, t0: 0, trace: true, m0: 0, m1: 1, points: 240 },
      { type: 'segment', de_pt: [0, 0], vers: function (n, u) { return M1(u); }, couleur: 'rouge', epaisseur: 2, de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'segment', de_pt: function (n, u) { return M1(u); }, vers: function (n, u) { return [D1, M1(u)[1]]; }, couleur: 'violet', epaisseur: 2, pointille: '5 4', de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return M1(u); }, couleur: 'encre', nom: 'M', pos: 'n', de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return [D1, M1(u)[1]]; }, couleur: 'violet', nom: 'H', pos: 'e', de: 1, t0: 0, jusqua: 2, reste: 0 }
    ],
    mesure: function (n, s) { return s === 1 ? '$MF=e\\cdot MH$ avec $e=0{,}6$' : ''; },
    lignes: [
      { tex: 'Foyer $F$, directrice $\\mathcal D$, excentricité $e>0$ : $\\ MF=e\\cdot d(M,\\mathcal D)=e\\cdot MH$', de: 0, t0: 0.2 },
      { tex: '$e<1$ : ellipse ; $e=1$ : parabole ; $e>1$ : hyperbole', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Avec $F=O$ et $\\mathcal D:x=d$ : $\\ x^2+y^2=e^2(d-x)^2$, on développe puis on met sous forme canonique.', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Ici ($e=0{,}6$, $d=2$) : ellipse de demi-axes $a=\\frac{ed}{1-e^2}=1{,}875$ et $b=a\\sqrt{1-e^2}=1{,}5$', de: 2, t0: 0.45, petit: true, garde: true },
      { tex: 'Ellipse et hyperbole : $e=\\frac ca$, directrices à distance $\\frac ae$ du centre', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un point, une droite, un rapport de distances.' },
      { duree: 10, pause: 1.5, texte: 'Le point $M$ décrit la courbe : $MF$ vaut toujours $0{,}6$ fois $MH$.' },
      { duree: 4, pause: 2.5, texte: 'L\'équation cartésienne.' },
      { duree: 2.5, texte: 'Les relations entre $a$, $c$, $e$.' }
    ]
  };

  /* ---------- définition bifocale ---------- */
  var a2 = 2, c2 = 1.2, b2 = Math.sqrt(a2 * a2 - c2 * c2), ah = 1, ch = 1.6, bh = Math.sqrt(ch * ch - ah * ah);
  function Me(u) { var t = 0.3 + 2 * Math.PI * u; return [a2 * Math.cos(t), b2 * Math.sin(t)]; }
  function Mh(u) { var t = -1.5 + 3 * u; return [ah * Math.cosh(t), bh * Math.sinh(t)]; }
  A['a12-x02'] = {
    titre: 'Définition bifocale : le jardinier',
    repere: { ortho: true, x: [-2.8, 2.8], y: [-2.2, 2.3] },
    objets: [
      { type: 'point', en: [-c2, 0], couleur: 'rouge', nom: 'F\'', pos: 's', de: 0, jusqua: 3, reste: 0 },
      { type: 'point', en: [c2, 0], couleur: 'rouge', nom: 'F', pos: 's', de: 0, jusqua: 3, reste: 0 },
      { type: 'param', t: [0.3, 0.3 + 2 * Math.PI], f: function (t) { return [a2 * Math.cos(t), b2 * Math.sin(t)]; }, couleur: 'bleu', de: 1, t0: 0, trace: true, m0: 0, m1: 1, jusqua: 3, reste: 0.25 },
      { type: 'segment', de_pt: [-c2, 0], vers: function (n, u) { return Me(u); }, couleur: 'orange', epaisseur: 2, de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'segment', de_pt: [c2, 0], vers: function (n, u) { return Me(u); }, couleur: 'orange', epaisseur: 2, de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return Me(u); }, couleur: 'encre', nom: 'M', pos: 'ne', de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: [-ch, 0], couleur: 'rouge', nom: 'F\'', pos: 's', de: 3, t0: 0 },
      { type: 'point', en: [ch, 0], couleur: 'rouge', nom: 'F', pos: 's', de: 3, t0: 0 },
      { type: 'param', t: [-1.5, 1.5], f: function (t) { return [ah * Math.cosh(t), bh * Math.sinh(t)]; }, couleur: 'vert', de: 3, t0: 0, trace: true, m0: 0, m1: 1 },
      { type: 'param', t: [-1.5, 1.5], f: function (t) { return [-ah * Math.cosh(t), bh * Math.sinh(t)]; }, couleur: 'vert', de: 3, t0: 0.9 },
      { type: 'segment', de_pt: [-ch, 0], vers: function (n, u) { return Mh(u); }, couleur: 'orange', epaisseur: 2, de: 3, t0: 0, jusqua: 4, reste: 0 },
      { type: 'segment', de_pt: [ch, 0], vers: function (n, u) { return Mh(u); }, couleur: 'orange', epaisseur: 2, de: 3, t0: 0, jusqua: 4, reste: 0 },
      { type: 'point', en: function (n, u) { return Mh(u); }, couleur: 'encre', nom: 'M', pos: 'e', de: 3, t0: 0, jusqua: 4, reste: 0 }
    ],
    mesure: function (n, s) { return s === 1 ? '$MF+MF\'=2a=4$ : la ficelle garde sa longueur' : s === 3 ? '$|MF-MF\'|=2a=2$' : ''; },
    lignes: [
      { tex: 'Deux foyers $F$, $F\'$ distants de $2c$', de: 0, t0: 0.2 },
      { tex: 'Ellipse : $MF+MF\'=2a$ ($a>c$) ; $\\ b^2=a^2-c^2$', de: 1, t0: 0.4, couleur: 'bleu', garde: true },
      { tex: 'Équation réduite $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ ; ici $a=2$, $c=1{,}2$, $b=1{,}6$', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Hyperbole : $|MF-MF\'|=2a$ ($a<c$) ; $\\ b^2=c^2-a^2$, $\\ \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$', de: 3, t0: 0.4, couleur: 'vert', garde: true },
      { tex: 'Ellipse : $c^2=a^2-b^2$ ; hyperbole : $c^2=a^2+b^2$ ; dans les deux cas $e=\\frac ca$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Deux points fixes.' },
      { duree: 9, pause: 1.5, texte: 'Le jardinier tend une ficelle attachée aux deux piquets.' },
      { duree: 2.5, pause: 2, texte: 'L\'équation réduite.' },
      { duree: 7, pause: 2, texte: 'Avec une différence de distances : l\'hyperbole.' },
      { duree: 2.5, texte: 'Les relations à connaître.' }
    ]
  };

  /* ---------- réduction de x^2 + xy + y^2 = 1 ---------- */
  var U = [Math.SQRT1_2, Math.SQRT1_2], V = [-Math.SQRT1_2, Math.SQRT1_2];
  A['a12-x03'] = {
    titre: 'Réduire $x^2+xy+y^2=1$',
    repere: { ortho: true, x: [-1.9, 1.9], y: [-1.5, 1.6] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return add(mul(Math.sqrt(2 / 3) * Math.cos(t), U), mul(Math.SQRT2 * Math.sin(t), V)); }, couleur: 'bleu', de: 0, trace: true },
      { type: 'droite', dir: U, longueur: 2.1, couleur: 'violet', epaisseur: 1.6, pointille: '6 4', nom: 'X', posNom: mul(1.95, U), pos: 'ne', de: 2, t0: 0.2 },
      { type: 'droite', dir: V, longueur: 2.1, couleur: 'violet', epaisseur: 1.6, pointille: '6 4', nom: 'Y', posNom: mul(1.95, V), pos: 'no', de: 2, t0: 0.3 },
      { type: 'vecteur', vers: U, couleur: 'violet', epaisseur: 2.6, nom: 'u', pos: 'se', de: 2, t0: 0.4 },
      { type: 'vecteur', vers: V, couleur: 'violet', epaisseur: 2.6, nom: 'v', pos: 'so', de: 2, t0: 0.4 },
      { type: 'segment', de_pt: [0, 0], vers: mul(Math.SQRT2, V), couleur: 'rouge', epaisseur: 2.4, de: 3, t0: 0.2 },
      { type: 'segment', de_pt: [0, 0], vers: mul(Math.sqrt(2 / 3), U), couleur: 'orange', epaisseur: 2.4, de: 3, t0: 0.2 }
    ],
    lignes: [
      { tex: '$x^2+xy+y^2=\\begin{pmatrix}x&y\\end{pmatrix}S\\begin{pmatrix}x\\\\y\\end{pmatrix}$, $\\ S=\\begin{pmatrix}1&\\frac12\\\\\\frac12&1\\end{pmatrix}$', de: 0, t0: 0.4 },
      { tex: '$S$ symétrique réelle : valeurs propres $\\frac32$ (vecteur $u=\\frac{(1,1)}{\\sqrt2}$) et $\\frac12$ (vecteur $v=\\frac{(-1,1)}{\\sqrt2}$)', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Dans la base orthonormée $(u,v)$ : $\\frac32X^2+\\frac12Y^2=1$ (le terme en $XY$ a disparu)', de: 2, t0: 0.5, couleur: 'violet', garde: true },
      { tex: 'Ellipse de demi-axes $\\sqrt{\\frac23}$ selon $u$ et $\\sqrt2$ selon $v$', de: 3, t0: 0.4, couleur: 'rouge', garde: true },
      { tex: 'Méthode : matrice symétrique, base orthonormée de vecteurs propres, équation sans terme rectangle', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'Une conique inclinée : le terme $xy$.' },
      { duree: 3, pause: 2.5, texte: 'Diagonaliser la matrice symétrique (théorème spectral).' },
      { duree: 3, pause: 2.5, texte: 'On change de repère orthonormé.' },
      { duree: 3, pause: 2, texte: 'On lit les demi-axes.' },
      { duree: 2.5, texte: 'La méthode.' }
    ]
  };

  /* ---------- propriété optique de la parabole ---------- */
  var XS = [-2.5, -1.6, -0.8, 0.8, 1.6, 2.5], o4 = [
    { type: 'courbe', f: function (x) { return x * x / 4; }, de_x: -3.2, a_x: 3.2, couleur: 'bleu', de: 0, trace: true },
    { type: 'point', en: [0, 1], couleur: 'rouge', nom: 'F', pos: 'e', de: 0, t0: 0.5 },
    { type: 'droite', par: [0, -1], dir: [1, 0], longueur: 5, couleur: 'violet', epaisseur: 1.6, nom: '\\mathcal D', posNom: [2.8, -1], pos: 'n', de: 0, t0: 0.6 }
  ];
  XS.forEach(function (x, k) {
    var P = [x, x * x / 4], H = [x, 3.5];
    o4.push({ type: 'param', t: [0, 1], f: function (t) { return lerp(H, P, t); }, couleur: 'orange', epaisseur: 1.6, de: 1, t0: 0.1 * k, t1: 0.1 * k + 0.05, trace: true, m0: 0.1 * k, m1: 0.1 * k + 0.35 });
    o4.push({ type: 'param', t: [0, 1], f: function (t) { return lerp(P, [0, 1], t); }, couleur: 'orange', epaisseur: 1.6, de: 2, t0: 0.08 * k, t1: 0.08 * k + 0.05, trace: true, m0: 0.08 * k, m1: 0.08 * k + 0.4 });
  });
  var P0 = [1.6, 0.64], H0 = [1.6, -1];
  o4.push({ type: 'segment', de_pt: P0, vers: H0, couleur: 'violet', epaisseur: 1.6, pointille: '4 4', de: 3, t0: 0.1 });
  o4.push({ type: 'point', en: H0, couleur: 'violet', nom: 'H', pos: 's', de: 3, t0: 0.1 });
  o4.push({ type: 'segment', de_pt: [0, 1], vers: H0, couleur: 'gris', epaisseur: 1.4, de: 3, t0: 0.3 });
  o4.push({ type: 'droite', par: P0, dir: unit([1, 0.8]), longueur: 2.2, couleur: 'rouge', epaisseur: 2, de: 3, t0: 0.5 });
  o4.push({ type: 'point', en: P0, couleur: 'encre', nom: 'P', pos: 'se', de: 3, t0: 0.1 });
  A['a12-x04'] = {
    titre: 'Propriété optique de la parabole',
    repere: { ortho: true, x: [-3.2, 3.2], y: [-1.5, 3.6] },
    objets: o4,
    lignes: [
      { tex: 'Parabole $y=\\frac{x^2}4$ : foyer $F=(0,1)$, directrice $y=-1$', de: 0, t0: 0.3 },
      { tex: 'Des rayons parallèles à l\'axe arrivent sur la parabole…', de: 1, t0: 0.3, petit: true },
      { tex: '…et sont tous réfléchis vers le foyer (antenne, phare, four solaire).', de: 2, t0: 0.4, couleur: 'orange', petit: true, garde: true },
      { tex: 'Pourquoi : $PF=PH$, donc la tangente en $P$ est la médiatrice de $[FH]$ ; elle est bissectrice de l\'angle $\\widehat{FPH}$', de: 3, t0: 0.6, petit: true, garde: true },
      { tex: 'La tangente fait des angles égaux avec le rayon incident et avec $PF$ : réflexion vers $F$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Vérification : en $P=(x_0,\\frac{x_0^2}4)$, la tangente $y=\\frac{x_0}2x-\\frac{x_0^2}4$ passe par le milieu $(\\frac{x_0}2,0)$ de $[FH]$ et est orthogonale à $\\overrightarrow{FH}=(x_0,-2)$.', de: 4, t0: 0.4, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Une parabole, son foyer, sa directrice.' },
      { duree: 5, pause: 1, texte: 'Des rayons verticaux.' },
      { duree: 5, pause: 2, texte: 'Tous les rayons réfléchis passent par $F$.' },
      { duree: 4, pause: 3, texte: 'L\'explication, avec la définition foyer-directrice.' },
      { duree: 3, texte: 'À retenir.' }
    ]
  };

  /* ---------- hyperbole et asymptotes ---------- */
  function Hp(t) { return [2 * Math.cosh(t), Math.sinh(t)]; }
  function tH(u) { return 0.2 + 1.55 * u; }
  A['a12-x05'] = {
    titre: 'Hyperbole : paramétrage et asymptotes',
    repere: { ortho: true, x: [-6.6, 6.6], y: [-3.3, 3.4] },
    objets: [
      { type: 'param', t: [-1.8, 1.8], f: Hp, couleur: 'bleu', de: 0, trace: true },
      { type: 'param', t: [-1.8, 1.8], f: function (t) { return [-2 * Math.cosh(t), Math.sinh(t)]; }, couleur: 'bleu', de: 0, t0: 0.5 },
      { type: 'droite', dir: unit([2, 1]), longueur: 8, couleur: 'rouge', epaisseur: 1.6, pointille: '6 4', de: 2, t0: 0.1 },
      { type: 'droite', dir: unit([2, -1]), longueur: 8, couleur: 'rouge', epaisseur: 1.6, pointille: '6 4', de: 2, t0: 0.2 },
      { type: 'tex', tex: 'y=\\frac x2', en: [5.2, 2.6], pos: 'no', couleur: 'rouge', de: 2, t0: 0.3 },
      { type: 'segment', de_pt: function (n, u) { return Hp(tH(u)); }, vers: function (n, u) { var p = Hp(tH(u)); return [p[0], p[0] / 2]; }, couleur: 'vert', epaisseur: 2.4, de: 3, t0: 0 },
      { type: 'point', en: function (n, u) { return Hp(tH(u)); }, couleur: 'encre', nom: 'M', pos: 'se', de: 3, t0: 0 },
      { type: 'polygone', sommets: [[2, 1], [-2, 1], [-2, -1], [2, -1]], couleur: 'gris', epaisseur: 1.2, pointille: '3 4', de: 2, t0: 0.4 }
    ],
    lignes: [
      { tex: '$\\frac{x^2}{4}-y^2=1$ ($a=2$, $b=1$) ; $\\ \\operatorname{ch}^2t-\\operatorname{sh}^2t=1$ donne la branche droite $(2\\operatorname{ch}t,\\ \\operatorname{sh}t)$', de: 0, t0: 0.3, petit: true },
      { tex: 'La branche gauche : $(-2\\operatorname{ch}t,\\ \\operatorname{sh}t)$.', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Asymptotes $y=\\pm\\frac bax$ : on remplace $1$ par $0$, $\\ \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=0$', de: 2, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: '$\\frac x2-\\operatorname{sh}t=\\operatorname{ch}t-\\operatorname{sh}t=e^{-t}\\underset{t\\to+\\infty}{\\longrightarrow}0$', de: 3, t0: 0.3, couleur: 'vert', garde: true },
      { tex: 'Le rectangle de côtés $2a$, $2b$ centré en $O$ a pour diagonales les asymptotes', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'Le paramétrage hyperbolique.' },
      { duree: 2, pause: 1, texte: 'Deux branches.' },
      { duree: 3, pause: 2, texte: 'Les asymptotes.' },
      { duree: 7, pause: 1.5, texte: 'L\'écart vertical à l\'asymptote tend vers $0$.' },
      { duree: 2.5, texte: 'Pour tracer vite.' }
    ]
  };

  /* ---------- ellipse par deux cercles ---------- */
  function tE(u) { return 0.5 + 2 * Math.PI * u; }
  A['a12-x06'] = {
    titre: 'Paramétrer l\'ellipse : les deux cercles',
    repere: { ortho: true, x: [-2.4, 2.4], y: [-2.2, 2.3] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [2 * Math.cos(t), 2 * Math.sin(t)]; }, couleur: 'grisclair', epaisseur: 1.4, de: 0 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [Math.cos(t), Math.sin(t)]; }, couleur: 'grisclair', epaisseur: 1.4, de: 0 },
      { type: 'segment', de_pt: [0, 0], vers: function (n, u) { var t = tE(u); return [2 * Math.cos(t), 2 * Math.sin(t)]; }, couleur: 'gris', epaisseur: 1.4, de: 1, t0: 0 },
      { type: 'point', en: function (n, u) { var t = tE(u); return [2 * Math.cos(t), 2 * Math.sin(t)]; }, couleur: 'orange', nom: 'P', pos: 'ne', de: 1, t0: 0 },
      { type: 'point', en: function (n, u) { var t = tE(u); return [Math.cos(t), Math.sin(t)]; }, couleur: 'vert', nom: 'Q', pos: 'so', de: 1, t0: 0 },
      { type: 'segment', de_pt: function (n, u) { var t = tE(u); return [2 * Math.cos(t), 2 * Math.sin(t)]; }, vers: function (n, u) { var t = tE(u); return [2 * Math.cos(t), Math.sin(t)]; }, couleur: 'orange', pointille: '4 4', epaisseur: 1.5, de: 1, t0: 0 },
      { type: 'segment', de_pt: function (n, u) { var t = tE(u); return [Math.cos(t), Math.sin(t)]; }, vers: function (n, u) { var t = tE(u); return [2 * Math.cos(t), Math.sin(t)]; }, couleur: 'vert', pointille: '4 4', epaisseur: 1.5, de: 1, t0: 0 },
      { type: 'param', t: [0.5, 0.5 + 2 * Math.PI], f: function (t) { return [2 * Math.cos(t), Math.sin(t)]; }, couleur: 'bleu', de: 1, t0: 0, trace: true, m0: 0, m1: 1 },
      { type: 'point', en: function (n, u) { var t = tE(u); return [2 * Math.cos(t), Math.sin(t)]; }, couleur: 'rouge', nom: 'M', pos: 'ne', de: 1, t0: 0 }
    ],
    lignes: [
      { tex: 'Ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ : $(a\\cos t,\\ b\\sin t)$, $t\\in[0,2\\pi]$', de: 0, t0: 0.2 },
      { tex: '$M$ a l\'abscisse de $P$ (cercle de rayon $a$) et l\'ordonnée de $Q$ (cercle de rayon $b$), sur le même rayon.', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: '$t$ n\'est pas l\'angle polaire de $M$ : c\'est celui de $P$ et $Q$.', de: 2, t0: 0.1, couleur: 'rouge', petit: true, garde: true },
      { tex: 'L\'ellipse est l\'image du cercle de rayon $a$ par $(x,y)\\mapsto\\left(x,\\frac bay\\right)$ : aire $\\pi ab$', de: 2, t0: 0.4, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Le paramétrage usuel.' },
      { duree: 10, pause: 1.5, texte: 'La construction : deux cercles concentriques.' },
      { duree: 3.5, texte: 'Deux remarques.' }
    ]
  };

  /* ---------- tangente par dédoublement ---------- */
  function El(t) { return [2 * Math.cos(t), Math.sin(t)]; }
  function tT(u) { return 0.3 + 1.8 * Math.PI * u; }
  var M7 = [1, Math.sqrt(3) / 2];
  A['a12-x07'] = {
    titre: 'Tangente à une conique : le dédoublement',
    repere: { ortho: true, x: [-2.8, 2.8], y: [-1.6, 1.9] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: El, couleur: 'bleu', de: 0, trace: true },
      { type: 'droite', par: function (n, u) { return El(tT(u)); }, dir: function (n, u) { var t = tT(u); return unit([-2 * Math.sin(t), Math.cos(t)]); }, longueur: 4, couleur: 'rouge', epaisseur: 1.8, de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: function (n, u) { return El(tT(u)); }, couleur: 'encre', nom: 'M_0', pos: 'ne', de: 1, t0: 0, jusqua: 2, reste: 0 },
      { type: 'point', en: M7, couleur: 'encre', nom: 'M_0', pos: 'so', de: 2, t0: 0.1 },
      { type: 'droite', par: M7, dir: unit([2 * Math.sqrt(3), -1]), longueur: 4, couleur: 'rouge', epaisseur: 2, de: 2, t0: 0.4 }
    ],
    lignes: [
      { tex: '$\\frac{x^2}4+y^2=1$ ; tangente en $M_0(x_0,y_0)$ :', de: 0, t0: 0.3 },
      { tex: '$\\frac{xx_0}4+yy_0=1$ : on « dédouble » $x^2\\to xx_0$, $y^2\\to yy_0$', de: 1, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'Justification : le gradient $\\left(\\frac{x_0}2,2y_0\\right)$ est normal en $M_0$, et $M_0$ vérifie l\'équation.', de: 1, t0: 0.5, petit: true, garde: true },
      { tex: 'En $M_0=(1,\\frac{\\sqrt3}2)$ : $\\frac x4+\\frac{\\sqrt3}2y=1$', de: 2, t0: 0.3, garde: true },
      { tex: 'Même règle pour $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ et $y^2=2px$ ($y^2\\to yy_0$, $2x\\to x+x_0$)', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Une ellipse en équation réduite.' },
      { duree: 9, pause: 1.5, texte: 'La tangente suit le point.' },
      { duree: 3, pause: 2, texte: 'Un exemple.' },
      { duree: 2.5, texte: 'Pour les autres coniques.' }
    ]
  };

  /* ---------- nature par le déterminant ---------- */
  A['a12-x08'] = {
    titre: 'Nature d\'une conique par le déterminant', figure: false,
    lignes: [
      { tex: '$ax^2+2bxy+cy^2+dx+ey+f=0$, $\\ S=\\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}$, valeurs propres $\\lambda$, $\\mu$', de: 0, t0: 0.15 },
      { tex: 'Dans une base orthonormée propre : $\\lambda X^2+\\mu Y^2+\\cdots$, et $\\det S=\\lambda\\mu=ac-b^2$', de: 1, t0: 0.1, garde: true },
      { tex: '$ac-b^2>0$ : genre ellipse ; $\\ ac-b^2<0$ : genre hyperbole ; $\\ ac-b^2=0$ : genre parabole', de: 2, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: '$x^2+xy+y^2=1$ : $1-\\frac14>0$, ellipse', de: 3, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$xy=1$ : $0-\\frac14<0$, hyperbole (équilatère)', de: 3, t0: 0.35, couleur: 'vert', garde: true },
      { tex: '$x^2+2xy+y^2+x=0$ : $1-1=0$, parabole', de: 3, t0: 0.6, couleur: 'orange', garde: true },
      { tex: '« Genre » : les cas dégénérés (vide, point, droites) restent possibles ; on conclut avec la forme réduite.', de: 4, t0: 0.1, petit: true, couleur: 'gris', garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'La partie quadratique décide.' },
      { duree: 3, pause: 2.5, texte: 'Le déterminant est le produit des valeurs propres.' },
      { duree: 3, pause: 2.5, texte: 'Le signe du produit.' },
      { duree: 5, pause: 3, texte: 'Trois exemples.' },
      { duree: 2.5, texte: 'Une précaution.' }
    ]
  };

  /* ---------- famille selon e ---------- */
  var D9 = 1.2;
  function e9(u) { return 0.35 + 1.25 * u; }
  A['a12-x09'] = {
    titre: 'Même foyer, même directrice : $e$ varie',
    repere: { ortho: true, x: [-4.2, 2.2], y: [-2.6, 2.6] },
    objets: [
      { type: 'droite', par: [D9, 0], dir: [0, 1], longueur: 4, couleur: 'violet', epaisseur: 2, nom: '\\mathcal D', posNom: [D9, 2.3], pos: 'e', de: 0 },
      { type: 'point', en: [0, 0], couleur: 'rouge', nom: 'F', pos: 'so', de: 0 },
      { type: 'param', t: [-1, 1], points: 400, f: function (t, n, u) { var e = e9(u); return conique(e, D9, t * thMax(e)); }, couleur: function (n, u) { var e = e9(u); return Math.abs(e - 1) < 0.04 ? 'orange' : e < 1 ? 'bleu' : 'vert'; }, de: 1, t0: 0, m0: 0, m1: 1 },
      { type: 'param', t: [-1, 1], points: 200, f: function (t) { return conique(0.5, D9, t * Math.PI); }, couleur: 'bleu', epaisseur: 1.2, pointille: '4 4', de: 2, t0: 0.1 },
      { type: 'param', t: [-1, 1], points: 300, f: function (t) { return conique(1, D9, t * thMax(1)); }, couleur: 'orange', epaisseur: 1.2, pointille: '4 4', de: 2, t0: 0.1 },
      { type: 'param', t: [-1, 1], points: 300, f: function (t) { return conique(1.5, D9, t * thMax(1.5)); }, couleur: 'vert', epaisseur: 1.2, pointille: '4 4', de: 2, t0: 0.1 }
    ],
    mesure: function (n, s) { return s === 1 ? 'Ellipse (bleu), parabole ($e=1$, orange), hyperbole (vert)' : ''; },
    lignes: [
      { tex: 'Foyer $F$ et directrice $\\mathcal D$ fixés ; on fait croître $e$ de $0{,}35$ à $1{,}6$', de: 0, t0: 0.2 },
      { tex: '$e<1$ : ellipse, qui s\'allonge quand $e\\to1$', de: 1, t0: 0.2, couleur: 'bleu', garde: true },
      { tex: '$e=1$ : parabole (le second sommet part à l\'infini)', de: 1, t0: 0.5, couleur: 'orange', garde: true },
      { tex: '$e>1$ : hyperbole (seule la branche proche de $F$ est tracée)', de: 1, t0: 0.8, couleur: 'vert', garde: true },
      { tex: 'L\'excentricité mesure l\'écart au cercle ($e\\to0$ : cercle de centre $F$)', de: 2, t0: 0.3, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On garde la même définition, seul $e$ change.' },
      { duree: 10, pause: 2, texte: 'La courbe passe de l\'ellipse à l\'hyperbole.' },
      { duree: 3, texte: 'Trois représentants.' }
    ]
  };

  /* ---------- projection d'un cercle ---------- */
  var al = 1.05;
  function C3(t) { return [Math.cos(t), Math.sin(t) * Math.cos(al), Math.sin(t) * Math.sin(al)]; }
  function P3(t) { return [Math.cos(t), Math.sin(t) * Math.cos(al), 0]; }
  var proj = [];
  for (var k = 0; k < 12; k++) (function (t) {
    proj.push({ type: 'segment', de_pt: C3(t), vers: P3(t), couleur: 'gris', epaisseur: 1.1, pointille: '3 4', de: 2, t0: 0.05 + 0.04 * k });
  })(2 * Math.PI * k / 12);
  A['a12-x10'] = {
    titre: 'Projeter un cercle : une ellipse',
    repere: { ortho: true, vue: [30, 25], x: [-1.6, 1.6], y: [-1.1, 1.5] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [1.4 * Math.cos(t), 1.4 * Math.sin(t), 0]; }, couleur: 'grisclair', remplir: 0.06, epaisseur: 1, de: 0 },
      { type: 'param', t: [0, 2 * Math.PI], f: C3, couleur: 'bleu', remplir: 0.08, de: 1, t0: 0, trace: true, m0: 0, m1: 0.7 },
      { type: 'param', t: [0, 2 * Math.PI], f: P3, couleur: 'rouge', de: 2, t0: 0.5, trace: true, m0: 0.5, m1: 0.95 }
    ].concat(proj),
    lignes: [
      { tex: 'Un cercle de rayon $1$ dans un plan incliné d\'un angle $\\alpha$ sur le plan $(xOy)$', de: 0, t0: 0.2 },
      { tex: '$C(t)=(\\cos t,\\ \\sin t\\cos\\alpha,\\ \\sin t\\sin\\alpha)$', de: 1, t0: 0.2, couleur: 'bleu', garde: true },
      { tex: 'Projeté orthogonal sur $(xOy)$ : $(\\cos t,\\ \\cos\\alpha\\sin t,\\ 0)$', de: 2, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'Ellipse de demi-axes $1$ et $\\cos\\alpha$ : $x^2+\\frac{y^2}{\\cos^2\\alpha}=1$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'C\'est l\'ombre d\'une pièce ronde inclinée, ou un cercle vu de biais.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Faites tourner la figure.' },
      { duree: 4, pause: 1.5, texte: 'Un cercle dans un plan incliné.' },
      { duree: 5, pause: 2, texte: 'On projette verticalement.' },
      { duree: 3, texte: 'L\'ombre est une ellipse.' }
    ]
  };
})();
