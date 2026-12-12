/* Chapitre 14 : fonctions génératrices, indicatrices, covariance (calculs). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a14-x08'] = {
    titre: 'Fonction génératrice', figure: false,
    lignes: [
      { tex: '$X$ à valeurs dans $\\mathbb N$ : $G_X(t)=E(t^X)=\\sum_{k\\geq0}P(X=k)\\,t^k$, rayon $\\geq1$, $G_X(1)=1$', de: 0, t0: 0.15, petit: true },
      { tex: '$E(X)=G_X\'(1)$ et $E(X(X-1))=G_X\'\'(1)$, donc $V(X)=G_X\'\'(1)+G_X\'(1)-G_X\'(1)^2$', de: 1, t0: 0.1, garde: true },
      { tex: 'Poisson : $G_X(t)=\\sum e^{-\\lambda}\\frac{(\\lambda t)^k}{k!}=e^{\\lambda(t-1)}$ ; $G\'(1)=\\lambda$, $G\'\'(1)=\\lambda^2$ : $E=V=\\lambda$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Binomiale : $G_X(t)=(1-p+pt)^n$ ; $G\'(1)=np$', de: 2, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '$X$, $Y$ indépendantes : $G_{X+Y}=G_XG_Y$ (car $t^X$ et $t^Y$ sont indépendantes)', de: 3, t0: 0.1, garde: true },
      { tex: '$e^{\\lambda(t-1)}e^{\\mu(t-1)}=e^{(\\lambda+\\mu)(t-1)}$ : $\\mathcal P(\\lambda)+\\mathcal P(\\mu)=\\mathcal P(\\lambda+\\mu)$', de: 3, t0: 0.45, couleur: 'rouge', garde: true },
      { tex: 'La fonction génératrice caractérise la loi : on identifie les coefficients', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une série entière qui code la loi.' },
      { duree: 3.5, pause: 2.5, texte: 'Les moments par dérivation en $1$.' },
      { duree: 5, pause: 3, texte: 'Deux lois usuelles.' },
      { duree: 5, pause: 3, texte: 'Les sommes indépendantes deviennent des produits.' },
      { duree: 2.5, texte: 'Pourquoi c\'est efficace.' }
    ]
  };
  A['a14-x10'] = {
    titre: 'La méthode des indicatrices', figure: false,
    lignes: [
      { tex: 'On écrit une variable de comptage comme une somme : $N=\\sum_{i=1}^n\\mathbf 1_{A_i}$', de: 0, t0: 0.15 },
      { tex: 'Linéarité, sans indépendance : $E(N)=\\sum_{i=1}^nP(A_i)$', de: 1, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Binomiale : nombre de succès, $E=\\sum_{i=1}^np=np$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Points fixes d\'une permutation uniforme de $[\\![1,n]\\!]$ : $A_i=(\\sigma(i)=i)$, $P(A_i)=\\frac{(n-1)!}{n!}=\\frac1n$', de: 3, t0: 0.1, petit: true, garde: true },
      { tex: '$E(N)=n\\cdot\\frac1n=1$, quel que soit $n$', de: 3, t0: 0.45, couleur: 'rouge', garde: true },
      { tex: 'Boules dans des urnes : nombre moyen d\'urnes vides $=\\sum_iP(\\text{urne }i\\text{ vide})$, même méthode.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Compter, c\'est additionner des indicatrices.' },
      { duree: 2.5, pause: 2.5, texte: 'L\'espérance est linéaire, même sans indépendance.' },
      { duree: 2.5, pause: 2, texte: 'Premier exemple.' },
      { duree: 4.5, pause: 3, texte: 'Un résultat surprenant.' },
      { duree: 2.5, texte: 'Autre application.' }
    ]
  };
  A['a14-x11'] = {
    titre: 'Covariance et variance d\'une somme', figure: false,
    lignes: [
      { tex: '$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$', de: 0, t0: 0.15 },
      { tex: '$V(X+Y)=V(X)+V(Y)+2\\operatorname{Cov}(X,Y)$', de: 1, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Indépendantes $\\Rightarrow E(XY)=E(X)E(Y)\\Rightarrow\\operatorname{Cov}=0$ : les variances s\'ajoutent', de: 2, t0: 0.1, garde: true },
      { tex: 'Ex. : somme de $n$ Bernoulli indépendantes, $V=np(1-p)$', de: 2, t0: 0.45, couleur: 'bleu', petit: true, garde: true },
      { tex: 'Réciproque fausse : $X$ uniforme sur $\\{-1,0,1\\}$, $Y=X^2$', de: 3, t0: 0.1, garde: true },
      { tex: '$E(X)=0$, $E(XY)=E(X^3)=0$ : $\\operatorname{Cov}(X,Y)=0$', de: 3, t0: 0.4, garde: true },
      { tex: 'Mais $P(X=0,Y=1)=0\\neq P(X=0)P(Y=1)=\\frac13\\cdot\\frac23$ : pas indépendantes', de: 3, t0: 0.65, couleur: 'rouge', garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'La définition.' },
      { duree: 3, pause: 2, texte: 'On développe la variance d\'une somme.' },
      { duree: 4, pause: 2.5, texte: 'Le cas indépendant.' },
      { duree: 6, texte: 'Covariance nulle n\'implique pas indépendance.' }
    ]
  };
})();
