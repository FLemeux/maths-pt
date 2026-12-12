/* Chapitre 10 : produits scalaires classiques et projections (calculs). */
(function () {
  var A = (window.ANIMS = window.ANIMS || {});
  A['a10-x02'] = {
    titre: '$\\sum_{k=0}^nP(k)Q(k)$ sur $\\mathbb R_n[X]$', figure: false,
    lignes: [
      { tex: '$(P|Q)=\\sum_{k=0}^{n}P(k)Q(k)$ sur $\\mathbb R_n[X]$', de: 0, t0: 0.15 },
      { tex: 'Symétrique, bilinéaire, positive : $(P|P)=\\sum_{k=0}^nP(k)^2\\geq0$', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Défini : si $(P|P)=0$, chaque terme est nul, donc $P(0)=P(1)=\\cdots=P(n)=0$', de: 2, t0: 0.1, garde: true },
      { tex: '$P$ est de degré $\\leq n$ et a $n+1$ racines distinctes : $P=0$', de: 2, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: 'Sur $\\mathbb R_{n+1}[X]$, ce n\'est plus défini : $P=X(X-1)\\cdots(X-n)\\neq0$ et $(P|P)=0$', de: 3, t0: 0.15, couleur: 'rouge', petit: true, garde: true },
      { tex: 'Défini : compter les racines (autant de points que la dimension)', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Un produit scalaire « discret » sur des polynômes.' },
      { duree: 2.5, pause: 1.5, texte: 'Les propriétés faciles.' },
      { duree: 4, pause: 3, texte: 'Le caractère défini repose sur le nombre de racines.' },
      { duree: 3, pause: 2.5, texte: 'Le contre-exemple qui montre que le degré compte.' },
      { duree: 2, texte: 'La méthode.' }
    ]
  };
  A['a10-x03'] = {
    titre: '$\\int_0^{+\\infty}P(t)Q(t)e^{-t}\\,\\mathrm dt$ sur $\\mathbb R[X]$', figure: false,
    lignes: [
      { tex: '$(P|Q)=\\int_0^{+\\infty}P(t)Q(t)e^{-t}\\,\\mathrm dt$ sur $\\mathbb R[X]$', de: 0, t0: 0.15 },
      { tex: 'Bien défini : $t^2\\,P(t)Q(t)e^{-t}\\underset{t\\to+\\infty}{\\longrightarrow}0$ (croissances comparées), donc $PQe^{-t}=o\\left(\\frac1{t^2}\\right)$ : intégrable', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: 'Symétrique, bilinéaire, positive : immédiat.', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Défini : $t\\mapsto P(t)^2e^{-t}$ continue, positive, d\'intégrale nulle, donc nulle sur $[0,+\\infty[$', de: 2, t0: 0.4, garde: true },
      { tex: 'Alors $P$ a une infinité de racines : $P=0$', de: 2, t0: 0.7, couleur: 'bleu', garde: true },
      { tex: 'Calcul utile : $\\int_0^{+\\infty}t^ne^{-t}\\,\\mathrm dt=n!$, donc $(X^p|X^q)=(p+q)!$', de: 3, t0: 0.15, encadre: true, petit: true, garde: true },
      { tex: 'Même méthode pour $\\int_{-1}^1PQ$ ou $\\int_0^1PQ$ : polynôme nul sur un intervalle, donc nul.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Une intégrale généralisée.' },
      { duree: 3.5, pause: 2.5, texte: 'D\'abord la convergence.' },
      { duree: 5, pause: 3, texte: 'Positivité, puis le caractère défini par continuité.' },
      { duree: 3, texte: 'La valeur sur les monômes (fonction $\\Gamma$ aux entiers).' }
    ]
  };
  A['a10-x04'] = {
    titre: '$\\operatorname{Tr}(A^\\top B)$ sur $\\mathcal M_n(\\mathbb R)$', figure: false,
    lignes: [
      { tex: '$(A|B)=\\operatorname{Tr}(A^\\top B)=\\sum_{j}\\sum_{i}a_{ij}b_{ij}$', de: 0, t0: 0.15 },
      { tex: 'Le coefficient $(j,j)$ de $A^\\top B$ est $\\sum_ia_{ij}b_{ij}$ : c\'est le produit scalaire canonique de $\\mathbb R^{n^2}$.', de: 1, t0: 0.1, petit: true, garde: true },
      { tex: '$\\|A\\|^2=\\sum_{i,j}a_{ij}^2$ ; la base canonique $(E_{ij})$ est orthonormée.', de: 1, t0: 0.45, couleur: 'bleu', garde: true },
      { tex: '$S$ symétrique, $T$ antisymétrique : $\\operatorname{Tr}(S^\\top T)=\\operatorname{Tr}(ST)$ et $\\operatorname{Tr}\\big((ST)^\\top\\big)=\\operatorname{Tr}(T^\\top S^\\top)=-\\operatorname{Tr}(TS)=-\\operatorname{Tr}(ST)$', de: 2, t0: 0.1, petit: true, garde: true },
      { tex: 'Donc $(S|T)=0$ : $\\mathcal S_n(\\mathbb R)\\perp\\mathcal A_n(\\mathbb R)$', de: 2, t0: 0.5, couleur: 'rouge', garde: true },
      { tex: '$M=\\frac{M+M^\\top}2+\\frac{M-M^\\top}2$ : supplémentaires orthogonaux ; $\\ d(M,\\mathcal S_n)=\\left\\|\\frac{M-M^\\top}2\\right\\|$', de: 3, t0: 0.15, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 2, texte: 'Le produit scalaire canonique sur les matrices.' },
      { duree: 4, pause: 3, texte: 'On reconnaît la somme des produits coefficient par coefficient.' },
      { duree: 4.5, pause: 3, texte: 'Symétriques et antisymétriques sont orthogonales.' },
      { duree: 3, texte: 'Conséquence : projection et distance.' }
    ]
  };
  A['a10-x07'] = {
    titre: 'Gram-Schmidt dans $\\mathbb R_2[X]$', figure: false,
    lignes: [
      { tex: '$(P|Q)=\\int_{-1}^1PQ$ ; on orthonormalise $(1,X,X^2)$', de: 0, t0: 0.15 },
      { tex: '$\\|1\\|^2=2$ : $e_0=\\frac1{\\sqrt2}$', de: 1, t0: 0.1, garde: true },
      { tex: '$(X|1)=\\int_{-1}^1t\\,\\mathrm dt=0$ (imparité), $\\|X\\|^2=\\frac23$ : $e_1=\\sqrt{\\frac32}\\,X$', de: 2, t0: 0.1, garde: true },
      { tex: '$(X^2|X)=0$, $(X^2|1)=\\frac23$ : $\\ X^2-\\frac{(X^2|1)}{\\|1\\|^2}=X^2-\\frac13$', de: 3, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$\\left\\|X^2-\\frac13\\right\\|^2=\\frac25-\\frac49+\\frac29=\\frac8{45}$ : $e_2=\\sqrt{\\frac{45}8}\\left(X^2-\\frac13\\right)$', de: 3, t0: 0.5, garde: true },
      { tex: 'Utiliser la parité : sur $[-1,1]$, un polynôme pair est orthogonal à un polynôme impair', de: 4, t0: 0.1, encadre: true, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'La base canonique n\'est pas orthogonale.' },
      { duree: 2.5, pause: 1.5, texte: 'Premier vecteur.' },
      { duree: 3.5, pause: 2, texte: 'La parité fait l\'essentiel du travail.' },
      { duree: 5, pause: 3, texte: 'Troisième vecteur : on retire la projection, puis on normalise.' },
      { duree: 2, texte: 'L\'astuce.' }
    ]
  };
  A['a10-x10'] = {
    titre: 'Projeter sur un plan : deux méthodes', figure: false,
    lignes: [
      { tex: '$F=\\operatorname{Vect}(u_1,u_2)$, $u_1=(1,0,1)$, $u_2=(0,1,1)$ ; projeter $v=(1,2,0)$', de: 0, t0: 0.15 },
      { tex: 'Méthode 1 (normale) : $F$ a pour équation $x+y-z=0$, $n=(1,1,-1)$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$p(v)=v-\\frac{(v|n)}{\\|n\\|^2}n=(1,2,0)-\\frac33(1,1,-1)=(0,1,1)$', de: 1, t0: 0.4, couleur: 'bleu', garde: true },
      { tex: 'Méthode 2 (système) : $p(v)=\\alpha u_1+\\beta u_2$ avec $(v-p(v)|u_1)=(v-p(v)|u_2)=0$', de: 2, t0: 0.1, couleur: 'orange', garde: true },
      { tex: '$\\begin{cases}2\\alpha+\\beta=(v|u_1)=1\\\\\\alpha+2\\beta=(v|u_2)=2\\end{cases}$ : $\\alpha=0$, $\\beta=1$, $p(v)=u_2=(0,1,1)$', de: 2, t0: 0.45, couleur: 'orange', garde: true },
      { tex: 'Hyperplan : passer par la normale. En général : système (ou base orthonormée de $F$, puis $\\sum(v|e_i)e_i$)', de: 3, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Distance : $d(v,F)=\\|v-p(v)\\|=\\|(1,1,-1)\\|=\\sqrt3$.', de: 3, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'Un plan engendré par deux vecteurs non orthogonaux.' },
      { duree: 4, pause: 3, texte: 'Dans $\\mathbb R^3$, un plan est un hyperplan : sa normale suffit.' },
      { duree: 4.5, pause: 3, texte: 'Sans normale : on écrit les conditions d\'orthogonalité.' },
      { duree: 3, texte: 'Quelle méthode choisir.' }
    ]
  };
  A['a10-x11'] = {
    titre: 'Matrice d\'une projection orthogonale', figure: false,
    lignes: [
      { tex: 'Projection sur $H:\\ x+y+z=0$, $n=(1,1,1)$, base canonique (orthonormée)', de: 0, t0: 0.15 },
      { tex: '$p(x)=x-\\frac{(x|n)}{3}n$ : matriciellement $P=I_3-\\frac13nn^\\top=I_3-\\frac13J$', de: 1, t0: 0.1, couleur: 'bleu', garde: true },
      { tex: '$P=\\frac13\\begin{pmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{pmatrix}$', de: 2, t0: 0.15, garde: true },
      { tex: 'Contrôles : $P^\\top=P$, $\\ P^2=P$ ($J^2=3J$), $\\ \\operatorname{tr}P=2=\\dim H$, $\\ Pn=0$', de: 3, t0: 0.15, petit: true, garde: true },
      { tex: 'En base orthonormée : $P$ matrice d\'une projection orthogonale $\\iff P^2=P$ et $P^\\top=P$', de: 4, t0: 0.1, encadre: true, petit: true, garde: true },
      { tex: 'Symétrie orthogonale par rapport à $H$ : $S=2P-I_3$.', de: 4, t0: 0.5, petit: true, garde: true }
    ],
    etapes: [
      { duree: 1.5, texte: 'On cherche la matrice dans la base canonique.' },
      { duree: 3.5, pause: 2.5, texte: 'La formule de projection, écrite avec des matrices.' },
      { duree: 2.5, pause: 2, texte: 'La matrice.' },
      { duree: 3.5, pause: 2.5, texte: 'On vérifie toujours.' },
      { duree: 3, texte: 'Caractérisation, et la symétrie associée.' }
    ]
  };
})();
