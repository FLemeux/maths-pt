/* Ker u = Ker u² ⟺ E = Ker u ⊕ Im u (dimension finie). Exercice sans figure. */
(window.ANIMS = window.ANIMS || {})['a03-x04'] = {
  titre: '$\\operatorname{Ker}u=\\operatorname{Ker}u^2\\iff E=\\operatorname{Ker}u\\oplus\\operatorname{Im}u$',
  figure: false,
  lignes: [
    { tex: 'Toujours : $\\operatorname{Ker}u\\subset\\operatorname{Ker}u^2$ et $\\operatorname{Im}u^2\\subset\\operatorname{Im}u$.', de: 0, t0: 0.2, garde: true },
    { tex: '$(\\Rightarrow)$ Intersection : soit $y\\in\\operatorname{Ker}u\\cap\\operatorname{Im}u$, $y=u(x)$.', de: 1, t0: 0.1, couleur: 'bleu' },
    { tex: 'Alors $u^2(x)=u(y)=0$, donc $x\\in\\operatorname{Ker}u^2=\\operatorname{Ker}u$, et $y=u(x)=0$.', de: 1, t0: 0.45, couleur: 'bleu' },
    { tex: 'Dimensions : $\\dim\\operatorname{Ker}u+\\dim\\operatorname{Im}u=\\dim E$ (théorème du rang).', de: 2, t0: 0.2, couleur: 'bleu' },
    { tex: 'Intersection nulle + dimensions qui s\'ajoutent : $E=\\operatorname{Ker}u\\oplus\\operatorname{Im}u$.', de: 2, t0: 0.6, couleur: 'bleu', garde: true },
    { tex: '$(\\Leftarrow)$ Soit $x\\in\\operatorname{Ker}u^2$ : $u(x)\\in\\operatorname{Ker}u\\cap\\operatorname{Im}u=\\{0\\}$, donc $x\\in\\operatorname{Ker}u$.', de: 3, t0: 0.2, couleur: 'vert', garde: true },
    { tex: 'Contre-exemple quand ça échoue : $u$ nilpotent non nul, $\\operatorname{Im}u\\subset\\operatorname{Ker}u$.', de: 4, t0: 0.1, petit: true, garde: true },
    { tex: 'Équivaut aussi à $\\operatorname{Im}u=\\operatorname{Im}u^2$ (même rang)', de: 4, t0: 0.5, encadre: true, petit: true, garde: true }
  ],
  etapes: [
    { duree: 2, texte: 'Les inclusions toujours vraies.' },
    { duree: 4, pause: 3, texte: 'Sens direct : d\'abord l\'intersection.' },
    { duree: 3.5, pause: 3, texte: 'Puis les dimensions, grâce au théorème du rang.' },
    { duree: 3, pause: 3, texte: 'Réciproque.' },
    { duree: 3, texte: 'Pour aller plus loin.' }
  ]
};
