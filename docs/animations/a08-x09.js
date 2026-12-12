/* Chapitre 8 : les six cas de branches infinies. */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function branche(id, o) {
    A[id] = {
      titre: o.titre,
      repere: o.repere,
      objets: o.courbes.map(function (c) {
        return { type: 'param', t: c.t, f: o.f, couleur: 'bleu', points: c.points || 300, de: 0, t0: 0.1, trace: true, m0: 0.1, m1: 0.9 };
      }).concat(o.objets),
      lignes: [{ tex: o.eq, de: 0, t0: 0.4 }].concat(o.calc.map(function (l, i) {
        return { tex: l, de: 1, t0: 0.1 + 0.3 * i, garde: true, couleur: i === o.calc.length - 1 ? 'rouge' : undefined };
      })).concat(o.extra ? [{ tex: o.extra, de: 2, t0: 0.1, petit: true, garde: true }] : []).concat([
        { tex: o.regle, de: 2, t0: o.extra ? 0.5 : 0.1, encadre: true, petit: true, garde: true }
      ]),
      etapes: [
        { duree: 4, texte: 'La courbe et sa branche infinie.' },
        { duree: 5, pause: 3, texte: 'On étudie les limites de $x$, de $y$, puis de $\\frac yx$ si besoin.' },
        { duree: 3, texte: 'Le cas général.' }
      ]
    };
  }
  function asym(par, dir, de) { return { type: 'droite', par: par, dir: dir, longueur: 30, couleur: 'rouge', epaisseur: 1.8, pointille: '7 5', de: de === undefined ? 1 : de, t0: 0.85 }; }

  branche('a08-x04', {
    titre: 'Branches infinies (1) : asymptote verticale',
    repere: { centre: true, x: [-0.5, 1.6], y: [-3.3, 3.3] },
    f: function (t) { return [t * t / (1 + t * t), t]; },
    courbes: [{ t: [-3.6, 3.6] }],
    objets: [asym([1, 0], [0, 1]), { type: 'tex', tex: 'x=1', en: [1, 2.6], pos: 'e', couleur: 'rouge', de: 1, t0: 0.9 }],
    eq: '$x(t)=\\frac{t^2}{1+t^2}$, $\\ y(t)=t$',
    calc: ['Quand $t\\to\\pm\\infty$ : $x(t)\\to1$ et $y(t)\\to\\pm\\infty$', 'Asymptote verticale $x=1$'],
    extra: 'Position : $x(t)-1=-\\frac1{1+t^2}<0$, la courbe est à gauche.',
    regle: '$x\\to x_0$ et $y\\to\\pm\\infty$ : asymptote verticale $x=x_0$'
  });
  branche('a08-x05', {
    titre: 'Branches infinies (2) : asymptote horizontale',
    repere: { centre: true, x: [-9, 9], y: [-0.3, 1.35] },
    f: function (t) { return [t + 1 / t, 1 / (1 + t * t)]; },
    courbes: [{ t: [0.115, 8.5] }, { t: [-8.5, -0.115] }],
    objets: [asym([0, 1], [1, 0]), { type: 'tex', tex: 'y=1', en: [-8.5, 1], pos: 'n', couleur: 'rouge', de: 1, t0: 0.9 }],
    eq: '$x(t)=t+\\frac1t$, $\\ y(t)=\\frac1{1+t^2}$',
    calc: ['$t\\to0^+$ : $x\\to+\\infty$, $y\\to1$ ; $\\ t\\to+\\infty$ : $x\\to+\\infty$, $y\\to0$', 'Deux asymptotes horizontales : $y=1$ et $y=0$'],
    extra: 'Symétrie : $t\\mapsto-t$ donne le symétrique par rapport à $(Oy)$.',
    regle: '$x\\to\\pm\\infty$ et $y\\to y_0$ : asymptote horizontale $y=y_0$'
  });
  branche('a08-x06', {
    titre: 'Branches infinies (3) : branche parabolique de direction $(Oy)$',
    repere: { centre: true, x: [-0.6, 3.1], y: [-4.4, 4.4] },
    f: function (t) { return [t * t, t * t * t]; },
    courbes: [{ t: [-1.62, 1.62] }],
    objets: [
      { type: 'vecteur', depuis: [2.75, 2.4], vers: [2.75, 3.9], couleur: 'rouge', de: 1, t0: 0.85 },
      { type: 'vecteur', depuis: [2.75, -2.4], vers: [2.75, -3.9], couleur: 'rouge', de: 1, t0: 0.85 }
    ],
    eq: '$x(t)=t^2$, $\\ y(t)=t^3$',
    calc: ['$t\\to\\pm\\infty$ : $x\\to+\\infty$, $y\\to\\pm\\infty$ ; on regarde $\\frac yx=t\\to\\pm\\infty$', 'Branche parabolique de direction $(Oy)$'],
    regle: '$\\frac yx\\to\\pm\\infty$ : branche parabolique de direction $(Oy)$, comme $y=x^2$'
  });
  branche('a08-x07', {
    titre: 'Branches infinies (4) : branche parabolique de direction $(Ox)$',
    repere: { centre: true, x: [-0.6, 4.6], y: [-2.4, 2.4] },
    f: function (t) { return [t * t, t]; },
    courbes: [{ t: [-2.1, 2.1] }],
    objets: [
      { type: 'vecteur', depuis: [2.9, 2.05], vers: [4.3, 2.05], couleur: 'rouge', de: 1, t0: 0.85 },
      { type: 'vecteur', depuis: [2.9, -2.05], vers: [4.3, -2.05], couleur: 'rouge', de: 1, t0: 0.85 }
    ],
    eq: '$x(t)=t^2$, $\\ y(t)=t$',
    calc: ['$t\\to\\pm\\infty$ : $x\\to+\\infty$, $y\\to\\pm\\infty$ ; $\\ \\frac yx=\\frac1t\\to0$', 'Branche parabolique de direction $(Ox)$'],
    regle: '$\\frac yx\\to0$ : branche parabolique de direction $(Ox)$, comme $y=\\sqrt x$'
  });
  branche('a08-x08', {
    titre: 'Branches infinies (5) : asymptote oblique',
    repere: { ortho: true, x: [-4.2, 4.2], y: [-3.6, 3.9] },
    f: function (t) { var d = 1 + t * t * t; return [3 * t / d, 3 * t * t / d]; },
    courbes: [{ t: [-0.93, 2.5], points: 500 }, { t: [2.5, 60], points: 200 }, { t: [-60, -1.08], points: 500 }],
    objets: [asym([0, -1], [Math.SQRT1_2, -Math.SQRT1_2]), { type: 'tex', tex: 'x+y+1=0', en: [2.6, -3.6], pos: 'e', couleur: 'rouge', de: 1, t0: 0.9 }],
    eq: 'Folium : $x(t)=\\frac{3t}{1+t^3}$, $\\ y(t)=\\frac{3t^2}{1+t^3}$, $\\ t\\to-1$',
    calc: ['$\\frac yx=t\\to-1$, puis $y+x=\\frac{3t}{1-t+t^2}\\to-1$', 'Asymptote $y=-x-1$'],
    extra: 'Position : $x+y+1=\\frac{(t+1)^2}{1-t+t^2}\\geq0$ : la courbe est au-dessus.',
    regle: '$\\frac yx\\to a$ et $y-ax\\to b$ : asymptote $y=ax+b$ ; le signe de $y-ax-b$ donne la position'
  });
  branche('a08-x09', {
    titre: 'Branches infinies (6) : branche parabolique de direction $y=ax$',
    repere: { centre: true, x: [-0.7, 5.3], y: [-0.9, 7.4] },
    f: function (t) { return [t * t, t * t + t]; },
    courbes: [{ t: [-2.25, 2.25] }],
    objets: [asym([0, 0], [Math.SQRT1_2, Math.SQRT1_2]), { type: 'tex', tex: 'y=x', en: [4.6, 4.6], pos: 'se', couleur: 'rouge', de: 1, t0: 0.9 }],
    eq: '$x(t)=t^2$, $\\ y(t)=t^2+t$',
    calc: ['$\\frac yx=1+\\frac1t\\to1$, mais $y-x=t\\to\\pm\\infty$', 'Branche parabolique de direction $y=x$ (pas d\'asymptote)'],
    regle: '$\\frac yx\\to a$ et $y-ax\\to\\pm\\infty$ : branche parabolique de direction $y=ax$'
  });
})();
