/* Chapitre 7 : équations différentielles (calculs, sans figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a07-x06'] = {
    titre: 'Second membre $P(x)e^{\\lambda x}$', figure: false,
    lignes: [
      { tex: '$y\'\'-3y\'+2y=e^x$ ; $\\ r^2-3r+2=0$ a pour racines $1$ et $2$', de: 0, t0: 0.15 },
      { tex: 'Second membre $P(x)e^{\\lambda x}$ : on cherche $y_p=x^mQ(x)e^{\\lambda x}$ avec $\\deg Q=\\deg P$ et $m\\in\\{0,1,2\\}$ la multiplicité de $\\lambda$ comme racine', de: 1, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Ici $\\lambda=1$ est racine simple : $m=1$, $\\ y_p=axe^x$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Piège : avec $ae^x$ on trouverait $0=e^x$, car $e^x$ est solution homogène.', de: 2, t0: 0.5, couleur: 'gris', petit: true, garde: true },
      { tex: '$y_p\'=a(x+1)e^x$, $\\ y_p\'\'=a(x+2)e^x$', de: 3, t0: 0.1, garde: true },
      { tex: '$y_p\'\'-3y_p\'+2y_p=a\\big((x+2)-3(x+1)+2x\\big)e^x=-ae^x$, donc $a=-1$', de: 3, t0: 0.45, garde: true },
      { tex: '$y=-xe^x+Ae^x+Be^{2x}$, $\\ (A,B)\\in\\mathbb R^2$', de: 4, t0: 0.1, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On commence par les racines caractéristiques.' },
      { duree: 3, pause: 3, texte: 'La règle de la forme à chercher.' },
      { duree: 4, pause: 3, texte: 'Le cas où $\\lambda$ est racine.' },
      { duree: 5, pause: 3, texte: 'Le calcul : les termes en $x$ disparaissent, comme prévu.' },
      { duree: 2, texte: 'Solution générale.' }
    ]
  };
  A['a07-x08'] = {
    titre: 'Coefficients non constants (1) : une solution polynomiale', figure: false,
    lignes: [
      { tex: '$(1+x^2)y\'\'-2y=0$ : on cherche $y=\\sum_{k=0}^da_kx^k$, $a_d\\neq0$', de: 0, t0: 0.15 },
      { tex: 'Coefficient de $x^d$ : $d(d-1)a_d-2a_d=0$, donc $d(d-1)=2$ : $d=2$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$y=ax^2+bx+c$ : $\\ (1+x^2)\\cdot2a-2(ax^2+bx+c)=2a-2c-2bx=0$', de: 2, t0: 0.1, garde: true },
      { tex: 'Donc $b=0$ et $c=a$ : $\\ y_1=1+x^2$', de: 3, t0: 0.1, encadre: true, garde: true },
      { tex: 'Méthode : le degré d\'abord (terme dominant), puis identification. Pour la seconde solution : $y=zy_1$.', de: 4, t0: 0.1, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On teste les polynômes.' },
      { duree: 3.5, pause: 3, texte: 'Le terme de plus haut degré donne le degré.' },
      { duree: 3, pause: 2.5, texte: 'Identification des coefficients.' },
      { duree: 2, pause: 2, texte: 'Une solution.' },
      { duree: 2.5, texte: 'La suite.' }
    ]
  };
  A['a07-x09'] = {
    titre: 'Coefficients non constants (2) : solution développable en série entière', figure: false,
    lignes: [
      { tex: '$4xy\'\'+2y\'-y=0$ : on cherche $y=\\sum a_nx^n$ de rayon $R>0$', de: 0, t0: 0.15 },
      { tex: '$4xy\'\'=\\sum_{n\\geq0}4(n+1)na_{n+1}x^n$, $\\ 2y\'=\\sum_{n\\geq0}2(n+1)a_{n+1}x^n$', de: 1, t0: 0.1, garde: true },
      { tex: 'Identification : $(n+1)(4n+2)a_{n+1}=a_n$, soit $a_{n+1}=\\frac{a_n}{(2n+2)(2n+1)}$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: 'Donc $a_n=\\frac{a_0}{(2n)!}$, et $R=+\\infty$ (d\'Alembert).', de: 3, t0: 0.1, garde: true },
      { tex: '$y=a_0\\sum_{n\\geq0}\\frac{x^n}{(2n)!}$ : pour $x>0$, $y=a_0\\operatorname{ch}\\sqrt x$ ; pour $x<0$, $y=a_0\\cos\\sqrt{-x}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Seule une droite de solutions est DSE : l\'autre ($\\operatorname{sh}\\sqrt x$ pour $x>0$) ne l\'est pas.', de: 4, t0: 0.55, petit: true, couleur: 'gris', garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Analyse : on suppose une solution DSE.' },
      { duree: 4, pause: 3, texte: 'On ré-indexe pour avoir partout $x^n$.' },
      { duree: 3, pause: 3, texte: 'Une relation de récurrence.' },
      { duree: 3, pause: 2.5, texte: 'Les coefficients et le rayon.' },
      { duree: 3.5, texte: 'Synthèse : on reconnaît une fonction usuelle.' }
    ]
  };
  A['a07-x10'] = {
    titre: 'Coefficients non constants (3) : changement de variable $x=e^t$', figure: false,
    lignes: [
      { tex: '$x^2y\'\'+xy\'-4y=0$ sur $]0,+\\infty[$ ; on pose $z(t)=y(e^t)$, c\'est-à-dire $y(x)=z(\\ln x)$', de: 0, t0: 0.15 },
      { tex: '$y\'(x)=\\frac1xz\'(\\ln x)$, $\\ y\'\'(x)=\\frac1{x^2}\\big(z\'\'(\\ln x)-z\'(\\ln x)\\big)$', de: 1, t0: 0.1, garde: true },
      { tex: 'L\'équation devient $z\'\'-z\'+z\'-4z=0$, soit $z\'\'-4z=0$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$z(t)=Ae^{2t}+Be^{-2t}$, et $e^{2t}=x^2$, $e^{-2t}=\\frac1{x^2}$', de: 3, t0: 0.1, garde: true },
      { tex: '$y=Ax^2+\\frac B{x^2}$, $\\ (A,B)\\in\\mathbb R^2$', de: 4, t0: 0.1, encadre: true, garde: true },
      { tex: 'À reconnaître : $x^2y\'\'+axy\'+by=0$ (équation d\'Euler) devient à coefficients constants.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Les coefficients $x^2$, $x$, $1$ suggèrent $x=e^t$.' },
      { duree: 4, pause: 3, texte: 'Dérivées composées.' },
      { duree: 2.5, pause: 2.5, texte: 'Les $x$ disparaissent.' },
      { duree: 3, pause: 2, texte: 'On résout et on revient à $x$.' },
      { duree: 3, texte: 'Résultat.' }
    ]
  };
  A['a07-x11'] = {
    titre: 'Coefficients non constants (4) : $y=zy_1$', figure: false,
    lignes: [
      { tex: '$(1+x^2)y\'\'-2y=0$ admet $y_1=1+x^2$. On pose $y=zy_1$.', de: 0, t0: 0.15 },
      { tex: '$y\'\'=z\'\'y_1+2z\'y_1\'+zy_1\'\'$ : les termes en $z$ forment $z\\big((1+x^2)y_1\'\'-2y_1\\big)=0$', de: 1, t0: 0.1, garde: true },
      { tex: 'Il reste $(1+x^2)z\'\'+4xz\'=0$ : équation d\'ordre $1$ en $z\'$', de: 2, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$z\'=\\frac{1}{(1+x^2)^2}$, puis ($x=\\tan\\theta$) $z=\\frac12\\left(\\arctan x+\\frac{x}{1+x^2}\\right)$', de: 3, t0: 0.1, garde: true },
      { tex: '$y=A(1+x^2)+B\\big((1+x^2)\\arctan x+x\\big)$', de: 4, t0: 0.1, encadre: true, garde: true },
      { tex: 'Méthode : une solution $y_1$ connue ne s\'annulant pas, $y=zy_1$ ramène à l\'ordre $1$ en $z\'$.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On part de la solution polynomiale.' },
      { duree: 4, pause: 3, texte: 'Les termes en $z$ disparaissent car $y_1$ est solution.' },
      { duree: 2.5, pause: 2.5, texte: 'Une équation d\'ordre $1$.' },
      { duree: 4, pause: 3, texte: 'On l\'intègre deux fois.' },
      { duree: 3, texte: 'Solution générale.' }
    ]
  };
})();
