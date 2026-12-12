/* Réduction : exercices de calcul (sans figure). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a06-x02'] = {
    titre: 'Diagonaliser une matrice $3\\times3$', figure: false,
    lignes: [
      { tex: '$A=\\begin{pmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{pmatrix}=I_3+J$', de: 0, t0: 0.1 },
      { tex: '1. $J$ est de rang $1$ et de trace $3$ : valeurs propres $3$ (simple) et $0$ (double).', de: 1, t0: 0.1, petit: true },
      { tex: 'Donc $\\operatorname{Sp}A=\\{4,1\\}$, $\\ \\chi_A=(X-4)(X-1)^2$', de: 1, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '2. $E_4=\\operatorname{Vect}(1,1,1)$ ; $\\ E_1=\\operatorname{Ker}J$ : le plan $x+y+z=0$, de base $(1,-1,0),(1,0,-1)$', de: 2, t0: 0.15, garde: true },
      { tex: '3. $\\dim E_4+\\dim E_1=1+2=3$ : $A$ est diagonalisable', de: 3, t0: 0.15, couleur: 'vert', garde: true },
      { tex: '$P=\\begin{pmatrix}1&1&1\\\\1&-1&0\\\\1&0&-1\\end{pmatrix}$, $\\ D=\\operatorname{diag}(4,1,1)$, $\\ A=PDP^{-1}$', de: 4, t0: 0.15, garde: true },
      { tex: 'Méthode : $\\chi_A$, sous-espaces propres, dimensions, puis $P$ (vecteurs propres en colonnes, dans l\'ordre de $D$)', de: 5, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Vérification rapide : $\\operatorname{tr}A=6=4+1+1$.', de: 5, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'On repère une structure : identité plus matrice de rang $1$.' },
      { duree: 4, pause: 3, texte: 'Les valeurs propres sans calculer de déterminant.' },
      { duree: 3.5, pause: 3, texte: 'Les sous-espaces propres.' },
      { duree: 2.5, pause: 2, texte: 'Le critère de dimension.' },
      { duree: 3, pause: 3, texte: 'La matrice de passage.' },
      { duree: 3, texte: 'La méthode et un contrôle.' }
    ]
  };
  A['a06-x03'] = {
    titre: 'Matrice de rang $1$ : diagonalisable $\\iff\\operatorname{tr}A\\neq0$', figure: false,
    lignes: [
      { tex: '$\\operatorname{rg}A=1$ : $A=XY^\\top$ avec $X,Y$ colonnes non nulles', de: 0, t0: 0.1 },
      { tex: '$A^2=X(Y^\\top X)Y^\\top=(\\operatorname{tr}A)\\,A$ car $Y^\\top X=\\operatorname{tr}(XY^\\top)$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\dim\\operatorname{Ker}A=n-1$ : $0$ est valeur propre de multiplicité au moins $n-1$.', de: 2, t0: 0.1, petit: true },
      { tex: 'La dernière valeur propre est donnée par la trace : $\\operatorname{tr}A$.', de: 2, t0: 0.4, petit: true },
      { tex: 'Si $\\operatorname{tr}A\\neq0$ : $X(X-\\operatorname{tr}A)$ annule $A$, scindé à racines simples, diagonalisable.', de: 3, t0: 0.1, couleur: 'vert', garde: true },
      { tex: 'Si $\\operatorname{tr}A=0$ : $A^2=0$, $A\\neq0$, nilpotente non nulle, pas diagonalisable.', de: 3, t0: 0.45, couleur: 'rouge', garde: true },
      { tex: '$\\operatorname{rg}A=1$ : diagonalisable $\\iff\\operatorname{tr}A\\neq0$', de: 4, t0: 0.1, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Écriture d\'une matrice de rang $1$.' },
      { duree: 3, pause: 2.5, texte: 'Le carré se calcule tout seul.' },
      { duree: 3.5, pause: 2.5, texte: 'Le noyau donne presque toutes les valeurs propres.' },
      { duree: 4, pause: 3, texte: 'Les deux cas.' },
      { duree: 2, texte: 'Conclusion.' }
    ]
  };
  A['a06-x04'] = {
    titre: 'La matrice $J$ (que des $1$)', figure: false,
    lignes: [
      { tex: '$J=\\begin{pmatrix}1&\\cdots&1\\\\\\vdots&&\\vdots\\\\1&\\cdots&1\\end{pmatrix}\\in\\mathcal M_n(\\mathbb R)$', de: 0, t0: 0.1 },
      { tex: '$J\\begin{pmatrix}1\\\\\\vdots\\\\1\\end{pmatrix}=n\\begin{pmatrix}1\\\\\\vdots\\\\1\\end{pmatrix}$ : $n$ est valeur propre', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: '$\\operatorname{rg}J=1$ : $\\operatorname{Ker}J$ (l\'hyperplan $x_1+\\cdots+x_n=0$) est de dimension $n-1$', de: 2, t0: 0.15, couleur: 'vert', garde: true },
      { tex: '$\\operatorname{Sp}J=\\{0,n\\}$, $J$ diagonalisable (symétrique réelle, ou $1+(n-1)=n$)', de: 3, t0: 0.15, encadre: true, petit: true, garde: true },
      { tex: 'Utile : $J^2=nJ$, et toute matrice $aI_n+bJ$ a pour valeurs propres $a+nb$ et $a$.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'La matrice dont tous les coefficients valent $1$.' },
      { duree: 3, pause: 2, texte: 'Le vecteur $(1,\\dots,1)$ est propre.' },
      { duree: 3, pause: 2, texte: 'Le noyau est un hyperplan.' },
      { duree: 3, texte: 'Les éléments propres, et une généralisation utile.' }
    ]
  };
  A['a06-x05'] = {
    titre: 'Puissances : $A^n=PD^nP^{-1}$', figure: false,
    lignes: [
      { tex: '$A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ : valeurs propres $3$ et $-1$, vecteurs $(1,1)$ et $(1,-1)$', de: 0, t0: 0.15 },
      { tex: '$P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$, $\\ P^{-1}=\\frac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$', de: 1, t0: 0.15 },
      { tex: '$A^n=PD^nP^{-1}$ (les $P^{-1}P$ se télescopent), avec $D^n=\\begin{pmatrix}3^n&0\\\\0&(-1)^n\\end{pmatrix}$', de: 2, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: '$A^n=\\frac12\\begin{pmatrix}3^n+(-1)^n&3^n-(-1)^n\\\\3^n-(-1)^n&3^n+(-1)^n\\end{pmatrix}$', de: 3, t0: 0.15, encadre: true, petit: true, garde: true },
      { tex: 'Contrôle : $n=0$ donne $I_2$, $n=1$ donne $A$.', de: 3, t0: 0.55, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On diagonalise d\'abord.' },
      { duree: 3, pause: 2, texte: 'Matrice de passage et son inverse.' },
      { duree: 3, pause: 2.5, texte: 'Le télescopage.' },
      { duree: 4, texte: 'Le produit, et une vérification.' }
    ]
  };
  A['a06-x06'] = {
    titre: 'Suite récurrente d\'ordre $2$ par une matrice', figure: false,
    lignes: [
      { tex: '$u_{n+2}=u_{n+1}+2u_n$, $\\ u_0=0$, $u_1=1$', de: 0, t0: 0.15 },
      { tex: '$X_n=\\begin{pmatrix}u_n\\\\u_{n+1}\\end{pmatrix}$ : $\\ X_{n+1}=\\begin{pmatrix}0&1\\\\2&1\\end{pmatrix}X_n=AX_n$, donc $X_n=A^nX_0$', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: '$\\chi_A=X^2-X-2=(X-2)(X+1)$ : on retrouve l\'équation caractéristique de la suite', de: 2, t0: 0.15, garde: true },
      { tex: '$A$ diagonalisable : $u_n=\\alpha2^n+\\beta(-1)^n$, puis $u_0=0$, $u_1=1$ donnent $\\alpha=\\frac13$, $\\beta=-\\frac13$', de: 3, t0: 0.15, garde: true },
      { tex: '$u_n=\\frac{2^n-(-1)^n}3$', de: 4, t0: 0.1, encadre: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une récurrence linéaire d\'ordre $2$.' },
      { duree: 3.5, pause: 2.5, texte: 'On l\'écrit comme une récurrence d\'ordre $1$ sur des vecteurs.' },
      { duree: 3, pause: 2.5, texte: 'Les valeurs propres de la matrice.' },
      { duree: 3.5, pause: 2.5, texte: 'Chaque coordonnée est une combinaison des puissances des valeurs propres.' },
      { duree: 2, texte: 'Résultat.' }
    ]
  };
  A['a06-x07'] = {
    titre: 'Trigonaliser une matrice $2\\times2$ non diagonalisable', figure: false,
    lignes: [
      { tex: '$A=\\begin{pmatrix}1&1\\\\-1&3\\end{pmatrix}$, $\\ \\chi_A=X^2-4X+4=(X-2)^2$', de: 0, t0: 0.15 },
      { tex: '$A-2I_2=\\begin{pmatrix}-1&1\\\\-1&1\\end{pmatrix}$ de rang $1$ : $E_2=\\operatorname{Vect}(1,1)$, de dimension $1<2$', de: 1, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: 'Non diagonalisable. On garde $e\'_1=(1,1)$ et on complète par $e\'_2=(0,1)$.', de: 2, t0: 0.15, petit: true },
      { tex: '$A\\begin{pmatrix}0\\\\1\\end{pmatrix}=\\begin{pmatrix}1\\\\3\\end{pmatrix}=1\\cdot e\'_1+2\\cdot e\'_2$', de: 2, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '$P=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$, $\\ P^{-1}AP=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$', de: 3, t0: 0.15, encadre: true, garde: true },
      { tex: 'Ensuite : $T=2I_2+N$ avec $N^2=0$, et $T^n=2^nI_2+n2^{n-1}N$ (binôme, $I_2$ et $N$ commutent).', de: 4, t0: 0.15, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Une seule valeur propre, double.' },
      { duree: 3, pause: 2.5, texte: 'Le sous-espace propre est trop petit.' },
      { duree: 4, pause: 3, texte: 'On complète la base par un vecteur quelconque et on calcule son image.' },
      { duree: 2.5, pause: 2.5, texte: 'La forme triangulaire.' },
      { duree: 3, texte: 'À quoi ça sert.' }
    ]
  };
  A['a06-x09'] = {
    titre: 'Diagonalisabilité selon un paramètre', figure: false,
    lignes: [
      { tex: '$M_a=\\begin{pmatrix}1&a&1\\\\0&1&0\\\\0&0&2\\end{pmatrix}$, $\\ a\\in\\mathbb R$', de: 0, t0: 0.15 },
      { tex: 'Triangulaire : $\\chi=(X-1)^2(X-2)$. La valeur propre $2$ est simple : pas de problème.', de: 1, t0: 0.15, petit: true, garde: true },
      { tex: 'Tout se joue sur $E_1$ : $M_a-I_3=\\begin{pmatrix}0&a&1\\\\0&0&0\\\\0&0&1\\end{pmatrix}$', de: 2, t0: 0.15, garde: true },
      { tex: 'Si $a\\neq0$ : rang $2$, $\\dim E_1=1<2$ : non diagonalisable', de: 3, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: 'Si $a=0$ : rang $1$, $\\dim E_1=2$ : diagonalisable', de: 3, t0: 0.5, couleur: 'vert', garde: true },
      { tex: 'Méthode : ne discuter que les valeurs propres multiples, par le rang de $M-\\lambda I$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une famille de matrices.' },
      { duree: 3, pause: 2, texte: 'Les valeurs propres ne dépendent pas de $a$.' },
      { duree: 3, pause: 2, texte: 'Seule la valeur propre double est à examiner.' },
      { duree: 4, pause: 3, texte: 'Le rang décide, selon $a$.' },
      { duree: 2.5, texte: 'La méthode.' }
    ]
  };
  A['a06-x10'] = {
    titre: '$A^2=I_n$ : $A$ est diagonalisable', figure: false,
    lignes: [
      { tex: 'Pour tout $X$ : $X=\\frac{X+AX}{2}+\\frac{X-AX}{2}$', de: 0, t0: 0.15 },
      { tex: '$A\\left(\\frac{X+AX}2\\right)=\\frac{AX+X}{2}$ : dans $E_1$ ; $\\ A\\left(\\frac{X-AX}2\\right)=-\\frac{X-AX}2$ : dans $E_{-1}$', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: 'Donc $\\mathbb R^n=E_1\\oplus E_{-1}$ (somme directe car valeurs propres distinctes) : diagonalisable.', de: 2, t0: 0.15, garde: true },
      { tex: 'Autre preuve : $X^2-1=(X-1)(X+1)$ annule $A$ et est scindé à racines simples.', de: 3, t0: 0.15, petit: true, garde: true },
      { tex: '$A$ est la matrice d\'une symétrie : par rapport à $E_1$, parallèlement à $E_{-1}$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'On décompose un vecteur quelconque.' },
      { duree: 4, pause: 3, texte: 'Chaque morceau est propre.' },
      { duree: 3, pause: 2.5, texte: 'Les deux sous-espaces propres remplissent tout.' },
      { duree: 3, pause: 2, texte: 'Avec un polynôme annulateur.' },
      { duree: 2.5, texte: 'Interprétation.' }
    ]
  };
})();
