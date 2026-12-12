/* Déterminants classiques sans figure : Vandermonde, tridiagonal, a/b, opérations, blocs, antisymétrique, comatrice. */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a05-x03'] = {
    titre: 'Déterminant de Vandermonde', figure: false,
    lignes: [
      { tex: '$V=\\begin{vmatrix}1&x_1&x_1^2\\\\1&x_2&x_2^2\\\\1&x_3&x_3^2\\end{vmatrix}$', de: 0, t0: 0.1 },
      { tex: '$C_3\\leftarrow C_3-x_1C_2$, puis $C_2\\leftarrow C_2-x_1C_1$ (dans cet ordre) :', de: 1, t0: 0.1, petit: true },
      { tex: '$V=\\begin{vmatrix}1&0&0\\\\1&x_2-x_1&x_2(x_2-x_1)\\\\1&x_3-x_1&x_3(x_3-x_1)\\end{vmatrix}$', de: 1, t0: 0.35, couleur: 'bleu' },
      { tex: 'On développe selon la première ligne et on factorise chaque ligne :', de: 2, t0: 0.1, petit: true },
      { tex: '$V=(x_2-x_1)(x_3-x_1)\\begin{vmatrix}1&x_2\\\\1&x_3\\end{vmatrix}=(x_2-x_1)(x_3-x_1)(x_3-x_2)$', de: 2, t0: 0.35, couleur: 'bleu', garde: true },
      { tex: '$V(x_1,\\dots,x_n)=\\prod_{1\\leq i<j\\leq n}(x_j-x_i)$, non nul $\\iff$ les $x_i$ sont distincts', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Autre preuve : $V$ est un polynôme de degré $n-1$ en $x_n$, de racines $x_1,\\dots,x_{n-1}$.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Le cas $3\\times3$.' },
      { duree: 4, pause: 3, texte: 'On crée des zéros sur la première ligne, en commençant par la dernière colonne.' },
      { duree: 4, pause: 3, texte: 'Développement et factorisation.' },
      { duree: 3, texte: 'La formule générale.' }
    ]
  };
  A['a05-x04'] = {
    titre: 'Déterminant tridiagonal', figure: false,
    lignes: [
      { tex: '$D_n=\\begin{vmatrix}2&-1&&\\\\-1&2&\\ddots&\\\\&\\ddots&\\ddots&-1\\\\&&-1&2\\end{vmatrix}$ (taille $n$)', de: 0, t0: 0.1 },
      { tex: 'Développement selon la première colonne :', de: 1, t0: 0.1, petit: true },
      { tex: '$D_n=2D_{n-1}-(-1)\\begin{vmatrix}-1&0&\\cdots\\\\-1&2&\\ddots\\\\&\\ddots&\\ddots\\end{vmatrix}=2D_{n-1}-D_{n-2}$', de: 1, t0: 0.35, couleur: 'bleu', garde: true },
      { tex: 'Le second déterminant se développe selon sa première ligne : $-D_{n-2}$.', de: 1, t0: 0.7, petit: true },
      { tex: '$D_1=2$, $D_2=3$ ; $D_n-D_{n-1}=D_{n-1}-D_{n-2}$ : suite arithmétique', de: 2, t0: 0.2, garde: true },
      { tex: '$D_n=n+1$', de: 3, t0: 0.1, encadre: true, garde: true },
      { tex: 'En général, récurrence linéaire d\'ordre $2$ : équation caractéristique.', de: 3, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une matrice tridiagonale.' },
      { duree: 5, pause: 3.5, texte: 'Un développement donne deux déterminants de même forme, plus petits.' },
      { duree: 3, pause: 2.5, texte: 'Les premiers termes et la récurrence.' },
      { duree: 2.5, texte: 'Résultat.' }
    ]
  };
  A['a05-x05'] = {
    titre: 'Matrice avec $a$ sur la diagonale et $b$ ailleurs', figure: false,
    lignes: [
      { tex: '$\\Delta_n=\\begin{vmatrix}a&b&\\cdots&b\\\\b&a&\\ddots&\\vdots\\\\\\vdots&\\ddots&\\ddots&b\\\\b&\\cdots&b&a\\end{vmatrix}$', de: 0, t0: 0.1 },
      { tex: '$C_1\\leftarrow C_1+C_2+\\cdots+C_n$ : toute la première colonne vaut $a+(n-1)b$', de: 1, t0: 0.15, petit: true },
      { tex: '$\\Delta_n=(a+(n-1)b)\\begin{vmatrix}1&b&\\cdots&b\\\\1&a&&\\vdots\\\\\\vdots&&\\ddots&b\\\\1&b&\\cdots&a\\end{vmatrix}$', de: 1, t0: 0.4, couleur: 'bleu' },
      { tex: '$L_i\\leftarrow L_i-L_1$ pour $i\\geq2$ : matrice triangulaire, diagonale $1,a-b,\\dots,a-b$', de: 2, t0: 0.15, petit: true },
      { tex: '$\\Delta_n=(a+(n-1)b)(a-b)^{n-1}$', de: 3, t0: 0.1, encadre: true, garde: true },
      { tex: 'Lecture spectrale : $(a-b)I_n+bJ$, valeurs propres $a+(n-1)b$ et $a-b$ ($n-1$ fois).', de: 3, t0: 0.45, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Toutes les lignes ont la même somme : on l\'exploite.' },
      { duree: 4, pause: 3, texte: 'On ajoute toutes les colonnes à la première et on factorise.' },
      { duree: 3, pause: 2.5, texte: 'Puis on fait apparaître des zéros sous la diagonale.' },
      { duree: 3, texte: 'Résultat, et une autre lecture.' }
    ]
  };
  A['a05-x06'] = {
    titre: 'Opérations sur les lignes et les colonnes', figure: false,
    lignes: [
      { tex: 'Échanger deux lignes (ou colonnes) : $\\det$ change de signe', de: 0, t0: 0.15, couleur: 'rouge', garde: true },
      { tex: '$L_i\\leftarrow\\lambda L_i$ : $\\det$ est multiplié par $\\lambda$', de: 1, t0: 0.15, couleur: 'orange', garde: true },
      { tex: '$L_i\\leftarrow L_i+\\mu L_j$ ($j\\neq i$) : $\\det$ ne change pas', de: 2, t0: 0.15, couleur: 'vert', garde: true },
      { tex: 'Piège : $L_1\\leftarrow2L_1+L_2$ multiplie par $2$ (c\'est $\\lambda=2$ puis un ajout).', de: 3, t0: 0.15, petit: true, garde: true },
      { tex: 'Piège : $\\det(\\lambda A)=\\lambda^n\\det A$ (chacune des $n$ lignes est multipliée).', de: 3, t0: 0.5, petit: true, garde: true },
      { tex: '$\\det(AB)=\\det A\\det B$, $\\ \\det A^\\top=\\det A$, mais $\\det(A+B)\\neq\\det A+\\det B$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, pause: 1.5, texte: 'Le déterminant est alterné.' },
      { duree: 2, pause: 1.5, texte: 'Il est linéaire par rapport à chaque ligne.' },
      { duree: 2, pause: 2, texte: 'Ajouter une combinaison des autres lignes ne change rien.' },
      { duree: 3.5, pause: 3, texte: 'Deux erreurs classiques.' },
      { duree: 2.5, texte: 'Les règles de calcul globales.' }
    ]
  };
  A['a05-x07'] = {
    titre: 'Déterminant par blocs', figure: false,
    lignes: [
      { tex: '$\\det\\begin{pmatrix}A&B\\\\0&D\\end{pmatrix}=\\det A\\cdot\\det D$ ($A$ et $D$ carrées)', de: 0, t0: 0.15, encadre: true, garde: true },
      { tex: 'Exemple : $\\begin{vmatrix}1&2&5&7\\\\3&4&6&8\\\\0&0&2&1\\\\0&0&1&3\\end{vmatrix}=(4-6)(6-1)=-10$', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: 'Idée de preuve : $\\begin{pmatrix}A&B\\\\0&D\\end{pmatrix}=\\begin{pmatrix}I&0\\\\0&D\\end{pmatrix}\\begin{pmatrix}A&B\\\\0&I\\end{pmatrix}$, puis développements.', de: 2, t0: 0.15, petit: true, garde: true },
      { tex: 'Piège : $\\det\\begin{pmatrix}A&B\\\\C&D\\end{pmatrix}\\neq\\det A\\det D-\\det B\\det C$ en général', de: 3, t0: 0.15, couleur: 'rouge', garde: true }
    ],
    etapes: [
      { duree: 2.5, pause: 2, texte: 'Le cas triangulaire par blocs.' },
      { duree: 3, pause: 2.5, texte: 'On calcule deux petits déterminants au lieu d\'un gros.' },
      { duree: 3, pause: 2.5, texte: 'Pourquoi.' },
      { duree: 2.5, texte: 'Ce qu\'il ne faut pas écrire.' }
    ]
  };
  A['a05-x08'] = {
    titre: 'Antisymétrique de taille impaire : $\\det A=0$', figure: false,
    lignes: [
      { tex: '$A^\\top=-A$, $\\ A\\in\\mathcal M_n(\\mathbb R)$', de: 0, t0: 0.15 },
      { tex: '$\\det A=\\det A^\\top=\\det(-A)=(-1)^n\\det A$', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: 'Si $n$ est impair : $\\det A=-\\det A$, donc $\\det A=0$', de: 2, t0: 0.15, encadre: true, garde: true },
      { tex: 'Ne pas oublier le $(-1)^n$ : $\\det(-A)\\neq-\\det A$ en taille paire.', de: 3, t0: 0.15, petit: true, garde: true },
      { tex: 'Exemple $n=2$ : $\\begin{vmatrix}0&1\\\\-1&0\\end{vmatrix}=1\\neq0$.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une matrice antisymétrique.' },
      { duree: 3, pause: 2.5, texte: 'Transposer ne change pas le déterminant.' },
      { duree: 2.5, pause: 2.5, texte: 'Conclusion en taille impaire.' },
      { duree: 3, texte: 'Le contre-exemple en taille paire.' }
    ]
  };
  A['a05-x09'] = {
    titre: 'Inverse par la comatrice en $2\\times2$', figure: false,
    lignes: [
      { tex: '$A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, $\\ \\operatorname{Com}A=\\begin{pmatrix}d&-c\\\\-b&a\\end{pmatrix}$ (cofacteurs)', de: 0, t0: 0.15 },
      { tex: '$A\\,(\\operatorname{Com}A)^\\top=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}=(ad-bc)I_2$', de: 1, t0: 0.15, couleur: 'bleu', garde: true },
      { tex: '$A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$ si $ad-bc\\neq0$', de: 2, t0: 0.15, encadre: true, garde: true },
      { tex: 'Moyen mnémotechnique : on échange la diagonale, on change le signe de l\'autre diagonale.', de: 3, t0: 0.15, petit: true, garde: true },
      { tex: 'En général : $A\\,(\\operatorname{Com}A)^\\top=(\\operatorname{Com}A)^\\top A=\\det(A)\\,I_n$.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, pause: 1.5, texte: 'La comatrice d\'une matrice $2\\times2$.' },
      { duree: 3, pause: 2.5, texte: 'Le produit avec la transposée de la comatrice.' },
      { duree: 2.5, pause: 2.5, texte: 'La formule de l\'inverse.' },
      { duree: 3, texte: 'Comment la retenir, et le cas général.' }
    ]
  };
})();
