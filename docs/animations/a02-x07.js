/* Changement de variable dans une intégrale généralisée : ∫_0^{+∞} e^{-√t} dt. */
(window.ANIMS = window.ANIMS || {})['a02-x07'] = (function () {
  var f = function (t) { return Math.exp(-Math.sqrt(t)); }, g = function (u) { return 2 * u * Math.exp(-u); };
  return {
    titre: 'Changement de variable : $\\int_0^{+\\infty}e^{-\\sqrt t}\\,\\mathrm dt$',
    repere: { x: [0, 12.5], y: [0, 1.1], marge: 46, xticks: [[1, '1'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']], yticks: [[1, '1'], [0.5, '0,5']] },
    objets: [
      { type: 'courbe', f: f, de_x: 0, a_x: 12.4, couleur: 'bleu', de: 0, trace: true },
      { type: 'aire', f: f, de_x: 0, a_x: 12.4, couleur: 'bleu', opacite: 0.2, de: 0, t0: 0.6 },
      { type: 'tex', tex: 'e^{-\\sqrt t}', en: [6, 0.14], pos: 'ne', couleur: 'bleu', de: 0, t0: 0.6 },
      { type: 'courbe', f: g, de_x: 0, a_x: 12.4, couleur: 'orange', de: 2, trace: true },
      { type: 'aire', f: g, de_x: 0, a_x: 12.4, couleur: 'orange', opacite: 0.2, de: 2, t0: 0.6 },
      { type: 'tex', tex: '2ue^{-u}', en: [1.2, 0.76], pos: 'ne', couleur: 'orange', de: 2, t0: 0.6 }
    ],
    lignes: [
      { tex: '$\\varphi:u\\mapsto u^2$ est une bijection $\\mathcal C^1$ strictement croissante de $]0,+\\infty[$ sur $]0,+\\infty[$.', de: 1, t0: 0.1, petit: true },
      { tex: '$t=u^2$, $\\ \\mathrm dt=2u\\,\\mathrm du$ : $\\int_0^{+\\infty}e^{-\\sqrt t}\\mathrm dt$ et $\\int_0^{+\\infty}2ue^{-u}\\mathrm du$ sont de même nature et égales.', de: 1, t0: 0.5, garde: true },
      { tex: '$\\int_0^{+\\infty}2ue^{-u}\\mathrm du=2\\,\\Gamma(2)=2$', de: 2, t0: 0.85, couleur: 'orange', garde: true },
      { tex: 'Les deux aires valent $2$, bien que les courbes soient différentes.', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: 'Changement de variable : $\\varphi$ bijective, $\\mathcal C^1$, strictement monotone', de: 3, t0: 0.4, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 3, texte: 'L\'aire sous $e^{-\\sqrt t}$ : la racine empêche un calcul direct.' },
      { duree: 4, pause: 3, texte: 'On pose $t=u^2$ : le théorème de changement de variable pour les intégrales généralisées s\'applique.' },
      { duree: 4, pause: 3, texte: 'Nouvelle fonction, même aire : une IPP (ou $\\Gamma(2)=1$) conclut.' },
      { duree: 3, texte: 'Les hypothèses à vérifier.' }
    ]
  };
})();
