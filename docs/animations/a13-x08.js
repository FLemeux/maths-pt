/* Chapitre 13 : fonctions de plusieurs variables (animations avec figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function add(a, b, k) { k = k === undefined ? 1 : k; return a.map(function (x, i) { return x + k * b[i]; }); }
  function mul(k, a) { return a.map(function (x) { return k * x; }); }
  function unit(v) { var r = Math.hypot(v[0], v[1]); return [v[0] / r, v[1] / r]; }
  // Maillage d'une surface z = f(x, y) sur [-L, L]^2
  function maillage(f, L, N, base) {
    var o = [];
    for (var i = 0; i <= N; i++) (function (c) {
      o.push(ext({ type: 'param', t: [-L, L], points: 40, f: function (t) { return [c, t, f(c, t)]; }, couleur: 'grisclair', epaisseur: 1.1 }, base));
      o.push(ext({ type: 'param', t: [-L, L], points: 40, f: function (t) { return [t, c, f(t, c)]; }, couleur: 'grisclair', epaisseur: 1.1 }, base));
    })(-L + 2 * L * i / N);
    return o;
  }
  function ext(o, b) { for (var k in b) o[k] = b[k]; return o; }

  /* ---------- dérivées partielles ---------- */
  function dome(x, y) { return 1 - x * x / 2 - y * y / 4; }
  var a = 0.5, b = 0.4, M = [a, b, dome(a, b)];
  A['a13-x01'] = {
    titre: 'Dérivées partielles : des fonctions d\'une variable',
    repere: { ortho: true, vue: [35, 22], x: [-1.7, 1.7], y: [-1.1, 1.7] },
    objets: maillage(dome, 1, 8, { de: 0 }).concat([
      { type: 'param', t: [-1, 1], f: function (t) { return [t, b, dome(t, b)]; }, couleur: 'orange', epaisseur: 3, de: 1, t0: 0.1, trace: true, m0: 0.1, m1: 0.6 },
      { type: 'segment', de_pt: add(M, [1, 0, -a], -0.6), vers: add(M, [1, 0, -a], 0.6), couleur: 'orange', epaisseur: 2, pointille: '5 4', de: 1, t0: 0.6 },
      { type: 'param', t: [-1, 1], f: function (t) { return [a, t, dome(a, t)]; }, couleur: 'vert', epaisseur: 3, de: 2, t0: 0.1, trace: true, m0: 0.1, m1: 0.6 },
      { type: 'segment', de_pt: add(M, [0, 1, -b / 2], -0.6), vers: add(M, [0, 1, -b / 2], 0.6), couleur: 'vert', epaisseur: 2, pointille: '5 4', de: 2, t0: 0.6 },
      { type: 'point', en: M, couleur: 'rouge', nom: 'M', pos: 'n', de: 1, t0: 0 }
    ]),
    lignes: [
      { tex: 'Surface $z=f(x,y)=1-\\frac{x^2}2-\\frac{y^2}4$ ; point $(a,b)=(0{,}5;\\ 0{,}4)$', de: 0, t0: 0.2 },
      { tex: 'On fige $y=b$ : $\\frac{\\partial f}{\\partial x}(a,b)$ est la pente de $x\\mapsto f(x,b)$ en $a$ : $-a=-0{,}5$', de: 1, t0: 0.3, couleur: 'orange', garde: true },
      { tex: 'On fige $x=a$ : $\\frac{\\partial f}{\\partial y}(a,b)$ est la pente de $y\\mapsto f(a,y)$ en $b$ : $-\\frac b2=-0{,}2$', de: 2, t0: 0.3, couleur: 'vert', garde: true },
      { tex: 'Dériver par rapport à $x$ : traiter $y$ comme une constante', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Les deux tangentes engendrent le plan tangent : $z=f(a,b)+(x-a)\\partial_xf+(y-b)\\partial_yf$.', de: 3, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Une surface. Faites-la tourner.' },
      { duree: 4, pause: 2, texte: 'Une coupe parallèle à $(xOz)$.' },
      { duree: 4, pause: 2, texte: 'Une coupe parallèle à $(yOz)$.' },
      { duree: 3, texte: 'En pratique.' }
    ]
  };

  /* ---------- gradient et lignes de niveau ---------- */
  var niv = [0.25, 0.5, 1, 1.5, 2.2].map(function (c, i) {
    return { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [Math.sqrt(c) * Math.cos(t), Math.sqrt(c / 2) * Math.sin(t)]; }, couleur: 'bleu', epaisseur: 1.5, de: 1, t0: 0.1 + 0.15 * i };
  });
  var fl = [];
  for (var k = 0; k < 10; k++) (function (t) {
    var P = [Math.cos(t), Math.SQRT1_2 * Math.sin(t)], g = [2 * P[0], 4 * P[1]];
    fl.push({ type: 'vecteur', depuis: P, vers: add(P, g, 0.18), couleur: 'rouge', epaisseur: 2, de: 2, t0: 0.05 + 0.06 * k });
  })(2 * Math.PI * k / 10 + 0.2);
  A['a13-x02'] = {
    titre: 'Gradient et lignes de niveau',
    repere: { ortho: true, x: [-2, 2], y: [-1.35, 1.4] },
    objets: niv.concat(fl).concat([{ type: 'tex', tex: 'f=1', en: [-1, 0.05], pos: 'no', couleur: 'bleu', de: 1, t0: 0.6 }]),
    lignes: [
      { tex: '$f(x,y)=x^2+2y^2$ ; lignes de niveau $f(x,y)=c$ : des ellipses', de: 0, t0: 0.2 },
      { tex: '$\\nabla f(x,y)=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right)=(2x,\\ 4y)$', de: 2, t0: 0.05, couleur: 'rouge', garde: true },
      { tex: 'Le gradient est orthogonal aux lignes de niveau et dirigé vers les valeurs croissantes de $f$.', de: 3, t0: 0.1, garde: true },
      { tex: 'Il est plus long là où les lignes de niveau sont serrées (pente forte).', de: 3, t0: 0.4, petit: true, garde: true },
      { tex: '$\\nabla f(a)\\perp$ ligne de niveau ; direction de plus forte croissance', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une fonction de deux variables.' },
      { duree: 3, pause: 1, texte: 'Ses lignes de niveau, comme sur une carte.' },
      { duree: 3.5, pause: 2, texte: 'Le gradient en quelques points de la ligne $f=1$.' },
      { duree: 3, pause: 2.5, texte: 'Deux propriétés géométriques.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };

  /* ---------- point col et minimum ---------- */
  function col(x, y) { return 0.8 * (x * x - y * y); }
  A['a13-x03'] = {
    titre: 'Point critique : extremum ou point col ?',
    repere: { ortho: true, vue: [30, 25], x: [-1.6, 1.6], y: [-1.2, 1.5] },
    objets: maillage(col, 1, 8, { de: 0 }).concat([
      { type: 'point', en: [0, 0, 0], couleur: 'rouge', nom: 'O', pos: 'n', de: 1, t0: 0.1 },
      { type: 'param', t: [-1, 1], f: function (t) { return [t, 0, col(t, 0)]; }, couleur: 'orange', epaisseur: 3, de: 2, t0: 0.1, trace: true, m0: 0.1, m1: 0.6 },
      { type: 'param', t: [-1, 1], f: function (t) { return [0, t, col(0, t)]; }, couleur: 'vert', epaisseur: 3, de: 2, t0: 0.5, trace: true, m0: 0.5, m1: 0.95 }
    ]),
    lignes: [
      { tex: '$f(x,y)=x^2-y^2$', de: 0, t0: 0.2 },
      { tex: 'Condition nécessaire en un point intérieur : $\\nabla f=0$. Ici $\\nabla f=(2x,-2y)=0$ en $O$ seulement.', de: 1, t0: 0.2, petit: true, garde: true },
      { tex: '$f(h,0)=h^2>0$ mais $f(0,k)=-k^2<0$ : ni minimum ni maximum, c\'est un point col.', de: 2, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: 'Autre exemple : $g=x^2+xy+y^2-3x$, $\\nabla g=0$ en $(2,-1)$ ;', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: '$g(2+h,-1+k)-g(2,-1)=h^2+hk+k^2=\\left(h+\\frac k2\\right)^2+\\frac34k^2\\geq0$ : minimum (global)', de: 3, t0: 0.35, couleur: 'bleu', petit: true, garde: true },
      { tex: 'Point critique trouvé : étudier le signe de $f(a+h,b+k)-f(a,b)$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Une selle de cheval. Faites-la tourner.' },
      { duree: 2.5, pause: 2, texte: 'Le seul point critique.' },
      { duree: 5, pause: 3, texte: 'Minimum dans une direction, maximum dans l\'autre.' },
      { duree: 4, pause: 3, texte: 'Un cas où l\'on conclut à un minimum.' },
      { duree: 2.5, texte: 'La méthode.' }
    ]
  };

  /* ---------- coordonnées polaires ---------- */
  var grille = [];
  [0.5, 1, 1.5, 2].forEach(function (r) { grille.push({ type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [r * Math.cos(t), r * Math.sin(t)]; }, couleur: 'grisclair', epaisseur: 1, de: 0 }); });
  for (var j = 0; j < 12; j++) grille.push({ type: 'segment', de_pt: [0, 0], vers: [2.1 * Math.cos(j * Math.PI / 6), 2.1 * Math.sin(j * Math.PI / 6)], couleur: 'grisclair', epaisseur: 1, de: 0 });
  var r0 = 1.5, th = 0.7, Mp = [r0 * Math.cos(th), r0 * Math.sin(th)];
  A['a13-x06'] = {
    titre: 'Passage en coordonnées polaires',
    repere: { ortho: true, x: [-2.3, 2.3], y: [-1.6, 2.2] },
    objets: grille.concat([
      { type: 'segment', de_pt: [0, 0], vers: Mp, couleur: 'encre', epaisseur: 1.6, de: 1, t0: 0.1 },
      { type: 'arc', a0: 0, a1: th, r: 0.45, couleur: 'gris', nom: '\\theta', de: 1, t0: 0.2 },
      { type: 'point', en: Mp, couleur: 'rouge', nom: 'M', pos: 'no', de: 1, t0: 0.1 },
      { type: 'vecteur', depuis: Mp, vers: add(Mp, [Math.cos(th), Math.sin(th)], 0.7), couleur: 'bleu', epaisseur: 2.8, nom: 'u_r', pos: 'ne', de: 2, t0: 0.2 },
      { type: 'vecteur', depuis: Mp, vers: add(Mp, [-Math.sin(th), Math.cos(th)], 0.7), couleur: 'orange', epaisseur: 2.8, nom: 'u_\\theta', pos: 'no', de: 2, t0: 0.4 }
    ]),
    lignes: [
      { tex: '$g(r,\\theta)=f(r\\cos\\theta,\\ r\\sin\\theta)$ ; on note $\\partial_1f$, $\\partial_2f$ en $(r\\cos\\theta,r\\sin\\theta)$', de: 0, t0: 0.2, petit: true },
      { tex: 'Règle de la chaîne : on dérive chaque variable de $f$ par rapport à $r$, puis à $\\theta$', de: 1, t0: 0.4, petit: true, garde: true },
      { tex: '$\\frac{\\partial g}{\\partial r}=\\cos\\theta\\,\\partial_1f+\\sin\\theta\\,\\partial_2f$ : dérivée dans la direction $u_r$', de: 2, t0: 0.3, couleur: 'bleu', garde: true },
      { tex: '$\\frac{\\partial g}{\\partial\\theta}=-r\\sin\\theta\\,\\partial_1f+r\\cos\\theta\\,\\partial_2f$ : $r$ fois la dérivée dans la direction $u_\\theta$', de: 2, t0: 0.55, couleur: 'orange', garde: true },
      { tex: '$\\frac{\\partial g}{\\partial r}=(\\nabla f\\,|\\,u_r)$, $\\ \\frac{\\partial g}{\\partial\\theta}=r\\,(\\nabla f\\,|\\,u_\\theta)$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Utile pour les fonctions « radiales » et les équations aux dérivées partielles.', de: 3, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le repérage polaire.' },
      { duree: 2.5, pause: 1.5, texte: 'Un point repéré par $r$ et $\\theta$.' },
      { duree: 4, pause: 3, texte: 'Les deux dérivées partielles de $g$.' },
      { duree: 3, texte: 'L\'écriture géométrique.' }
    ]
  };

  /* ---------- EDP d'ordre 1 ---------- */
  var droites = [];
  for (var c = -3; c <= 3; c++) droites.push({ type: 'droite', par: [c * 0.6, 0], dir: unit([1, 1]), longueur: 4, couleur: c === 1 ? 'rouge' : 'bleu', epaisseur: c === 1 ? 2.4 : 1.3, de: 2, t0: 0.1 + 0.05 * (c + 3) });
  A['a13-x08'] = {
    titre: 'EDP d\'ordre $1$ : $\\frac{\\partial f}{\\partial x}+\\frac{\\partial f}{\\partial y}=0$',
    repere: { ortho: true, x: [-2.4, 2.4], y: [-1.7, 1.8] },
    objets: droites.concat([
      { type: 'point', en: function (n, u) { return add([0.6, 0], unit([1, 1]), -1.6 + 3.2 * u); }, couleur: 'rouge', de: 3, t0: 0, rayon: 5.5 },
      { type: 'tex', tex: 'x-y=0{,}6', en: [1.0, 0.15], pos: 'e', couleur: 'rouge', de: 2, t0: 0.6 }
    ]),
    mesure: function (n, s) { return s === 3 ? 'Sur la droite rouge, $f$ garde la même valeur $\\varphi(0{,}6)$' : ''; },
    lignes: [
      { tex: 'On pose $u=x+y$, $v=x-y$ et $f(x,y)=g(u,v)$ (changement de variables bijectif de $\\mathbb R^2$)', de: 0, t0: 0.2, petit: true },
      { tex: '$\\frac{\\partial f}{\\partial x}=\\frac{\\partial g}{\\partial u}+\\frac{\\partial g}{\\partial v}$, $\\ \\frac{\\partial f}{\\partial y}=\\frac{\\partial g}{\\partial u}-\\frac{\\partial g}{\\partial v}$', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'L\'équation devient $2\\frac{\\partial g}{\\partial u}=0$ : $g$ ne dépend que de $v$', de: 1, t0: 0.5, couleur: 'bleu', garde: true },
      { tex: '$f(x,y)=\\varphi(x-y)$, $\\varphi$ de classe $\\mathcal C^1$ : $f$ est constante sur chaque droite $x-y=c$', de: 2, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: 'Méthode : le changement de variables fait disparaître une dérivée ; on intègre, la « constante » est une fonction de l\'autre variable', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un changement de variables linéaire.' },
      { duree: 4, pause: 3, texte: 'Règle de la chaîne, puis simplification.' },
      { duree: 4, pause: 2, texte: 'Les solutions sont constantes le long de droites parallèles.' },
      { duree: 6, pause: 1, texte: 'Un point qui se déplace sur une droite voit toujours la même valeur.' },
      { duree: 2.5, texte: 'La méthode.' }
    ]
  };

  var cercles = [];
  [0.4, 0.8, 1.2, 1.6].forEach(function (r, i) { cercles.push({ type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [r * Math.cos(t), r * Math.sin(t)]; }, couleur: i === 2 ? 'rouge' : 'bleu', epaisseur: i === 2 ? 2.4 : 1.3, de: 2, t0: 0.1 + 0.1 * i }); });
  A['a13-x09'] = {
    titre: 'EDP en polaires : $x\\frac{\\partial f}{\\partial y}-y\\frac{\\partial f}{\\partial x}=0$',
    repere: { ortho: true, x: [-2.2, 2.2], y: [-1.75, 1.8] },
    objets: cercles.concat([
      { type: 'point', en: function (n, u) { var t = 2 * Math.PI * u; return [1.2 * Math.cos(t), 1.2 * Math.sin(t)]; }, couleur: 'rouge', rayon: 5.5, de: 3, t0: 0 }
    ]),
    mesure: function (n, s) { return s === 3 ? 'Sur le cercle rouge, $f$ garde la même valeur $\\varphi(1{,}2)$' : ''; },
    lignes: [
      { tex: 'Sur $\\mathbb R^2$ privé d\'une demi-droite, $g(r,\\theta)=f(r\\cos\\theta,r\\sin\\theta)$', de: 0, t0: 0.2, petit: true },
      { tex: '$\\frac{\\partial g}{\\partial\\theta}=-r\\sin\\theta\\,\\partial_1f+r\\cos\\theta\\,\\partial_2f=x\\frac{\\partial f}{\\partial y}-y\\frac{\\partial f}{\\partial x}$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'L\'équation s\'écrit $\\frac{\\partial g}{\\partial\\theta}=0$ : $g(r,\\theta)=\\varphi(r)$', de: 2, t0: 0.1, garde: true },
      { tex: '$f(x,y)=\\varphi\\left(\\sqrt{x^2+y^2}\\right)$ : $f$ est radiale, constante sur les cercles de centre $O$', de: 2, t0: 0.5, couleur: 'rouge', garde: true },
      { tex: 'Reconnaître $x\\partial_y-y\\partial_x$ : c\'est $\\frac{\\partial}{\\partial\\theta}$ en polaires', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On passe en polaires.' },
      { duree: 3.5, pause: 2.5, texte: 'On reconnaît exactement l\'opérateur de l\'équation.' },
      { duree: 4, pause: 2, texte: 'Les solutions sont radiales.' },
      { duree: 6, pause: 1, texte: 'Un point qui tourne voit toujours la même valeur.' },
      { duree: 2, texte: 'À reconnaître.' }
    ]
  };

  /* ---------- équation des ondes ---------- */
  function bosse(x) { return Math.exp(-4 * x * x); }
  A['a13-x10'] = {
    titre: 'EDP d\'ordre $2$ : l\'équation des ondes',
    repere: { centre: true, x: [-5.2, 5.2], y: [-0.25, 1.15] },
    objets: [
      { type: 'courbe', f: bosse, de_x: -5.2, a_x: 5.2, couleur: 'bleu', de: 0, t0: 0.2, points: 300, jusqua: 3, reste: 0.25 },
      { type: 'courbe', f: function (x, n, u) { var t = 3.6 * u; return 0.5 * (bosse(x - t) + bosse(x + t)); }, de_x: -5.2, a_x: 5.2, couleur: 'rouge', points: 300, de: 3, t0: 0, m0: 0, m1: 1 },
      { type: 'vecteur', depuis: [2.6, 0.75], vers: [3.8, 0.75], couleur: 'rouge', epaisseur: 2, de: 3, t0: 0.85 },
      { type: 'vecteur', depuis: [-2.6, 0.75], vers: [-3.8, 0.75], couleur: 'rouge', epaisseur: 2, de: 3, t0: 0.85 }
    ],
    lignes: [
      { tex: '$\\frac{\\partial^2f}{\\partial t^2}=\\frac{\\partial^2f}{\\partial x^2}$ ; on pose $u=x+t$, $v=x-t$, $f(x,t)=g(u,v)$', de: 0, t0: 0.2 },
      { tex: '$\\frac{\\partial^2f}{\\partial x^2}=g_{uu}+2g_{uv}+g_{vv}$, $\\ \\frac{\\partial^2f}{\\partial t^2}=g_{uu}-2g_{uv}+g_{vv}$ (Schwarz)', de: 1, t0: 0.1, garde: true },
      { tex: 'L\'équation devient $\\frac{\\partial^2g}{\\partial u\\,\\partial v}=0$ : $\\frac{\\partial g}{\\partial v}$ ne dépend que de $v$, puis on intègre', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$f(x,t)=\\varphi(x+t)+\\psi(x-t)$ : deux ondes qui partent en sens opposés', de: 3, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Ordre $2$ : on intègre deux fois, deux fonctions arbitraires apparaissent', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une corde : à l\'instant $0$, une bosse immobile.' },
      { duree: 4, pause: 3, texte: 'Dérivées secondes par la règle de la chaîne.' },
      { duree: 3.5, pause: 3, texte: 'Une dérivée croisée nulle.' },
      { duree: 8, pause: 1.5, texte: 'La bosse se sépare en deux ondes de même forme.' },
      { duree: 2.5, texte: 'La méthode.' }
    ]
  };

  /* ---------- xy/(x²+y²) ---------- */
  var rayons = [];
  [0, 0.35, 0.785, 1.2, 1.57, 1.95, 2.36, 2.8].forEach(function (t, i) {
    var v = Math.sin(2 * t) / 2, col = v > 0.01 ? 'rouge' : v < -0.01 ? 'bleu' : 'gris';
    rayons.push({ type: 'segment', de_pt: [0.12 * Math.cos(t), 0.12 * Math.sin(t)], vers: [1.6 * Math.cos(t), 1.6 * Math.sin(t)], couleur: col, epaisseur: 2, de: 2, t0: 0.05 + 0.08 * i });
    rayons.push({ type: 'tex', tex: (v >= 0 ? '' : '-') + Math.abs(v).toFixed(2).replace('.', '{,}'), en: [1.85 * Math.cos(t), 1.85 * Math.sin(t)], pos: 'c', couleur: col, de: 2, t0: 0.1 + 0.08 * i });
  });
  A['a13-x11'] = {
    titre: 'Dérivées partielles sans continuité : $\\frac{xy}{x^2+y^2}$',
    repere: { ortho: true, x: [-2.3, 2.3], y: [-0.4, 2.1] },
    objets: rayons.concat([
      { type: 'point', en: [0, 0], couleur: 'encre', rayon: 5, nom: 'O', pos: 's', de: 0 },
      { type: 'point', en: function (n, u) { var r = 1.5 * (1 - u) + 0.13; return [r * Math.SQRT1_2, r * Math.SQRT1_2]; }, couleur: 'rouge', rayon: 5.5, de: 3, t0: 0 }
    ]),
    mesure: function (n, s) { return s === 3 ? 'Sur la droite $y=x$, $f$ vaut $\\frac12$ jusqu\'au voisinage de $O$, où $f(0,0)=0$' : ''; },
    lignes: [
      { tex: '$f(x,y)=\\frac{xy}{x^2+y^2}$ si $(x,y)\\neq(0,0)$, $\\ f(0,0)=0$', de: 0, t0: 0.2 },
      { tex: '$f(x,0)=0$ et $f(0,y)=0$ : $\\frac{\\partial f}{\\partial x}(0,0)=\\frac{\\partial f}{\\partial y}(0,0)=0$ existent', de: 1, t0: 0.1, garde: true },
      { tex: 'Sur la droite d\'angle $\\theta$ : $f=\\frac{\\sin2\\theta}2$, constante mais différente selon la droite', de: 2, t0: 0.65, couleur: 'bleu', garde: true },
      { tex: '$f(t,t)=\\frac12\\underset{t\\to0}{\\not\\longrightarrow}0$ : $f$ n\'est pas continue en $(0,0)$', de: 3, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: 'Dérivées partielles existantes $\\not\\Rightarrow$ continuité ; l\'hypothèse $\\mathcal C^1$ compte', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une fonction classique de contre-exemple.' },
      { duree: 3, pause: 2, texte: 'Sur les axes, $f$ est nulle.' },
      { duree: 5, pause: 2, texte: 'Sur chaque droite passant par $O$, $f$ est constante.' },
      { duree: 5, pause: 2, texte: 'On approche $O$ le long de la diagonale.' },
      { duree: 2.5, texte: 'La leçon.' }
    ]
  };

  /* ---------- dérivée directionnelle ---------- */
  var P12 = [0.6, 0.4], G12 = [1.2, 1.6];
  function u12(u) { var t = 0.3 + 2 * Math.PI * u; return [Math.cos(t), Math.sin(t)]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  A['a13-x12'] = {
    titre: 'Dérivée selon un vecteur et plus forte pente',
    repere: { ortho: true, x: [-1.4, 2.4], y: [-0.9, 2.3] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { var c = 0.68; return [Math.sqrt(c) * Math.cos(t), Math.sqrt(c / 2) * Math.sin(t)]; }, couleur: 'bleu', epaisseur: 1.5, de: 0 },
      { type: 'vecteur', depuis: P12, vers: add(P12, G12, 0.6), couleur: 'rouge', epaisseur: 2.6, nom: '\\nabla f', pos: 'ne', de: 0, t0: 0.4 },
      { type: 'droite', par: P12, dir: function (n, u) { return u12(u); }, longueur: 1.5, couleur: 'grisclair', epaisseur: 1.2, de: 1, t0: 0 },
      { type: 'vecteur', depuis: P12, vers: function (n, u) { return add(P12, u12(u), 0.6); }, couleur: 'bleu', epaisseur: 2.4, nom: 'u', pos: 'se', de: 1, t0: 0 },
      { type: 'segment', de_pt: P12, vers: function (n, u) { var v = u12(u); return add(P12, v, 0.6 * dot(G12, v)); }, couleur: 'vert', epaisseur: 5, de: 1, t0: 0 },
      { type: 'segment', de_pt: add(P12, G12, 0.6), vers: function (n, u) { var v = u12(u); return add(P12, v, 0.6 * dot(G12, v)); }, couleur: 'gris', epaisseur: 1.1, pointille: '3 4', de: 1, t0: 0 },
      { type: 'point', en: P12, couleur: 'encre', nom: 'a', pos: 'so', de: 0 }
    ],
    mesure: function (n, s) { return s === 1 ? 'En vert : $D_uf(a)=(\\nabla f(a)\\,|\\,u)$, projection du gradient sur $u$' : ''; },
    lignes: [
      { tex: '$f(x,y)=x^2+2y^2$, $a=(0{,}6;\\ 0{,}4)$, $\\nabla f(a)=(1{,}2;\\ 1{,}6)$', de: 0, t0: 0.3 },
      { tex: 'Pour $u$ unitaire : $D_uf(a)=\\lim_{t\\to0}\\frac{f(a+tu)-f(a)}t=(\\nabla f(a)\\,|\\,u)$', de: 1, t0: 0.1, garde: true },
      { tex: '$D_uf(a)=\\|\\nabla f(a)\\|\\cos\\alpha$ : maximale quand $u$ a la direction du gradient, nulle le long de la ligne de niveau', de: 2, t0: 0.1, couleur: 'vert', garde: true },
      { tex: 'Le gradient donne la direction de plus forte pente ; sa norme est cette pente maximale', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un point, une ligne de niveau, le gradient.' },
      { duree: 10, pause: 1.5, texte: 'On fait tourner la direction $u$.' },
      { duree: 3, pause: 2, texte: 'Interprétation.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };

  /* ---------- extremums sur un compact ---------- */
  var hyp = [];
  [0.1, 0.25, 0.4, -0.1, -0.25, -0.4].forEach(function (c) {
    var d = Math.sqrt(1 - 4 * c * c), x1 = Math.sqrt((1 - d) / 2) + 0.005, x2 = Math.sqrt((1 + d) / 2) - 0.005, col = c > 0 ? 'rouge' : 'bleu';
    [1, -1].forEach(function (sg) {
      hyp.push({ type: 'param', t: [x1, x2], f: function (t) { return [sg * t, c / (sg * t)]; }, couleur: col, epaisseur: 1.2, de: 1, t0: 0.2 });
    });
  });
  var s2 = Math.SQRT1_2;
  A['a13-x13'] = {
    titre: 'Extremums sur un domaine fermé borné',
    repere: { ortho: true, x: [-1.4, 1.4], y: [-1.15, 1.2] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [Math.cos(t), Math.sin(t)]; }, couleur: 'encre', remplir: 0.04, epaisseur: 2.2, de: 0 }
    ].concat(hyp).concat([
      { type: 'point', en: [0, 0], couleur: 'gris', nom: '0', pos: 'n', de: 2, t0: 0.2 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return [Math.cos(t), Math.sin(t)]; }, couleur: 'violet', epaisseur: 4, de: 3, t0: 0, trace: true, m0: 0, m1: 0.6 },
      { type: 'point', en: [s2, s2], couleur: 'rouge', rayon: 6, nom: '\\frac12', pos: 'ne', de: 3, t0: 0.65 },
      { type: 'point', en: [-s2, -s2], couleur: 'rouge', rayon: 6, nom: '\\frac12', pos: 'so', de: 3, t0: 0.65 },
      { type: 'point', en: [-s2, s2], couleur: 'bleu', rayon: 6, nom: '-\\frac12', pos: 'no', de: 3, t0: 0.7 },
      { type: 'point', en: [s2, -s2], couleur: 'bleu', rayon: 6, nom: '-\\frac12', pos: 'se', de: 3, t0: 0.7 }
    ]),
    lignes: [
      { tex: '$f(x,y)=xy$ sur le disque fermé $D$ : $x^2+y^2\\leq1$', de: 0, t0: 0.2 },
      { tex: '$f$ continue sur $D$ fermé borné : elle est bornée et atteint ses bornes.', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Intérieur : $\\nabla f=(y,x)=0$ seulement en $O$, où $f(0,0)=0$ n\'est pas un extremum (point col).', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Bord : $f(\\cos t,\\sin t)=\\frac{\\sin2t}2$, extrêmes $\\pm\\frac12$ en $t=\\frac\\pi4+k\\frac\\pi2$', de: 3, t0: 0.3, couleur: 'violet', garde: true },
      { tex: '$\\max_Df=\\frac12$, $\\ \\min_Df=-\\frac12$, atteints sur le bord', de: 4, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: 'Points critiques intérieurs, puis étude du bord par un paramétrage', de: 4, t0: 0.4, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un domaine fermé borné.' },
      { duree: 3, pause: 1.5, texte: 'Lignes de niveau : rouge pour $f>0$, bleu pour $f<0$.' },
      { duree: 2.5, pause: 2, texte: 'Les points critiques intérieurs.' },
      { duree: 5, pause: 2, texte: 'On parcourt le bord.' },
      { duree: 3, texte: 'Conclusion.' }
    ]
  };
})();
