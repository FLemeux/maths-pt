/* Chapitre 15 : intégrales à paramètre (animations avec figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  function famille(f, liste, de, coul, x0, x1) {
    return liste.map(function (x, i) {
      return { type: 'courbe', f: function (t) { return f(x, t); }, de_x: x0, a_x: x1, couleur: coul, epaisseur: 1.8, points: 240, de: de, t0: 0.05 + 0.6 * i / liste.length, t1: 0.15 + 0.6 * i / liste.length };
    });
  }

  /* ---------- continuité : domination ---------- */
  function phi1(t) { return 1 / (1 + t * t); }
  A['a15-x01'] = {
    titre: 'Continuité d\'une intégrale à paramètre : la domination',
    repere: { centre: true, x: [-0.3, 6.2], y: [-0.08, 1.12] },
    objets: famille(function (x, t) { return Math.exp(-x * t) / (1 + t * t); }, [2, 1, 0.5, 0.2], 1, 'bleu', 0, 6.2).concat([
      { type: 'aire', f: phi1, de_x: 0, a_x: 6.2, couleur: 'rouge', opacite: 0.1, de: 2, t0: 0.3 },
      { type: 'courbe', f: phi1, de_x: 0, a_x: 6.2, couleur: 'rouge', epaisseur: 2.6, pointille: '7 4', de: 2, t0: 0.1 },
      { type: 'tex', tex: '\\varphi(t)=\\frac1{1+t^2}', en: [1.2, 0.45], pos: 'ne', couleur: 'rouge', de: 2, t0: 0.4 },
      { type: 'tex', tex: 'x=2', en: [0.55, 0.22], pos: 'so', couleur: 'bleu', de: 1, t0: 0.3 }
    ]),
    lignes: [
      { tex: '$F(x)=\\int_0^{+\\infty}\\frac{e^{-xt}}{1+t^2}\\,\\mathrm dt$, $\\ x\\geq0$', de: 0, t0: 0.2 },
      { tex: 'Les fonctions $t\\mapsto f(x,t)$, pour plusieurs valeurs de $x$ :', de: 1, t0: 0.05, petit: true },
      { tex: 'toutes sous une même fonction intégrable : $|f(x,t)|\\leq\\frac1{1+t^2}=\\varphi(t)$, indépendante de $x$', de: 2, t0: 0.4, couleur: 'rouge', garde: true },
      { tex: 'Hypothèses : $x\\mapsto f(x,t)$ continue pour tout $t$ ; $t\\mapsto f(x,t)$ continue par morceaux ; domination $|f(x,t)|\\leq\\varphi(t)$, $\\varphi$ intégrable', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: 'Alors $F$ est continue sur $[0,+\\infty[$ ; par exemple $F(x)\\underset{x\\to0}{\\longrightarrow}F(0)=\\frac\\pi2$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une intégrale qui dépend de $x$.' },
      { duree: 5, pause: 1.5, texte: 'Une courbe par valeur de $x$.' },
      { duree: 3.5, pause: 2.5, texte: 'Le « toit » commun : la fonction dominante.' },
      { duree: 3, pause: 2.5, texte: 'Les trois hypothèses du théorème.' },
      { duree: 2.5, texte: 'Conclusion.' }
    ]
  };

  /* ---------- domination locale : Gamma ---------- */
  var a = 0.6, b = 3;
  function g(x, t) { return Math.pow(t, x - 1) * Math.exp(-t); }
  function phi3(t) { return t <= 1 ? g(a, t) : g(b, t); }
  A['a15-x03'] = {
    titre: 'Domination sur les segments : la fonction $\\Gamma$',
    repere: { centre: true, x: [-0.3, 7.2], y: [-0.1, 1.75] },
    objets: famille(g, [0.6, 1, 1.5, 2, 2.5, 3], 1, 'bleu', 0.02, 7.2).concat([
      { type: 'courbe', f: phi3, de_x: 0.02, a_x: 7.2, couleur: 'rouge', epaisseur: 2.8, pointille: '7 4', points: 300, de: 2, t0: 0.2 },
      { type: 'segment', de_pt: [1, 0], vers: [1, 1.7], couleur: 'gris', epaisseur: 1.2, pointille: '3 4', de: 2, t0: 0.1 },
      { type: 'tex', tex: 't^{a-1}e^{-t}', en: [0.25, 1.5], pos: 'e', couleur: 'rouge', de: 2, t0: 0.5 },
      { type: 'tex', tex: 't^{b-1}e^{-t}', en: [3.1, 0.25], pos: 'ne', couleur: 'rouge', de: 2, t0: 0.6 }
    ]),
    lignes: [
      { tex: '$\\Gamma(x)=\\int_0^{+\\infty}t^{x-1}e^{-t}\\,\\mathrm dt$, $\\ x>0$', de: 0, t0: 0.2 },
      { tex: 'Courbes pour $x\\in[a,b]=[0{,}6;\\ 3]$ : plus $x$ est petit, plus elles montent près de $0$.', de: 1, t0: 0.6, petit: true },
      { tex: 'Pour $x\\in[a,b]$ : $t^{x-1}\\leq t^{a-1}$ si $t\\leq1$, $\\ t^{x-1}\\leq t^{b-1}$ si $t\\geq1$', de: 2, t0: 0.4, couleur: 'rouge', garde: true },
      { tex: 'Pas de domination sur $]0,+\\infty[$ tout entier ($a\\to0$ fait exploser $t^{a-1}$), mais sur chaque segment $[a,b]\\subset\\,]0,+\\infty[$, cela suffit.', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: '$\\Gamma$ continue sur $]0,+\\infty[$ ; de même $\\mathcal C^1$ avec $\\Gamma\'(x)=\\int_0^{+\\infty}\\ln t\\;t^{x-1}e^{-t}\\,\\mathrm dt$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'La fonction Gamma.' },
      { duree: 5, pause: 1.5, texte: 'Une famille de courbes.' },
      { duree: 3.5, pause: 2.5, texte: 'Une fonction dominante, en deux morceaux.' },
      { duree: 3.5, pause: 3, texte: 'Domination locale.' },
      { duree: 3, texte: 'Conclusion.' }
    ]
  };

  /* ---------- Wallis ---------- */
  A['a15-x06'] = {
    titre: 'Intégrales de Wallis',
    repere: { centre: true, x: [-0.12, 1.8], y: [-0.08, 1.12] },
    objets: [1, 2, 4, 8, 16, 32].map(function (n, i) {
      return { type: 'courbe', f: function (t) { return Math.pow(Math.sin(t), n); }, de_x: 0, a_x: Math.PI / 2, couleur: ['bleu', 'orange', 'vert', 'violet', 'rouge', 'encre'][i], epaisseur: 1.8, de: 1, t0: 0.05 + 0.12 * i, t1: 0.15 + 0.12 * i };
    }).concat([
      { type: 'aire', f: function (t) { return Math.pow(Math.sin(t), 8); }, de_x: 0, a_x: Math.PI / 2, couleur: 'violet', opacite: 0.2, de: 1, t0: 0.6 },
      { type: 'tex', tex: '\\frac\\pi2', en: [Math.PI / 2, 0], pos: 's', couleur: 'gris', de: 0 },
      { type: 'tex', tex: '\\sin^8', en: [1.15, 0.25], pos: 'c', couleur: 'violet', de: 1, t0: 0.7 }
    ]),
    lignes: [
      { tex: '$W_n=\\int_0^{\\pi/2}\\sin^nt\\,\\mathrm dt$ : les courbes de $\\sin^n$ se resserrent vers $\\frac\\pi2$ ($W_n$ décroît)', de: 1, t0: 0.2, petit: true, garde: true },
      { tex: 'IPP ($\\sin^{n+2}=\\sin^{n+1}\\cdot\\sin$) : $W_{n+2}=(n+1)(W_n-W_{n+2})$, soit $W_{n+2}=\\frac{n+1}{n+2}W_n$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$W_{2p}=\\frac{1\\cdot3\\cdots(2p-1)}{2\\cdot4\\cdots(2p)}\\cdot\\frac\\pi2=\\frac{(2p)!}{2^{2p}(p!)^2}\\cdot\\frac\\pi2$', de: 3, t0: 0.1, garde: true },
      { tex: 'Produit des impairs : on bouche les trous avec les pairs (voir l\'astuce de calcul).', de: 3, t0: 0.45, petit: true, garde: true },
      { tex: '$(n+1)W_{n+1}W_n=\\frac\\pi2$ (constant) et $W_{n+1}\\sim W_n$ (encadrement par décroissance)', de: 4, t0: 0.1, petit: true, garde: true },
      { tex: '$W_n\\underset{n\\to\\infty}{\\sim}\\sqrt{\\frac{\\pi}{2n}}$', de: 4, t0: 0.5, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Les puissances de $\\sin$ sur $[0,\\frac\\pi2]$.' },
      { duree: 5, pause: 2, texte: 'Plus $n$ est grand, plus l\'aire est petite.' },
      { duree: 3.5, pause: 3, texte: 'Une relation de récurrence par intégration par parties.' },
      { duree: 4, pause: 3, texte: 'La formule fermée pour les indices pairs.' },
      { duree: 4, texte: 'L\'équivalent.' }
    ]
  };

  /* ---------- une suite d'intégrales qui tend vers 0 ---------- */
  A['a15-x07'] = {
    titre: '$\\int_0^1\\frac{t^n}{1+t}\\,\\mathrm dt\\to0$ et $\\ln2$',
    repere: { centre: true, x: [-0.08, 1.15], y: [-0.06, 0.6] },
    objets: [1, 2, 4, 8, 16, 40].map(function (n, i) {
      return { type: 'aire', f: function (t) { return Math.pow(t, n) / (1 + t); }, de_x: 0, a_x: 1, couleur: 'bleu', opacite: 0.12, de: 1, t0: 0.05 + 0.12 * i, t1: 0.15 + 0.12 * i };
    }).concat([1, 2, 4, 8, 16, 40].map(function (n, i) {
      return { type: 'courbe', f: function (t) { return Math.pow(t, n) / (1 + t); }, de_x: 0, a_x: 1, couleur: 'bleu', epaisseur: 1.6, de: 1, t0: 0.05 + 0.12 * i, t1: 0.15 + 0.12 * i };
    })).concat([{ type: 'tex', tex: '1', en: [1, 0], pos: 's', couleur: 'gris', de: 0 }, { type: 'tex', tex: '\\frac12', en: [1, 0.5], pos: 'e', couleur: 'gris', de: 0 }]),
    lignes: [
      { tex: '$I_n=\\int_0^1\\frac{t^n}{1+t}\\,\\mathrm dt$', de: 0, t0: 0.2 },
      { tex: 'L\'aire se concentre près de $t=1$ et diminue.', de: 1, t0: 0.6, petit: true },
      { tex: '$0\\leq\\frac{t^n}{1+t}\\leq t^n$ donc $0\\leq I_n\\leq\\frac1{n+1}\\to0$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\frac1{1+t}=\\sum_{k=0}^{n-1}(-t)^k+\\frac{(-t)^n}{1+t}$ (somme géométrique), on intègre sur $[0,1]$ :', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: '$\\ln2=\\sum_{k=0}^{n-1}\\frac{(-1)^k}{k+1}+(-1)^nI_n$, donc $\\sum_{k=0}^{+\\infty}\\frac{(-1)^k}{k+1}=\\ln2$', de: 3, t0: 0.45, couleur: 'rouge', garde: true },
      { tex: 'Majorer brutalement l\'intégrande suffit souvent pour une limite', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une suite d\'intégrales.' },
      { duree: 5, pause: 1.5, texte: 'Les intégrandes pour $n=1,2,4,8,16,40$.' },
      { duree: 3, pause: 2.5, texte: 'Une majoration simple.' },
      { duree: 5, pause: 3, texte: 'Application : la somme d\'une série alternée.' },
      { duree: 2, texte: 'À retenir.' }
    ]
  };

  /* ---------- intégrale fonction de ses bornes ---------- */
  function h(t) { return Math.exp(-t) / t; }
  function xs(u) { return 1 - 0.85 * u; }
  A['a15-x10'] = {
    titre: '$G(x)=\\int_x^{2x}\\frac{e^{-t}}t\\,\\mathrm dt$ en $0$',
    repere: { centre: true, x: [-0.1, 2.7], y: [-0.25, 6.4] },
    objets: [
      { type: 'courbe', f: h, de_x: 0.14, a_x: 2.7, couleur: 'bleu', de: 0, trace: true },
      { type: 'courbe', f: function (t) { return 1 / t; }, de_x: 0.15, a_x: 2.7, couleur: 'gris', epaisseur: 1.4, pointille: '5 4', de: 2, t0: 0.6 },
      { type: 'aire', f: h, de_x: function (n, u) { return xs(u); }, a_x: function (n, u) { return 2 * xs(u); }, couleur: 'orange', opacite: 0.35, de: 1, t0: 0, m0: 0.15, m1: 0.9 },
      { type: 'tex', tex: 'x', en: function (n, u) { return [xs(u), 0]; }, pos: 's', couleur: 'orange', de: 1, t0: 0 },
      { type: 'tex', tex: '2x', en: function (n, u) { return [2 * xs(u), 0]; }, pos: 's', couleur: 'orange', de: 1, t0: 0 },
      { type: 'tex', tex: '\\frac1t', en: [0.32, 3.1], pos: 'ne', couleur: 'gris', de: 2, t0: 0.8 }
    ],
    lignes: [
      { tex: '$G(x)=\\int_x^{2x}\\frac{e^{-t}}t\\,\\mathrm dt$, $x>0$ : l\'intégrale porte sur un intervalle qui dépend de $x$', de: 0, t0: 0.2, petit: true },
      { tex: 'Quand $x\\to0$, l\'intervalle rétrécit mais la fonction explose : forme indéterminée.', de: 1, t0: 0.5, petit: true, garde: true },
      { tex: '$\\frac{e^{-t}}t=\\frac1t+\\frac{e^{-t}-1}t$, et $\\left|\\frac{e^{-t}-1}t\\right|\\leq1$ pour $t>0$', de: 2, t0: 0.1, garde: true },
      { tex: '$G(x)=\\ln2+\\int_x^{2x}\\frac{e^{-t}-1}t\\,\\mathrm dt$, le dernier terme est majoré par $x$ en valeur absolue', de: 2, t0: 0.4, couleur: 'bleu', garde: true },
      { tex: '$G(x)\\underset{x\\to0}{\\longrightarrow}\\ln2$', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Dérivée : avec une primitive $H$ de $\\frac{e^{-t}}t$, $G(x)=H(2x)-H(x)$ et $G\'(x)=\\frac{e^{-2x}-e^{-x}}x$.', de: 3, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une fonction intégrable sur tout segment de $]0,+\\infty[$.' },
      { duree: 6, pause: 2, texte: 'On fait tendre $x$ vers $0$ : l\'aire orange se stabilise.' },
      { duree: 4, pause: 3, texte: 'On isole la partie singulière $\\frac1t$.' },
      { duree: 3.5, texte: 'La limite, et la dérivée par le théorème fondamental.' }
    ]
  };
})();
