/* Chapitre 16 : courbes et surfaces de l'espace (3D orientable). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function add(a, b, k) { k = k === undefined ? 1 : k; return a.map(function (x, i) { return x + k * b[i]; }); }
  function mul(k, a) { return a.map(function (x) { return k * x; }); }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nrm(a) { return Math.hypot(a[0], a[1], a[2]); }
  function unit(a) { return mul(1 / nrm(a), a); }
  function ext(o, b) { for (var k in b) o[k] = b[k]; return o; }
  // Grille de lignes coordonnées d'une surface paramétrée
  function grille(f, U, V, Nu, Nv, base, coul) {
    var o = [];
    for (var i = 0; i <= Nu; i++) (function (u) {
      o.push(ext({ type: 'param', t: V, points: 50, f: function (v) { return f(u, v); }, couleur: coul || 'grisclair', epaisseur: 1.1 }, base));
    })(U[0] + (U[1] - U[0]) * i / Nu);
    for (var j = 0; j <= Nv; j++) (function (v) {
      o.push(ext({ type: 'param', t: U, points: 60, f: function (u) { return f(u, v); }, couleur: coul || 'grisclair', epaisseur: 1.1 }, base));
    })(V[0] + (V[1] - V[0]) * j / Nv);
    return o;
  }
  // Morceau de plan centré en M, engendré par a et b (unitaires), demi-côté d
  function plan(M, a, b, d, base) {
    return ext({ type: 'polygone', sommets: [add(add(M, a, d), b, d), add(add(M, a, -d), b, d), add(add(M, a, -d), b, -d), add(add(M, a, d), b, -d)], couleur: 'orange', remplir: 0.18, epaisseur: 1.4 }, base);
  }
  function rotZ(p, t) { return [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t), p[2]]; }
  function rotX(p, t) { return [p[0], p[1] * Math.cos(t) - p[2] * Math.sin(t), p[1] * Math.sin(t) + p[2] * Math.cos(t)]; }
  function rotY(p, t) { return [p[0] * Math.cos(t) + p[2] * Math.sin(t), p[1], -p[0] * Math.sin(t) + p[2] * Math.cos(t)]; }
  function rotK(p, k, t) {    // Rodrigues, k unitaire
    var c = Math.cos(t), s = Math.sin(t), kp = k[0] * p[0] + k[1] * p[1] + k[2] * p[2], kx = cross(k, p);
    return [0, 1, 2].map(function (i) { return p[i] * c + kx[i] * s + k[i] * kp * (1 - c); });
  }
  var R0 = { ortho: true, vue: [30, 22], x: [-1.7, 1.7], y: [-1.35, 1.65] };

  /* ---------- plan tangent : F(x,y,z)=0 ---------- */
  var Rs = 1.2;
  function sph(u, v) { return [Rs * Math.cos(v) * Math.cos(u), Rs * Math.cos(v) * Math.sin(u), Rs * Math.sin(v)]; }
  var M1 = [0.6, 0.6, Math.sqrt(Rs * Rs - 0.72)], n1 = unit(M1), a1 = unit(cross([0, 0, 1], n1)), b1 = cross(n1, a1);
  A['a16-x01'] = {
    titre: 'Plan tangent à une surface $F(x,y,z)=0$',
    repere: Object.assign({}, R0),
    objets: grille(sph, [0, 2 * Math.PI], [-Math.PI / 2, Math.PI / 2], 12, 8, { de: 0 }).concat([
      { type: 'point', en: M1, couleur: 'rouge', nom: 'M_0', pos: 'so', de: 1, t0: 0.1 },
      { type: 'vecteur', depuis: M1, vers: add(M1, n1, 0.8), couleur: 'violet', epaisseur: 2.8, nom: '\\nabla F', pos: 'n', de: 1, t0: 0.4 },
      plan(M1, a1, b1, 0.55, { de: 2, t0: 0.2 })
    ]),
    lignes: [
      { tex: 'Sphère $F(x,y,z)=x^2+y^2+z^2-R^2=0$', de: 0, t0: 0.2 },
      { tex: 'Point régulier : $\\nabla F(M_0)\\neq0$ ; ici $\\nabla F=2(x_0,y_0,z_0)$, normal à la surface', de: 1, t0: 0.4, couleur: 'violet', garde: true },
      { tex: 'Plan tangent : $\\big(\\nabla F(M_0)\\,\\big|\\,\\overrightarrow{M_0M}\\big)=0$, ici $x_0x+y_0y+z_0z=R^2$', de: 2, t0: 0.3, couleur: 'orange', garde: true },
      { tex: '$\\partial_xF(M_0)(x-x_0)+\\partial_yF(M_0)(y-y_0)+\\partial_zF(M_0)(z-z_0)=0$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Toute courbe tracée sur la surface et passant par $M_0$ y a sa tangente dans ce plan.', de: 3, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une surface définie par une équation. Faites-la tourner.' },
      { duree: 3, pause: 2, texte: 'Le gradient est normal à la surface.' },
      { duree: 3, pause: 2.5, texte: 'Le plan tangent est orthogonal au gradient.' },
      { duree: 3, texte: 'La formule générale.' }
    ]
  };

  /* ---------- plan tangent : graphe z = f(x, y) ---------- */
  function dome(x, y) { return 1 - x * x / 2 - y * y / 4; }
  var a = 0.5, b = 0.4, M2 = [a, b, dome(a, b)], p2 = -a, q2 = -b / 2, N2 = unit([-p2, -q2, 1]);
  A['a16-x02'] = {
    titre: 'Plan tangent au graphe de $z=f(x,y)$',
    repere: Object.assign({}, R0),
    objets: grille(function (x, y) { return [x, y, dome(x, y)]; }, [-1, 1], [-1, 1], 8, 8, { de: 0 }).concat([
      { type: 'point', en: M2, couleur: 'rouge', nom: 'M_0', pos: 'so', de: 0, t0: 0.4 },
      { type: 'vecteur', depuis: M2, vers: add(M2, unit([1, 0, p2]), 0.6), couleur: 'bleu', epaisseur: 2.4, de: 1, t0: 0.2 },
      { type: 'vecteur', depuis: M2, vers: add(M2, unit([0, 1, q2]), 0.6), couleur: 'vert', epaisseur: 2.4, de: 1, t0: 0.4 },
      plan(M2, unit([1, 0, p2]), unit(cross(N2, unit([1, 0, p2]))), 0.5, { de: 2, t0: 0.2 }),
      { type: 'vecteur', depuis: M2, vers: add(M2, N2, 0.7), couleur: 'violet', epaisseur: 2.6, nom: 'n', pos: 'n', de: 2, t0: 0.5 }
    ]),
    lignes: [
      { tex: '$z=f(x,y)=1-\\frac{x^2}2-\\frac{y^2}4$, en $(a,b)=(0{,}5;\\ 0{,}4)$ : $p=\\partial_xf=-0{,}5$, $q=\\partial_yf=-0{,}2$', de: 0, t0: 0.3, petit: true },
      { tex: 'Tangentes aux coupes $y=b$ et $x=a$ : vecteurs $(1,0,p)$ et $(0,1,q)$', de: 1, t0: 0.3, couleur: 'bleu', garde: true },
      { tex: 'Avec $F(x,y,z)=f(x,y)-z$ : $\\nabla F=(p,q,-1)\\neq0$, tout point du graphe est régulier', de: 2, t0: 0.2, petit: true, garde: true },
      { tex: '$z=f(a,b)+p\\,(x-a)+q\\,(y-b)$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'C\'est l\'approximation affine de $f$ en $(a,b)$ (développement limité d\'ordre $1$).', de: 3, t0: 0.4, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le graphe d\'une fonction de deux variables.' },
      { duree: 3, pause: 2, texte: 'Deux vecteurs tangents, donnés par les dérivées partielles.' },
      { duree: 3.5, pause: 2.5, texte: 'Le plan tangent et sa normale.' },
      { duree: 2.5, texte: 'L\'équation.' }
    ]
  };

  /* ---------- plan tangent : surface paramétrée (hélicoïde) ---------- */
  var hh = 0.22;
  function heli(u, v) { return [v * Math.cos(u), v * Math.sin(u), hh * u - 0.7]; }
  var u0 = 3.6, v0 = 0.8, M3 = heli(u0, v0);
  var Du = [-v0 * Math.sin(u0), v0 * Math.cos(u0), hh], Dv = [Math.cos(u0), Math.sin(u0), 0], N3 = unit(cross(Du, Dv));
  A['a16-x03'] = {
    titre: 'Plan tangent à une surface paramétrée',
    repere: { ortho: true, vue: [35, 25], x: [-1.7, 1.7], y: [-1.4, 1.6] },
    objets: grille(heli, [0, 2 * Math.PI], [-1, 1], 16, 4, { de: 0 }).concat([
      { type: 'param', t: [0, 2 * Math.PI], f: function (u) { return heli(u, v0); }, couleur: 'bleu', epaisseur: 2.6, de: 1, t0: 0.1 },
      { type: 'param', t: [-1, 1], f: function (v) { return heli(u0, v); }, couleur: 'vert', epaisseur: 2.6, de: 1, t0: 0.3 },
      { type: 'vecteur', depuis: M3, vers: add(M3, unit(Du), 0.6), couleur: 'bleu', epaisseur: 2.6, nom: '\\partial_uM', pos: 'n', de: 1, t0: 0.6 },
      { type: 'vecteur', depuis: M3, vers: add(M3, Dv, 0.6), couleur: 'vert', epaisseur: 2.6, nom: '\\partial_vM', pos: 'e', de: 1, t0: 0.7 },
      plan(M3, unit(Du), unit(cross(N3, unit(Du))), 0.5, { de: 2, t0: 0.2 }),
      { type: 'vecteur', depuis: M3, vers: add(M3, N3, 0.7), couleur: 'violet', epaisseur: 2.6, nom: 'n', pos: 'n', de: 2, t0: 0.5 },
      { type: 'point', en: M3, couleur: 'rouge', de: 1, t0: 0 }
    ]),
    lignes: [
      { tex: 'Hélicoïde : $M(u,v)=(v\\cos u,\\ v\\sin u,\\ hu)$', de: 0, t0: 0.2 },
      { tex: 'Lignes coordonnées $v=v_0$ (une hélice) et $u=u_0$ (un segment) : tangentes $\\partial_uM$, $\\partial_vM$', de: 1, t0: 0.3, petit: true, garde: true },
      { tex: '$\\partial_uM=(-v\\sin u,\\ v\\cos u,\\ h)$, $\\ \\partial_vM=(\\cos u,\\ \\sin u,\\ 0)$', de: 1, t0: 0.6, garde: true },
      { tex: '$\\partial_uM\\wedge\\partial_vM=(-h\\sin u,\\ h\\cos u,\\ -v)\\neq0$ : tous les points sont réguliers', de: 2, t0: 0.3, couleur: 'violet', garde: true },
      { tex: 'Point régulier si $\\partial_uM\\wedge\\partial_vM\\neq0$ ; plan tangent $M_0+\\operatorname{Vect}(\\partial_uM,\\partial_vM)$, de normale $\\partial_uM\\wedge\\partial_vM$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une surface paramétrée. Faites-la tourner.' },
      { duree: 4.5, pause: 2, texte: 'Les deux lignes coordonnées qui passent par le point.' },
      { duree: 3.5, pause: 2.5, texte: 'Le produit vectoriel donne la normale.' },
      { duree: 3, texte: 'À retenir.' }
    ]
  };

  /* ---------- point singulier : sommet d'un cône ---------- */
  function cone(u, v) { return [v * Math.cos(u), v * Math.sin(u), v]; }
  var uc = 0.9, vc = 0.8, M4 = cone(uc, vc), g4 = unit([Math.cos(uc), Math.sin(uc), 1]), e4 = [-Math.sin(uc), Math.cos(uc), 0];
  A['a16-x04'] = {
    titre: 'Point singulier : le sommet d\'un cône',
    repere: Object.assign({}, R0),
    objets: grille(cone, [0, 2 * Math.PI], [-1.1, 1.1], 14, 6, { de: 0 }).concat([
      { type: 'point', en: [0, 0, 0], couleur: 'rouge', rayon: 6, nom: 'O', pos: 'e', de: 1, t0: 0.1 },
      { type: 'segment', de_pt: cone(uc, -1.1), vers: cone(uc, 1.1), couleur: 'bleu', epaisseur: 2.6, de: 2, t0: 0.1 },
      { type: 'point', en: M4, couleur: 'encre', nom: 'M_0', pos: 'e', de: 2, t0: 0.2 },
      plan(M4, g4, e4, 0.45, { de: 2, t0: 0.4 })
    ]),
    lignes: [
      { tex: 'Cône $F(x,y,z)=x^2+y^2-z^2=0$ ; $\\ \\nabla F=(2x,\\ 2y,\\ -2z)$', de: 0, t0: 0.2 },
      { tex: '$\\nabla F$ ne s\'annule qu\'en $O$ : le sommet est le seul point singulier', de: 1, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: 'En un autre point, le plan tangent contient toute la génératrice (en bleu) : il est le même le long d\'une génératrice.', de: 2, t0: 0.4, petit: true, garde: true },
      { tex: 'En $O$, aucun plan ne convient : les génératrices partent dans toutes les directions.', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: 'Surface $F=0$ : point régulier $\\iff\\nabla F(M_0)\\neq0$', de: 3, t0: 0.45, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Un cône. Faites-le tourner.' },
      { duree: 2.5, pause: 2, texte: 'Où le gradient s\'annule-t-il ?' },
      { duree: 4, pause: 2.5, texte: 'Un point régulier et son plan tangent.' },
      { duree: 3, texte: 'Au sommet, pas de plan tangent.' }
    ]
  };

  /* ---------- paramétrage singulier aux pôles de la sphère ---------- */
  var th5 = 0.6;
  function lat(u) { return 1.45 * u; }
  A['a16-x05'] = {
    titre: 'Paramétrage singulier, surface régulière : les pôles',
    repere: Object.assign({}, R0),
    objets: grille(sph, [0, 2 * Math.PI], [-Math.PI / 2, Math.PI / 2], 12, 8, { de: 0 }).concat([
      { type: 'point', en: function (n, u) { return sph(th5, lat(u)); }, couleur: 'rouge', de: 1, t0: 0 },
      { type: 'vecteur', depuis: function (n, u) { return sph(th5, lat(u)); }, vers: function (n, u) { var ph = lat(u); return add(sph(th5, ph), [-Math.cos(ph) * Math.sin(th5), Math.cos(ph) * Math.cos(th5), 0], 0.8 * Rs); }, couleur: 'bleu', epaisseur: 2.6, nom: '\\partial_\\theta M', pos: 'e', de: 1, t0: 0 },
      { type: 'vecteur', depuis: function (n, u) { return sph(th5, lat(u)); }, vers: function (n, u) { var ph = lat(u); return add(sph(th5, ph), [-Math.sin(ph) * Math.cos(th5), -Math.sin(ph) * Math.sin(th5), Math.cos(ph)], 0.8 * Rs); }, couleur: 'vert', epaisseur: 2.6, nom: '\\partial_\\varphi M', pos: 'n', de: 1, t0: 0 },
      { type: 'point', en: [0, 0, Rs], couleur: 'rouge', rayon: 6, nom: 'N', pos: 'n', de: 2, t0: 0.1 },
      plan([0, 0, Rs], [1, 0, 0], [0, 1, 0], 0.5, { de: 3, t0: 0.2 })
    ]),
    lignes: [
      { tex: '$M(\\theta,\\varphi)=(R\\cos\\varphi\\cos\\theta,\\ R\\cos\\varphi\\sin\\theta,\\ R\\sin\\varphi)$ (longitude $\\theta$, latitude $\\varphi$)', de: 0, t0: 0.2, petit: true },
      { tex: '$\\|\\partial_\\theta M\\|=R\\cos\\varphi$ : le vecteur bleu raccourcit quand on monte vers le pôle', de: 1, t0: 0.3, couleur: 'bleu', garde: true },
      { tex: 'Au pôle $N$ ($\\varphi=\\frac\\pi2$) : $\\partial_\\theta M=0$, donc $\\partial_\\theta M\\wedge\\partial_\\varphi M=0$ : point singulier du paramétrage', de: 2, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'Pourtant $\\nabla F=(0,0,2R)\\neq0$ en $N$ pour $F=x^2+y^2+z^2-R^2$ : plan tangent $z=R$', de: 3, t0: 0.1, couleur: 'orange', garde: true },
      { tex: 'Singularité du paramétrage $\\neq$ singularité de la surface : changer de paramétrage ou passer par une équation', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'La sphère paramétrée par longitude et latitude.' },
      { duree: 7, pause: 1.5, texte: 'On monte le long d\'un méridien.' },
      { duree: 3, pause: 2.5, texte: 'Au pôle, les méridiens se rejoignent.' },
      { duree: 3, pause: 2, texte: 'Mais la sphère y est parfaitement lisse.' },
      { duree: 2.5, texte: 'La leçon.' }
    ]
  };

  /* ---------- surfaces de révolution ---------- */
  function revolution(id, titre, axe, rot, meridien, T, nb, lignes, etiq, vue) {
    var o = [{ type: 'droite', dir: axe, longueur: 1.7, couleur: 'violet', epaisseur: 2, pointille: '7 4', de: 0 }];
    o.push({ type: 'param', t: T, points: 80, f: meridien, couleur: 'rouge', epaisseur: 3, de: 0, t0: 0.2 });
    o.push({ type: 'param', t: T, points: 80, f: function (s, n, u) { return rot(meridien(s), 2 * Math.PI * u); }, couleur: 'rouge', epaisseur: 2, de: 1, t0: 0, jusqua: 2, reste: 0, m0: 0, m1: 1 });
    for (var i = 0; i <= nb; i++) (function (s) {
      o.push({ type: 'param', t: [0, 1], points: 60, f: function (t, n, u) { return rot(meridien(s), 2 * Math.PI * u * t); }, couleur: 'bleu', epaisseur: 1.3, de: 1, t0: 0, m0: 0, m1: 1 });
    })(T[0] + (T[1] - T[0]) * i / nb);
    for (var j = 1; j < 10; j++) (function (ang) {
      o.push({ type: 'param', t: T, points: 60, f: function (s) { return rot(meridien(s), ang); }, couleur: 'grisclair', epaisseur: 1.1, de: 2, t0: 0.05 * j });
    })(2 * Math.PI * j / 10);
    if (etiq) o.push(etiq);
    A[id] = {
      titre: titre, repere: Object.assign({}, R0, vue ? { vue: vue } : {}), objets: o, lignes: lignes,
      etapes: [
        { duree: 2.5, texte: 'Une courbe (en rouge) et un axe (en violet). Faites tourner la figure.' },
        { duree: 7, pause: 1.5, texte: 'La courbe tourne autour de l\'axe : chaque point décrit un cercle.' },
        { duree: 3, pause: 2.5, texte: 'Méridiens et parallèles.' },
        { duree: 3, texte: 'L\'équation.' }
      ]
    };
  }
  var Rt = 0.85, rt = 0.4;
  revolution('a16-x06', 'Surface de révolution d\'axe $(Oz)$ : le tore', [0, 0, 1], rotZ,
    function (s) { return [Rt + rt * Math.cos(s), 0, rt * Math.sin(s)]; }, [0, 2 * Math.PI], 10, [
      { tex: 'Cercle $\\Gamma$ du plan $(xOz)$ : centre $(R,0,0)$, rayon $r<R$ ; on le fait tourner autour de $(Oz)$', de: 0, t0: 0.2, petit: true },
      { tex: 'Chaque point de $\\Gamma$ décrit un cercle horizontal centré sur l\'axe (un parallèle).', de: 1, t0: 0.3, petit: true, garde: true },
      { tex: 'Méthode : $M(x,y,z)\\in S\\iff$ le point $\\left(\\sqrt{x^2+y^2},\\,0,\\,z\\right)$ du demi-plan méridien est sur $\\Gamma$', de: 2, t0: 0.2, garde: true },
      { tex: '$\\left(\\sqrt{x^2+y^2}-R\\right)^2+z^2=r^2$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Axe $(Oz)$ : une équation où $x$ et $y$ n\'interviennent que par $x^2+y^2$.', de: 3, t0: 0.4, petit: true, garde: true }
    ]);
  revolution('a16-x07', 'Surface de révolution d\'axe $(Ox)$', [1, 0, 0], rotX,
    function (s) { return [s, 0.45 + 0.25 * Math.cos(2.4 * s), 0]; }, [-1.2, 1.2], 12, [
      { tex: 'Courbe $\\Gamma$ du plan $(xOy)$ : $y=f(x)=0{,}45+0{,}25\\cos(2{,}4x)$, $f>0$ ; axe $(Ox)$', de: 0, t0: 0.2, petit: true },
      { tex: 'Le point d\'abscisse $x$ décrit un cercle de centre $(x,0,0)$ et de rayon $f(x)$, dans le plan orthogonal à $(Ox)$.', de: 1, t0: 0.3, petit: true, garde: true },
      { tex: 'Méthode : $M\\in S\\iff$ la distance de $M$ à l\'axe vaut $f(x)$', de: 2, t0: 0.2, garde: true },
      { tex: '$y^2+z^2=f(x)^2$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Axe $(Ox)$ : $y$ et $z$ n\'interviennent que par $y^2+z^2$.', de: 3, t0: 0.4, petit: true, garde: true }
    ], null, [-65, 18]);
  revolution('a16-x08', 'Surface de révolution d\'axe $(Oy)$', [0, 1, 0], rotY,
    function (s) { return [0.25 + 0.45 * s * s, s, 0]; }, [-1.1, 1.1], 12, [
      { tex: 'Courbe $\\Gamma$ du plan $(xOy)$ : $x=g(y)=0{,}25+0{,}45y^2$ ; axe $(Oy)$', de: 0, t0: 0.2, petit: true },
      { tex: 'Chaque point décrit un cercle dans un plan $y=$ constante, centré sur $(Oy)$.', de: 1, t0: 0.3, petit: true, garde: true },
      { tex: 'Distance à l\'axe $(Oy)$ : $\\sqrt{x^2+z^2}$, qui doit valoir $g(y)$', de: 2, t0: 0.2, garde: true },
      { tex: '$x^2+z^2=g(y)^2$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Récapitulatif : on remplace le carré de la coordonnée « horizontale » par la somme des carrés orthogonaux à l\'axe.', de: 3, t0: 0.4, petit: true, garde: true }
    ]);
  var K = unit([1, 1, 1]);
  revolution('a16-x09', 'Révolution autour d\'un axe quelconque', K, function (p, t) { return rotK(p, K, t); },
    function (s) { return [s, 0, 0]; }, [-1.2, 1.2], 8, [
      { tex: 'On fait tourner la droite $(Ox)$ autour de l\'axe $\\Delta=\\operatorname{Vect}(1,1,1)$', de: 0, t0: 0.2 },
      { tex: 'Le point $M_0=(t,0,0)$ décrit un cercle : dans le plan orthogonal à $\\Delta$ passant par $M_0$, et sur la sphère de centre $O$ passant par $M_0$.', de: 1, t0: 0.3, petit: true, garde: true },
      { tex: '$M\\in S\\iff\\exists t$, $\\ x+y+z=t$ (même plan) et $x^2+y^2+z^2=t^2$ (même sphère)', de: 2, t0: 0.2, couleur: 'bleu', garde: true },
      { tex: 'On élimine $t$ : $x^2+y^2+z^2=(x+y+z)^2$, soit $xy+yz+zx=0$ (un cône de sommet $O$)', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Méthode générale : plan orthogonal à l\'axe et sphère centrée sur l\'axe, puis élimination du paramètre.', de: 3, t0: 0.45, petit: true, garde: true }
    ]);

  /* ---------- courbe intersection : Viviani ---------- */
  var av = 0.6;
  function viv(t) { return [av * (1 + Math.cos(t)), av * Math.sin(t), 2 * av * Math.sin(t / 2)]; }
  var M10 = viv(Math.PI / 2), T10 = unit([-Math.SQRT2, 0, 1]);
  var o10 = grille(function (u, v) { return [2 * av * Math.cos(v) * Math.cos(u), 2 * av * Math.cos(v) * Math.sin(u), 2 * av * Math.sin(v)]; }, [0, 2 * Math.PI], [-Math.PI / 2, Math.PI / 2], 12, 6, { de: 0 });
  for (var k = 0; k < 12; k++) (function (t) {
    o10.push({ type: 'segment', de_pt: [av * (1 + Math.cos(t)), av * Math.sin(t), -1.3], vers: [av * (1 + Math.cos(t)), av * Math.sin(t), 1.3], couleur: '#c9b8e0', epaisseur: 1.1, de: 1, t0: 0.05 * k });
  })(2 * Math.PI * k / 12);
  o10 = o10.concat([
    { type: 'param', t: [-2 * Math.PI, 2 * Math.PI], points: 200, f: viv, couleur: 'rouge', epaisseur: 3, de: 2, t0: 0, trace: true, m0: 0, m1: 0.8 },
    { type: 'point', en: M10, couleur: 'encre', nom: 'M_0', pos: 'so', de: 3, t0: 0.1 },
    { type: 'vecteur', depuis: M10, vers: add(M10, [1, 1, Math.SQRT2], 0.35), couleur: 'bleu', epaisseur: 2.4, nom: '\\nabla F', pos: 'n', de: 3, t0: 0.2 },
    { type: 'vecteur', depuis: M10, vers: add(M10, [0, 1, 0], 0.55), couleur: 'violet', epaisseur: 2.4, nom: '\\nabla G', pos: 'e', de: 3, t0: 0.3 },
    { type: 'segment', de_pt: add(M10, T10, -0.7), vers: add(M10, T10, 0.7), couleur: 'orange', epaisseur: 2.6, de: 3, t0: 0.6 }
  ]);
  A['a16-x10'] = {
    titre: 'Courbe intersection de deux surfaces : tangente',
    repere: Object.assign({}, R0),
    objets: o10,
    lignes: [
      { tex: 'Sphère $F=x^2+y^2+z^2-4a^2=0$ et cylindre $G=(x-a)^2+y^2-a^2=0$', de: 0, t0: 0.2 },
      { tex: 'Le cylindre (en violet) passe par le centre de la sphère.', de: 1, t0: 0.4, petit: true },
      { tex: 'L\'intersection (courbe de Viviani) : $\\big(a(1+\\cos t),\\ a\\sin t,\\ 2a\\sin\\frac t2\\big)$', de: 2, t0: 0.2, couleur: 'rouge', garde: true },
      { tex: 'La tangente est orthogonale aux deux gradients : dirigée par $\\nabla F\\wedge\\nabla G$ (s\'il est non nul)', de: 3, t0: 0.1, garde: true },
      { tex: 'En $M_0=(a,a,\\sqrt2a)$ : $(1,1,\\sqrt2)\\wedge(0,1,0)=(-\\sqrt2,0,1)$', de: 3, t0: 0.5, couleur: 'orange', garde: true },
      { tex: 'Tangente à $\\{F=0\\}\\cap\\{G=0\\}$ : dirigée par $\\nabla F(M_0)\\wedge\\nabla G(M_0)$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Vérification avec le paramétrage en $t=\\frac\\pi2$ : $(-a,0,\\frac{\\sqrt2}2a)$, colinéaire.', de: 4, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une sphère. Faites tourner la figure.' },
      { duree: 2.5, pause: 1, texte: 'Un cylindre.' },
      { duree: 5, pause: 2, texte: 'Leur intersection.' },
      { duree: 4, pause: 3, texte: 'La tangente, par un produit vectoriel de gradients.' },
      { duree: 3, texte: 'À retenir.' }
    ]
  };
})();
