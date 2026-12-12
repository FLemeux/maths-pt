/* Critère des séries alternées : sommes partielles paires et impaires adjacentes. */
(window.ANIMS = window.ANIMS || {})['a01-x05'] = (function () {
  var N = 16, S = [0];
  for (var k = 1; k <= N; k++) S.push(S[k - 1] + (k % 2 ? 1 : -1) / k);
  var objets = [
    { type: 'segment', de_pt: [0.5, Math.LN2], vers: [N + 0.6, Math.LN2], couleur: 'rouge', epaisseur: 1.4, pointille: '6 5', de: 3 },
    { type: 'texte', texte: 'ln 2', x: N - 0.2, y: Math.LN2 + 0.025, couleur: 'rouge', de: 3 }
  ];
  for (var j = 1; j < N; j++)
    objets.push({ type: 'segment', de_pt: [j, S[j]], vers: [j + 1, S[j + 1]], couleur: 'grisclair', epaisseur: 1.4, de: 0, t0: 0.05 + 0.85 * j / N, t1: 0.1 + 0.85 * j / N });
  for (var i = 1; i <= N; i++) {
    objets.push({ type: 'point', en: [i, S[i]], couleur: 'gris', rayon: 3.5, de: 0, t0: 0.05 + 0.85 * i / N, t1: 0.1 + 0.85 * i / N, jusqua: 1, reste: 0 });
    objets.push({ type: 'point', en: [i, S[i]], couleur: i % 2 ? 'orange' : 'bleu', rayon: 4.5, de: 1, t0: i % 2 ? 0.55 : 0.05, t1: i % 2 ? 0.75 : 0.25 });
  }
  return {
    titre: 'Critère des séries alternées : $\\sum\\frac{(-1)^{k+1}}{k}$',
    repere: {
      x: [0, N + 1], y: [0.45, 1.05], marge: 60,
      xticks: (function () { var T = []; for (var k = 1; k <= N; k++) T.push([k, k % 5 === 0 || k === 1 ? String(k) : '']); return T; })(),
      yticks: [[0.5, '0,5'], [1, '1']]
    },
    objets: objets,
    lignes: [
      { tex: '$S_n=\\sum_{k=1}^{n}\\frac{(-1)^{k+1}}{k}$ : la suite zigzague.', de: 0, t0: 0.3, petit: true },
      { tex: '$S_{2n+2}-S_{2n}=\\frac1{2n+1}-\\frac1{2n+2}\\geq0$ : $(S_{2n})$ croît', de: 1, t0: 0.25, couleur: 'bleu', garde: true },
      { tex: '$S_{2n+3}-S_{2n+1}=-\\frac1{2n+2}+\\frac1{2n+3}\\leq0$ : $(S_{2n+1})$ décroît', de: 1, t0: 0.75, couleur: 'orange', garde: true },
      { tex: '$S_{2n+1}-S_{2n}=\\frac1{2n+1}\\to0$ : suites adjacentes, même limite $S$.', de: 2, t0: 0.2, garde: true },
      { tex: '$S$ est entre $S_n$ et $S_{n+1}$ : $|S-S_n|\\leq\\frac1{n+1}$', de: 3, t0: 0.3, garde: true },
      { tex: 'Si $|u_n|$ décroît vers $0$, $\\sum(-1)^nu_n$ converge et $|R_n|\\leq|u_{n+1}|$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 5, pause: 2, texte: 'Les sommes partielles montent, descendent, montent… de moins en moins.' },
      { duree: 4, pause: 3, texte: 'Les sommes d\'indice pair montent, celles d\'indice impair descendent.' },
      { duree: 3, pause: 2.5, texte: 'L\'écart entre deux sommes consécutives tend vers $0$.' },
      { duree: 3, pause: 2.5, texte: 'La limite (ici $\\ln2$) est toujours coincée entre deux sommes consécutives.' },
      { duree: 3, texte: 'Le critère, en général.' }
    ]
  };
})();
