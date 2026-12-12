/* Chapitre 10 : espaces préhilbertiens (animations avec figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function add(a, b, k) { k = k === undefined ? 1 : k; return a.map(function (x, i) { return x + k * b[i]; }); }
  function mul(k, a) { return a.map(function (x) { return k * x; }); }
  function ps(a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); }
  function lerp(a, b, u) { return add(a, add(b, a, -1), u); }
  function angleDroit(O, u, v, d) { d = d || 0.14; return { type: 'polygone', sommets: [add(O, u, d), add(add(O, u, d), v, d), add(O, v, d)], couleur: 'gris', epaisseur: 1.3 }; }

  /* ---------- (f|g) = ∫ fg : caractère défini ---------- */
  var x0 = Math.PI / 8, x1 = 3 * Math.PI / 8;
  A['a10-x01'] = {
    titre: '$\\int_a^bfg$ est un produit scalaire : le caractère défini',
    repere: { centre: true, x: [-0.15, 3.2], y: [-0.95, 1.15] },
    objets: [
      { type: 'courbe', f: function (x) { return 0.9 * Math.sin(2 * x); }, de_x: 0, a_x: 3, couleur: 'bleu', de: 0, trace: true },
      { type: 'tex', tex: 'f', en: [2.35, -0.9], pos: 'e', couleur: 'bleu', de: 0, t0: 0.6 },
      { type: 'aire', f: function (x) { return 0.81 * Math.pow(Math.sin(2 * x), 2); }, de_x: 0, a_x: 3, couleur: 'orange', opacite: 0.25, de: 1, t0: 0.3 },
      { type: 'courbe', f: function (x) { return 0.81 * Math.pow(Math.sin(2 * x), 2); }, de_x: 0, a_x: 3, couleur: 'orange', de: 1, t0: 0.1, trace: true, m0: 0.1, m1: 0.6 },
      { type: 'tex', tex: 'f^2', en: [2.2, 0.75], pos: 'e', couleur: 'orange', de: 1, t0: 0.5 },
      { type: 'point', en: [Math.PI / 4, 0.81], couleur: 'rouge', nom: 'f(x_0)^2', pos: 'no', de: 2, t0: 0.1 },
      { type: 'rects', liste: [[x0, x1, 0.405]], couleur: 'rouge', opacite: 0.35, de: 2, t0: 0.4 },
      { type: 'tex', tex: '\\frac{f(x_0)^2}2', en: [(x0 + x1) / 2, -0.06], pos: 's', couleur: 'rouge', de: 2, t0: 0.6 }
    ],
    lignes: [
      { tex: 'Sur $E=\\mathcal C([a,b],\\mathbb R)$ : $(f|g)=\\int_a^bf(t)g(t)\\,\\mathrm dt$', de: 0, t0: 0.2 },
      { tex: 'Symétrique, bilinéaire (linéarité de l\'intégrale), positive : $(f|f)=\\int_a^bf^2\\geq0$.', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Défini : si $f(x_0)\\neq0$, par continuité $f^2\\geq\\frac{f(x_0)^2}2$ sur un intervalle $[x_0-\\delta,x_0+\\delta]$', de: 2, t0: 0.15, petit: true, garde: true },
      { tex: 'donc $\\int_a^bf^2\\geq2\\delta\\cdot\\frac{f(x_0)^2}2>0$ (aire du rectangle rouge).', de: 2, t0: 0.55, couleur: 'rouge', petit: true, garde: true },
      { tex: '$f$ continue, positive, d\'intégrale nulle sur $[a,b]$ $\\Rightarrow f=0$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'La continuité est indispensable : pour une fonction continue par morceaux, le résultat est faux.', de: 3, t0: 0.5, petit: true, couleur: 'gris', garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Le produit scalaire intégral.' },
      { duree: 3.5, pause: 1.5, texte: 'Les propriétés faciles.' },
      { duree: 5, pause: 3, texte: 'Un point où $f$ ne s\'annule pas suffit pour avoir une aire strictement positive.' },
      { duree: 3, texte: 'Le résultat à citer.' }
    ]
  };

  /* ---------- Cauchy-Schwarz par le trinôme ---------- */
  function phi(c) { return function (l) { return l * l + 2 * c * l + 1; }; }
  A['a10-x05'] = {
    titre: 'Inégalité de Cauchy-Schwarz : le trinôme',
    repere: { centre: true, x: [-2.4, 1.1], y: [-0.4, 2.3] },
    objets: [
      { type: 'courbe', f: phi(0.8), de_x: -2.4, a_x: 1.1, couleur: 'bleu', de: 1, t0: 0.2, trace: true, m0: 0.2, m1: 0.8, jusqua: 3, reste: 0.25 },
      { type: 'point', en: [-0.8, 0.36], couleur: 'bleu', de: 2, t0: 0.2, jusqua: 3, reste: 0 },
      { type: 'segment', de_pt: [-0.8, 0], vers: [-0.8, 0.36], couleur: 'bleu', pointille: '4 4', epaisseur: 1.4, de: 2, t0: 0.2, jusqua: 3, reste: 0 },
      { type: 'courbe', f: function (l, n, u) { return phi(0.8 + 0.2 * u)(l); }, de_x: -2.4, a_x: 1.1, couleur: 'rouge', de: 3, t0: 0, m0: 0.1, m1: 0.7 },
      { type: 'point', en: [-1, 0], couleur: 'rouge', de: 3, t0: 0.75 },
      { type: 'tex', tex: '\\lambda', en: [1.05, 0], pos: 's', couleur: 'gris', de: 0 }
    ],
    lignes: [
      { tex: '$\\varphi(\\lambda)=\\|x+\\lambda y\\|^2=\\|y\\|^2\\lambda^2+2\\lambda(x|y)+\\|x\\|^2$ ($y\\neq0$)', de: 0, t0: 0.2 },
      { tex: 'Trinôme toujours positif ou nul : sa courbe ne passe pas sous l\'axe.', de: 1, t0: 0.4, petit: true, garde: true },
      { tex: 'Donc discriminant $\\leq0$ : $4(x|y)^2-4\\|x\\|^2\\|y\\|^2\\leq0$, soit $|(x|y)|\\leq\\|x\\|\\,\\|y\\|$', de: 2, t0: 0.3, couleur: 'bleu', garde: true },
      { tex: 'Égalité $\\iff$ discriminant nul $\\iff\\exists\\lambda$, $x+\\lambda y=0$ : $x$ et $y$ colinéaires', de: 3, t0: 0.6, couleur: 'rouge', garde: true },
      { tex: '$|(x|y)|\\leq\\|x\\|\\,\\|y\\|$, avec égalité si et seulement si $(x,y)$ est liée', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Exemples : $\\left(\\int_0^1f\\right)^2\\leq\\int_0^1f^2$ ; $\\left(\\sum x_k\\right)^2\\leq n\\sum x_k^2$.', de: 4, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'On développe une norme au carré : un trinôme en $\\lambda$.' },
      { duree: 3.5, pause: 1.5, texte: 'Une norme est positive.' },
      { duree: 3, pause: 2.5, texte: 'Un trinôme positif a un discriminant négatif ou nul.' },
      { duree: 4, pause: 2.5, texte: 'Cas d\'égalité : la parabole touche l\'axe.' },
      { duree: 3, texte: 'À retenir, avec deux applications.' }
    ]
  };

  /* ---------- Gram-Schmidt dans R^3 ---------- */
  var v1 = [1, 1, 0], v2 = [1, 0, 1], v3 = [0, 1, 1];
  var e1 = mul(1 / Math.SQRT2, v1), w2 = add(v2, e1, -ps(v2, e1)), e2 = mul(1 / Math.sqrt(ps(w2, w2)), w2);
  var p3 = add(mul(ps(v3, e1), e1), mul(ps(v3, e2), e2)), w3 = add(v3, p3, -1), e3 = mul(1 / Math.sqrt(ps(w3, w3)), w3);
  var p2 = mul(ps(v2, e1), e1);
  A['a10-x06'] = {
    titre: 'Gram-Schmidt dans $\\mathbb R^3$',
    repere: { ortho: true, vue: [25, 20], x: [-1.5, 1.6], y: [-1.2, 1.6] },
    objets: [
      { type: 'vecteur', vers: v1, couleur: 'gris', epaisseur: 2, nom: 'v_1', pos: 's', de: 0 },
      { type: 'vecteur', vers: v2, couleur: 'gris', epaisseur: 2, nom: 'v_2', pos: 'e', de: 0 },
      { type: 'vecteur', vers: v3, couleur: 'gris', epaisseur: 2, nom: 'v_3', pos: 'n', de: 0 },
      { type: 'vecteur', vers: e1, couleur: 'bleu', epaisseur: 3, nom: 'e_1', pos: 'se', de: 1, t0: 0.3 },
      { type: 'vecteur', vers: p2, couleur: 'orange', epaisseur: 1.6, pointille: '4 4', de: 2, t0: 0.1, jusqua: 3, reste: 0.3 },
      { type: 'segment', de_pt: p2, vers: v2, couleur: 'orange', epaisseur: 1.6, pointille: '4 4', de: 2, t0: 0.25, jusqua: 3, reste: 0.3 },
      { type: 'vecteur', vers: w2, couleur: 'orange', epaisseur: 2, de: 2, t0: 0.45, jusqua: 3, reste: 0.3 },
      { type: 'vecteur', vers: e2, couleur: 'orange', epaisseur: 3, nom: 'e_2', pos: 'n', de: 2, t0: 0.7 },
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return add(mul(1.3 * Math.cos(t), e1), mul(1.3 * Math.sin(t), e2)); }, couleur: 'bleu', remplir: 0.08, epaisseur: 1, pointille: '4 5', de: 3, t0: 0.05 },
      { type: 'segment', de_pt: p3, vers: v3, couleur: 'vert', epaisseur: 1.6, pointille: '4 4', de: 3, t0: 0.3 },
      { type: 'vecteur', vers: p3, couleur: 'vert', epaisseur: 1.6, pointille: '4 4', de: 3, t0: 0.2 },
      { type: 'vecteur', vers: e3, couleur: 'vert', epaisseur: 3, nom: 'e_3', pos: 'n', de: 3, t0: 0.6 }
    ],
    lignes: [
      { tex: '$v_1=(1,1,0)$, $v_2=(1,0,1)$, $v_3=(0,1,1)$', de: 0, t0: 0.2 },
      { tex: '$e_1=\\frac{v_1}{\\|v_1\\|}=\\frac1{\\sqrt2}(1,1,0)$', de: 1, t0: 0.2, couleur: 'bleu', garde: true },
      { tex: '$w_2=v_2-(v_2|e_1)e_1=(\\frac12,-\\frac12,1)$, $\\ e_2=\\frac1{\\sqrt6}(1,-1,2)$', de: 2, t0: 0.3, couleur: 'orange', garde: true },
      { tex: '$w_3=v_3-(v_3|e_1)e_1-(v_3|e_2)e_2=\\frac23(-1,1,1)$, $\\ e_3=\\frac1{\\sqrt3}(-1,1,1)$', de: 3, t0: 0.4, couleur: 'vert', garde: true },
      { tex: 'À chaque étape : on retire la projection sur ce qui est déjà construit, puis on normalise ; $\\operatorname{Vect}(e_1,\\dots,e_k)=\\operatorname{Vect}(v_1,\\dots,v_k)$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Contrôle : $(e_i|e_j)=0$ pour $i\\neq j$ (ici $e_3$ est normal au plan $\\operatorname{Vect}(v_1,v_2)$).', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une base quelconque. Faites tourner la figure.' },
      { duree: 2.5, pause: 1.5, texte: 'On normalise le premier vecteur.' },
      { duree: 5, pause: 2.5, texte: 'On retire à $v_2$ sa projection sur $e_1$, puis on normalise.' },
      { duree: 5, pause: 3, texte: 'On retire à $v_3$ sa projection sur le plan $(e_1,e_2)$.' },
      { duree: 3, texte: 'Le procédé.' }
    ]
  };

  /* ---------- projection sur une droite ---------- */
  var u = [2, 1], xx = [0.8, 1.8], pd = mul(ps(xx, u) / ps(u, u), u);
  A['a10-x08'] = {
    titre: 'Projection orthogonale sur une droite',
    repere: { ortho: true, x: [-0.8, 3], y: [-0.5, 2.1] },
    objets: [
      { type: 'droite', dir: mul(1 / Math.sqrt(5), u), longueur: 5, couleur: 'bleu', epaisseur: 1.8, nom: 'D', posNom: [2.7, 1.35], pos: 'se', de: 0 },
      { type: 'vecteur', vers: u, couleur: 'bleu', epaisseur: 2.4, nom: 'u', pos: 'se', de: 0, t0: 0.3 },
      { type: 'vecteur', vers: xx, couleur: 'encre', nom: 'x', pos: 'n', de: 1, t0: 0.1 },
      { type: 'segment', de_pt: xx, vers: pd, couleur: 'rouge', epaisseur: 1.8, pointille: '5 4', de: 2, t0: 0.2 },
      { type: 'vecteur', vers: pd, couleur: 'orange', epaisseur: 3, nom: 'p(x)', pos: 'se', de: 2, t0: 0.5 },
      ext(angleDroit(pd, mul(-1 / Math.sqrt(5), u), mul(1 / Math.sqrt(ps(add(xx, pd, -1), add(xx, pd, -1))), add(xx, pd, -1))), { de: 2, t0: 0.6 }),
      { type: 'tex', tex: 'x-p(x)', en: lerp(xx, pd, 0.5), pos: 'ne', couleur: 'rouge', de: 3, t0: 0.2 }
    ],
    lignes: [
      { tex: '$D=\\operatorname{Vect}(u)$, $u=(2,1)$ ; $x=(0{,}8;\\ 1{,}8)$', de: 0, t0: 0.4 },
      { tex: 'On cherche $p(x)=\\lambda u$ avec $x-\\lambda u\\perp u$ : $(x|u)-\\lambda\\|u\\|^2=0$', de: 1, t0: 0.3, garde: true },
      { tex: '$p(x)=\\frac{(x|u)}{\\|u\\|^2}\\,u=\\frac{3{,}4}{5}(2,1)=(1{,}36;\\ 0{,}68)$', de: 2, t0: 0.3, couleur: 'orange', garde: true },
      { tex: '$d(x,D)=\\|x-p(x)\\|$, et par Pythagore $\\|x\\|^2=\\|p(x)\\|^2+d(x,D)^2$', de: 3, t0: 0.3, couleur: 'rouge', garde: true },
      { tex: '$p_D(x)=\\frac{(x|u)}{\\|u\\|^2}\\,u$ ; avec $u$ unitaire : $(x|u)\\,u$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une droite vectorielle.' },
      { duree: 3, pause: 2, texte: 'La projection est caractérisée par l\'orthogonalité.' },
      { duree: 3.5, pause: 2, texte: 'On trouve $\\lambda$ immédiatement.' },
      { duree: 3, pause: 2, texte: 'La distance à la droite.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };
  function ext(o, b) { for (var k in b) o[k] = b[k]; return o; }

  /* ---------- projection sur un hyperplan ---------- */
  var nH = [1, 1, 1], xH = [1, 0.4, 1.4], pH = add(xH, nH, -ps(xH, nH) / 3);
  var a = [1 / Math.SQRT2, -1 / Math.SQRT2, 0], b = [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)];
  A['a10-x09'] = {
    titre: 'Projection sur un plan de normale $n$',
    repere: { ortho: true, vue: [30, 18], x: [-1.6, 1.8], y: [-1.3, 1.9] },
    objets: [
      { type: 'param', t: [0, 2 * Math.PI], f: function (t) { return add(mul(1.5 * Math.cos(t), a), mul(1.5 * Math.sin(t), b)); }, couleur: 'bleu', remplir: 0.1, epaisseur: 1.2, de: 0 },
      { type: 'tex', tex: 'H', en: mul(1.45, b), pos: 's', couleur: 'bleu', de: 0, t0: 0.3 },
      { type: 'vecteur', vers: mul(1 / Math.sqrt(3), nH), couleur: 'violet', epaisseur: 2.6, nom: 'n', pos: 'n', de: 0, t0: 0.4 },
      { type: 'vecteur', vers: xH, couleur: 'encre', nom: 'x', pos: 'e', de: 1, t0: 0.1 },
      { type: 'segment', de_pt: xH, vers: pH, couleur: 'violet', epaisseur: 1.8, pointille: '5 4', de: 2, t0: 0.2 },
      { type: 'vecteur', vers: pH, couleur: 'orange', epaisseur: 3, nom: 'p(x)', pos: 's', de: 2, t0: 0.5 }
    ],
    lignes: [
      { tex: '$H:\\ x+y+z=0$, de vecteur normal $n=(1,1,1)$ ; $\\ x=(1;\\ 0{,}4;\\ 1{,}4)$', de: 0, t0: 0.3 },
      { tex: '$x-p(x)$ est colinéaire à $n$ : on retire à $x$ sa composante sur $n$.', de: 1, t0: 0.4, petit: true, garde: true },
      { tex: '$p(x)=x-\\frac{(x|n)}{\\|n\\|^2}\\,n=x-\\frac{2{,}8}3(1,1,1)$', de: 2, t0: 0.3, couleur: 'orange', garde: true },
      { tex: '$d(x,H)=\\frac{|(x|n)|}{\\|n\\|}=\\frac{2{,}8}{\\sqrt3}$', de: 3, t0: 0.2, couleur: 'violet', garde: true },
      { tex: '$p_H(x)=x-\\frac{(x|n)}{\\|n\\|^2}\\,n$, $\\ d(x,H)=\\frac{|(x|n)|}{\\|n\\|}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Pour un hyperplan, une seule projection sur la droite normale suffit.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Un plan de $\\mathbb R^3$ et sa normale. Faites tourner la figure.' },
      { duree: 2.5, pause: 1.5, texte: 'Un vecteur à projeter.' },
      { duree: 4, pause: 2.5, texte: 'On passe par la projection sur la normale.' },
      { duree: 3, pause: 2, texte: 'La distance au plan.' },
      { duree: 2.5, texte: 'À retenir.' }
    ]
  };

  /* ---------- minimisation ---------- */
  var gaps = [];
  for (var k = 0; k <= 10; k++) (function (t) {
    gaps.push({ type: 'segment', de_pt: [t, t * t], vers: [t, t - 1 / 6], couleur: 'rouge', epaisseur: 1.3, de: 3, t0: 0.2 + 0.03 * k });
  })(k / 10);
  A['a10-x12'] = {
    titre: '$\\min\\int_0^1(t^2-at-b)^2\\,\\mathrm dt$ : une distance',
    repere: { centre: true, x: [-0.15, 1.2], y: [-0.3, 1.12] },
    objets: [
      { type: 'courbe', f: function (t) { return t * t; }, de_x: 0, a_x: 1, couleur: 'bleu', de: 0, trace: true },
      { type: 'tex', tex: 't^2', en: [1, 1], pos: 'e', couleur: 'bleu', de: 0, t0: 0.6 },
      { type: 'courbe', f: function (t, n, u) { var al = 0.4 + 0.6 * u, be = 0.25 - (0.25 + 1 / 6) * u; return al * t + be; }, de_x: 0, a_x: 1, couleur: 'orange', de: 1, t0: 0.1, m0: 0.2, m1: 0.9, jusqua: 3, reste: 0 },
      { type: 'courbe', f: function (t) { return t - 1 / 6; }, de_x: 0, a_x: 1, couleur: 'rouge', de: 3, t0: 0 },
      { type: 'tex', tex: 't-\\frac16', en: [1, 5 / 6], pos: 'se', couleur: 'rouge', de: 3, t0: 0.1 }
    ].concat(gaps),
    lignes: [
      { tex: 'Sur $\\mathbb R_2[X]$, $(P|Q)=\\int_0^1PQ$ : on cherche $d(X^2,\\mathbb R_1[X])^2=\\min_{a,b}\\|X^2-aX-b\\|^2$', de: 0, t0: 0.2, petit: true },
      { tex: 'Le minimum est atteint pour $aX+b=p(X^2)$, projeté orthogonal sur $\\mathbb R_1[X]$.', de: 1, t0: 0.5, petit: true, garde: true },
      { tex: '$X^2-aX-b\\perp1$ et $\\perp X$ : $\\ \\frac13-\\frac a2-b=0$, $\\ \\frac14-\\frac a3-\\frac b2=0$', de: 2, t0: 0.2, garde: true },
      { tex: 'Donc $a=1$, $b=-\\frac16$ : $p(X^2)=X-\\frac16$', de: 3, t0: 0.1, couleur: 'rouge', garde: true },
      { tex: '$\\min=(X^2\\,|\\,X^2-X+\\tfrac16)=\\frac15-\\frac14+\\frac1{18}=\\frac1{180}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Astuce : $\\|x-p\\|^2=(x\\,|\\,x-p)$ car $x-p\\perp p$.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2.5, texte: 'Approcher $t^2$ par une fonction affine, au sens de l\'intégrale.' },
      { duree: 5, pause: 1.5, texte: 'On cherche la meilleure droite.' },
      { duree: 3, pause: 2.5, texte: 'Deux conditions d\'orthogonalité.' },
      { duree: 3, pause: 2, texte: 'La meilleure approximation affine.' },
      { duree: 3, texte: 'La valeur du minimum.' }
    ]
  };

  /* ---------- parallélogramme et Pythagore ---------- */
  var X = [2, 0.5], Y0 = [0.6, 1.5], Y1 = [-0.375, 1.5];
  function Yu(u) { return lerp(Y0, Y1, u); }
  function para(Yf, base) {
    var L = [
      { type: 'vecteur', vers: X, couleur: 'bleu', nom: 'x', pos: 's' },
      { type: 'vecteur', vers: Yf, couleur: 'orange', nom: 'y', pos: 'no' },
      { type: 'segment', de_pt: X, vers: function (n, u) { return add(X, typeof Yf === 'function' ? Yf(n, u) : Yf); }, couleur: 'gris', epaisseur: 1.3, pointille: '4 4' },
      { type: 'segment', de_pt: Yf, vers: function (n, u) { return add(X, typeof Yf === 'function' ? Yf(n, u) : Yf); }, couleur: 'gris', epaisseur: 1.3, pointille: '4 4' },
      { type: 'vecteur', vers: function (n, u) { return add(X, typeof Yf === 'function' ? Yf(n, u) : Yf); }, couleur: 'vert', nom: 'x+y', pos: 'ne' },
      { type: 'vecteur', depuis: Yf, vers: X, couleur: 'rouge', nom: 'x-y', pos: 'e', milieu: true }
    ];
    return L.map(function (o) { return ext(o, base); });
  }
  var objP = para(Y0, { de: 0, jusqua: 3, reste: 0 }).concat(para(function (n, u) { return Yu(u); }, { de: 3, t0: 0, t1: 0.02, m0: 0.1, m1: 0.6 }));
  objP[4].de = 1; objP[4].t0 = 0.2; objP[5].de = 1; objP[5].t0 = 0.5;
  objP.push(ext(angleDroit([0, 0], [1, 0.25].map(function (z) { return z / Math.hypot(1, 0.25); }), [-0.2425, 0.9701], 0.2), { de: 3, t0: 0.7 }));
  A['a10-x13'] = {
    titre: 'Identité du parallélogramme et Pythagore',
    repere: { ortho: true, x: [-0.7, 2.9], y: [-0.4, 2.2] },
    objets: objP,
    lignes: [
      { tex: '$\\|x\\pm y\\|^2=\\|x\\|^2\\pm2(x|y)+\\|y\\|^2$', de: 0, t0: 0.2 },
      { tex: 'Les deux diagonales du parallélogramme : $x+y$ et $x-y$.', de: 1, t0: 0.6, petit: true, garde: true },
      { tex: 'Somme : $\\|x+y\\|^2+\\|x-y\\|^2=2\\left(\\|x\\|^2+\\|y\\|^2\\right)$ (identité du parallélogramme)', de: 2, t0: 0.1, couleur: 'vert', garde: true },
      { tex: 'Différence : $(x|y)=\\frac14\\left(\\|x+y\\|^2-\\|x-y\\|^2\\right)$ (polarisation)', de: 2, t0: 0.5, couleur: 'rouge', garde: true },
      { tex: 'Si $x\\perp y$ : rectangle, diagonales de même longueur, $\\|x+y\\|^2=\\|x\\|^2+\\|y\\|^2$', de: 3, t0: 0.7, garde: true },
      { tex: 'Pythagore : $x\\perp y\\iff\\|x+y\\|^2=\\|x\\|^2+\\|y\\|^2$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Deux vecteurs.' },
      { duree: 3, pause: 1.5, texte: 'Le parallélogramme et ses diagonales.' },
      { duree: 3.5, pause: 3, texte: 'On ajoute et on soustrait les deux développements.' },
      { duree: 4.5, pause: 2.5, texte: 'Quand $x$ et $y$ sont orthogonaux.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };
})();
