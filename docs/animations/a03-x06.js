/* Matrice de la dérivation sur R_3[X], colonne par colonne. */
(window.ANIMS = window.ANIMS || {})['a03-x06'] = {
  titre: 'Matrice de la dérivation sur $\\mathbb R_3[X]$',
  figure: false,
  lignes: [
    { tex: 'Base canonique $(1,X,X^2,X^3)$ ; on range en colonnes les coordonnées des images.', de: 0, t0: 0.2, petit: true },
    { tex: '$D(1)=0,\\quad D(X)=1,\\quad D(X^2)=2X,\\quad D(X^3)=3X^2$', de: 1, t0: 0.15 },
    { tex: '$\\begin{pmatrix}0&\\color{#e07b2e}{1}&0&0\\\\0&0&\\color{#e07b2e}{2}&0\\\\0&0&0&\\color{#e07b2e}{3}\\\\0&0&0&0\\end{pmatrix}$', de: 2, t0: 0.1, garde: true },
    { tex: 'Colonne $j$ : coordonnées de $D(X^{j})=jX^{j-1}$, d\'où la sur-diagonale $1,2,3$.', de: 2, t0: 0.5, petit: true, garde: true },
    { tex: '$\\operatorname{Ker}D=\\mathbb R_0[X]$ (constantes), $\\ \\operatorname{rg}D=3$, $\\ \\operatorname{Im}D=\\mathbb R_2[X]$', de: 3, t0: 0.15, garde: true },
    { tex: '$D^3\\neq0$ ($D^3(X^3)=6$) et $D^4=0$ : nilpotente d\'indice $4$', de: 3, t0: 0.5, couleur: 'rouge', garde: true },
    { tex: 'Sur $\\mathbb R_n[X]$ : nilpotente d\'indice $n+1$, non diagonalisable (sauf $n=0$)', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 2, texte: 'La méthode : images des vecteurs de base, en colonnes.' },
    { duree: 3, pause: 2, texte: 'On dérive chaque vecteur de la base.' },
    { duree: 3.5, pause: 3, texte: 'Chaque image a une seule coordonnée non nulle, juste au-dessus de la diagonale.' },
    { duree: 3.5, pause: 3, texte: 'On lit noyau, rang et nilpotence sur la matrice.' },
    { duree: 2.5, texte: 'En général.' }
  ]
};
