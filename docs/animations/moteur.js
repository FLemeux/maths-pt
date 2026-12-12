/* Moteur d'animations pas à pas — appli Maths PT.
   Une animation = un objet de description (voir animations/*.js) : un repère, des objets graphiques,
   des lignes de calcul (LaTeX) et des étapes. Ce qui est affiché ne dépend que de (étape s, avancement p) :
   on peut avancer, reculer, sauter à une étape.

   Objets (champs communs) :
     de       étape d'apparition ; t0, t1 : fondu d'entrée dans cette étape (fractions de l'étape)
     jusqua   étape où l'objet s'estompe (jusqu'à l'opacité « reste », 0 par défaut)
     m0, m1   portion de l'étape « de » pendant laquelle l'objet se transforme : les champs donnés
              comme fonctions reçoivent u ∈ [0, 1] (0 au début, 1 ensuite) en second argument
   Types : courbe (f), param (x(t), y(t)), aire, bande, rects, point, segment, droite, vecteur, arc,
           polygone, texte (SVG) et tex (LaTeX par-dessus la figure). En 3D (repere.proj), les points ont 3 coordonnées. */
(function () {
  var COUL = { bleu: '#1f4e9c', orange: '#e07b2e', vert: '#2a9466', rouge: '#c0392b', violet: '#7b4bb3',
               encre: '#1d1d1f', gris: '#8a8a90', grisclair: '#c9c9ce' };
  function c(x) { return COUL[x] || x || COUL.encre; }
  function lisse(x) { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); }
  function rampe(p, a, b) { return b > a ? lisse((p - a) / (b - a)) : (p >= a ? 1 : 0); }
  var cacheTex = {};
  function katexHtml(x, grand) {
    var k = (grand ? 'D' : 'T') + x;
    if (!(k in cacheTex)) cacheTex[k] = katex.renderToString((grand ? '\\displaystyle ' : '') + x, { throwOnError: false });
    return cacheTex[k];
  }
  function tex(t, grand) { return t.replace(/\$([^$]+)\$/g, function (m, x) { return katexHtml(x, grand); }); }

  function visibilite(o, s, p) {
    if (o.de === undefined) o.de = 0;
    if (s < o.de) return 0;
    var a = s === o.de ? rampe(p, o.t0 || 0, o.t1 === undefined ? (o.t0 || 0) + 0.3 : o.t1) : 1;
    if (o.jusqua !== undefined && s >= o.jusqua) {
      var r = o.reste || 0;
      a *= s === o.jusqua ? 1 - (1 - r) * rampe(p, 0, 0.3) : r;
    }
    return a;
  }

  window.Animation = function (racine, A) {
    var n = A.param ? A.param.val : (A.n || 0), s = 0, p = 0, lecture = true, unPas = false, attente = 0, dernier = null;
    var sansFig = A.figure === false;
    racine.classList.add('anim');
    if (sansFig) racine.classList.add('anim-sansfig');
    racine.innerHTML =
      '<div class="anim-scene">' + (sansFig ? '' : '<div class="anim-fig"><div class="anim-cadre"><svg viewBox="0 0 600 430" preserveAspectRatio="xMidYMid meet"></svg>' +
      '<div class="anim-sur"></div></div><div class="anim-mesure"></div></div>') + '<div class="anim-calc"></div></div>' +
      '<p class="anim-com"></p>' +
      (A.param ? '<label class="anim-param"><span></span><input type="range" min="' + A.param.min + '" max="' + A.param.max +
        '" step="1" value="' + n + '"></label>' : '') +
      '<div class="anim-ctrl"><button data-a="prec" aria-label="Étape précédente">‹</button>' +
      '<button data-a="lect" class="anim-lect" aria-label="Lecture / pause">❚❚</button>' +
      '<button data-a="suiv" aria-label="Étape suivante">›</button><span class="anim-points"></span></div>';
    var svg = racine.querySelector('svg'), sur = racine.querySelector('.anim-sur'), calc = racine.querySelector('.anim-calc'),
        com = racine.querySelector('.anim-com'), mes = racine.querySelector('.anim-mesure'),
        pts = racine.querySelector('.anim-points'), bLect = racine.querySelector('.anim-lect');

    var lignes = A.lignes.map(function (l) {
      var d = document.createElement('div');
      d.className = 'anim-ligne' + (l.encadre ? ' anim-encadre' : '') + (l.petit ? ' anim-petit' : '') + (l.titre ? ' anim-titre' : '');
      d.style.color = c(l.couleur); d.innerHTML = tex(l.tex, !l.petit);
      calc.appendChild(d); return { l: l, d: d };
    });
    A.etapes.forEach(function (e, i) {
      var b = document.createElement('button'); b.setAttribute('aria-label', 'Étape ' + (i + 1));
      b.onclick = function () { lecture = false; aller(i, 0); unPas = true; dessiner(); }; pts.appendChild(b);
    });

    /* ---------- repère ---------- */
    var Rp = A.repere || {}, R = { g: Rp.marge === undefined ? 74 : Rp.marge, d: 585, h: 22, b: 385 };
    // Vue 3D orientable : repere.vue = [azimut, élévation] en degrés ; on tourne en faisant glisser le doigt.
    var vue = Rp.vue ? Rp.vue.slice() : null, vueTouchee = false, debut = null;
    if (vue) Rp.proj = G.vue(vue[0], vue[1]);
    if (Rp.ortho || Rp.proj) { R.g = 20; R.d = 580; R.h = 15; R.b = 415; }
    function bornes() {
      var x = typeof Rp.x === 'function' ? Rp.x(n) : Rp.x, y = Rp.y;
      if (!Rp.ortho) return { x: x, y: y, ox: R.g, oy: R.b, kx: (R.d - R.g) / (x[1] - x[0]), ky: (R.b - R.h) / (y[1] - y[0]) };
      var k = Math.min((R.d - R.g) / (x[1] - x[0]), (R.b - R.h) / (y[1] - y[0]));
      var lx = (x[1] - x[0]) * k, ly = (y[1] - y[0]) * k;
      return { x: x, y: y, ox: (R.g + R.d - lx) / 2, oy: (R.h + R.b + ly) / 2, kx: k, ky: k };
    }
    var B;
    function X(x) { return B.ox + (x - B.x[0]) * B.kx; }
    function Y(y) { return B.oy - (y - B.y[0]) * B.ky; }
    function P(pt) {             // point (2D ou 3D) -> coordonnées écran
      if (pt.length === 3) { var q = Rp.proj(pt); return [X(q[0]), Y(q[1])]; }
      return [X(pt[0]), Y(pt[1])];
    }
    function attr(o) { return Object.keys(o).map(function (k) { return k + '="' + o[k] + '"'; }).join(' '); }
    var marqueurs = {};
    function fleche(coul) {
      var id = 'fl' + coul.replace(/[^a-z0-9]/gi, '');
      marqueurs[id] = '<marker id="' + id + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
        '<path d="M0 0L10 5L0 10z" fill="' + coul + '"/></marker>';
      return 'url(#' + id + ')';
    }

    function dessiner() {
      if (!sansFig) dessinerFigure();
      lignes.forEach(function (L) {
        var l = L.l, a = visibilite(l, s, p);
        var entree = s === l.de ? rampe(p, l.t0 || 0, l.t1 === undefined ? (l.t0 || 0) + 0.3 : l.t1) : (s > l.de ? 1 : 0);
        L.d.style.display = a > 0.003 ? '' : 'none';
        L.d.style.opacity = (a * (l.de < s && !l.garde ? 0.5 : 1)).toFixed(3);
        L.d.style.transform = 'translateY(' + (10 * (1 - entree)).toFixed(1) + 'px)';
      });
      if (com.dataset.s !== String(s)) { com.innerHTML = tex(A.etapes[s].texte, false); com.dataset.s = s; }
      [].forEach.call(pts.children, function (b, i) { b.className = i === s ? 'on' : (i < s ? 'vu' : ''); });
      bLect.textContent = lecture ? '❚❚' : '▶︎';
    }

    function dessinerFigure() {
      B = bornes(); marqueurs = {};
      var h = [], hs = [];
      // grille éventuelle
      if (Rp.grille) {
        for (var gx = Math.ceil(B.x[0]); gx <= B.x[1]; gx++) h.push('<line ' + attr({ x1: X(gx), y1: Y(B.y[0]), x2: X(gx), y2: Y(B.y[1]), stroke: '#e6e4dd' }) + '/>');
        for (var gy = Math.ceil(B.y[0]); gy <= B.y[1]; gy++) h.push('<line ' + attr({ x1: X(B.x[0]), y1: Y(gy), x2: X(B.x[1]), y2: Y(gy), stroke: '#e6e4dd' }) + '/>');
      }
      var axes = [];
      if (Rp.proj) {
        if (Rp.axes !== false) [[1.6, 0, 0, 'x'], [0, 1.6, 0, 'y'], [0, 0, 1.6, 'z']].forEach(function (e) {
          var o = P([0, 0, 0]), q = P(e.slice(0, 3));
          axes.push('<line ' + attr({ x1: o[0], y1: o[1], x2: q[0], y2: q[1], stroke: '#777', 'stroke-width': 1.2, 'marker-end': fleche('#777') }) + '/>');
          axes.push('<text class="lab" x="' + (q[0] + 6) + '" y="' + (q[1] - 4) + '" fill="#777">' + e[3] + '</text>');
        });
      } else if ((Rp.ortho || Rp.centre) && Rp.axes !== false) {      // axes centrés en O, avec flèches
        axes.push('<line ' + attr({ x1: X(B.x[0]), y1: Y(0), x2: X(B.x[1]), y2: Y(0), stroke: '#555', 'stroke-width': 1.2, 'marker-end': fleche('#555') }) + '/>');
        axes.push('<line ' + attr({ x1: X(0), y1: Y(B.y[0]), x2: X(0), y2: Y(B.y[1]), stroke: '#555', 'stroke-width': 1.2, 'marker-end': fleche('#555') }) + '/>');
      } else if (Rp.x && Rp.axes !== false) {                     // repère « graphe » : axes en bas à gauche
        var pt = Rp.pointilles ? Rp.pointilles(n, s) : null;
        if (pt) {
          axes.push('<line ' + attr({ x1: R.g, y1: R.b, x2: X(pt[0]), y2: R.b, stroke: '#333', 'stroke-width': 1.4 }) + '/>');
          axes.push('<line ' + attr({ x1: X(pt[0]) + 3, y1: R.b, x2: X(pt[1]) - 3, y2: R.b, stroke: '#fbfaf6', 'stroke-width': 5 }) + '/>');
          axes.push('<line ' + attr({ x1: X(pt[0]) + 3, y1: R.b, x2: X(pt[1]) - 3, y2: R.b, stroke: '#333', 'stroke-width': 2, 'stroke-dasharray': '2 6' }) + '/>');
          axes.push('<text class="ax" x="' + (X(pt[0]) + X(pt[1])) / 2 + '" y="' + (R.b + 24) + '" text-anchor="middle">⋯</text>');
          axes.push('<line ' + attr({ x1: X(pt[1]), y1: R.b, x2: R.d, y2: R.b, stroke: '#333', 'stroke-width': 1.4 }) + '/>');
        } else axes.push('<line ' + attr({ x1: R.g, y1: R.b, x2: R.d, y2: R.b, stroke: '#333', 'stroke-width': 1.4 }) + '/>');
        axes.push('<line ' + attr({ x1: R.g, y1: R.b, x2: R.g, y2: R.h - 6, stroke: '#333', 'stroke-width': 1.4 }) + '/>');
        (typeof Rp.xticks === 'function' ? Rp.xticks(n, s) : (Rp.xticks || [])).forEach(function (t) {
          axes.push('<line ' + attr({ x1: X(t[0]), y1: R.b, x2: X(t[0]), y2: R.b + 5, stroke: '#333' }) + '/>');
          if (t[1]) axes.push('<text class="ax" x="' + X(t[0]) + '" y="' + (R.b + 24) + '" text-anchor="middle">' + t[1] + '</text>');
        });
        (typeof Rp.yticks === 'function' ? Rp.yticks(n, s) : (Rp.yticks || [])).forEach(function (t) {
          axes.push('<line ' + attr({ x1: R.g - 5, y1: Y(t[0]), x2: R.g, y2: Y(t[0]), stroke: '#333' }) + '/>');
          if (t[2]) axes.push('<line ' + attr({ x1: R.g, y1: Y(t[0]), x2: X(t[2]), y2: Y(t[0]), stroke: '#888', 'stroke-dasharray': '4 4' }) + '/>');
          axes.push('<text class="ax" x="' + (R.g - 10) + '" y="' + (Y(t[0]) + 6) + '" text-anchor="end">' + t[1] + '</text>');
        });
      }
      if (Rp.axesDessous) { h = h.concat(axes); axes = []; }

      A.objets.forEach(function (o) {
        var a = visibilite(o, s, p); if (a <= 0.003) return;
        var u = s > o.de ? 1 : rampe(p, o.m0 || 0, o.m1 === undefined ? 1 : o.m1);
        function V(v) { return typeof v === 'function' ? v(n, u, s) : v; }
        var col = c(V(o.couleur)), ep = o.epaisseur || 2.6, tir = o.pointille ? (o.pointille === true ? '6 5' : o.pointille) : null;
        var base = { stroke: col, 'stroke-width': ep, opacity: a.toFixed(3), fill: 'none' };
        if (tir) base['stroke-dasharray'] = tir;
        if (o.type === 'courbe' || o.type === 'param') {
          var t0 = V(o.de_x !== undefined ? o.de_x : o.t[0]), t1 = V(o.a_x !== undefined ? o.a_x : o.t[1]);
          var fin = (s === o.de && o.trace) ? t0 + (t1 - t0) * rampe(p, o.m0 || 0, o.m1 === undefined ? 0.8 : o.m1) : t1;
          if (fin === t0) return;
          var d = '', N = o.points || 160;
          for (var i = 0; i <= N; i++) {
            var t = t0 + (fin - t0) * i / N, q = o.type === 'courbe' ? [X(t), Y(o.f(t, n, u))] : P(o.f(t, n, u));
            d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
          }
          var at = Object.assign({}, base, { d: d });
          if (o.remplir) { at.fill = col; at['fill-opacity'] = o.remplir; }
          h.push('<path ' + attr(at) + '/>');
        } else if (o.type === 'aire') {
          var u0 = V(o.de_x), u1 = V(o.a_x), d2 = 'M' + X(u0) + ' ' + Y(0);
          for (var j = 0; j <= 80; j++) { var tt = u0 + (u1 - u0) * j / 80; d2 += 'L' + X(tt).toFixed(1) + ' ' + Y(o.f(tt)).toFixed(1); }
          h.push('<path d="' + d2 + 'L' + X(u1) + ' ' + Y(0) + 'Z" fill="' + col + '" opacity="' + (o.opacite || 0.15) * a + '"/>');
        } else if (o.type === 'bande') {
          h.push('<rect ' + attr({ x: X(o.x0), y: R.h, width: X(o.x1) - X(o.x0), height: R.b - R.h, fill: col, opacity: 0.08 * a }) + '/>');
        } else if (o.type === 'rects') {
          var L = V(o.liste), k = L.length;
          L.forEach(function (r, i) {
            var b = a * (s === o.de && o.cascade ? rampe(p, 0.05 + 0.75 * i / k, 0.05 + 0.75 * (i + 1.5) / k) : 1);
            if (b <= 0.003) return;
            var yb = r[3] || 0;  // r = [x0, x1, haut, bas éventuel]
            h.push('<rect ' + attr({ x: X(r[0]), y: Y(r[2]), width: X(r[1]) - X(r[0]), height: Y(yb) - Y(r[2]),
              fill: col, 'fill-opacity': (o.opacite || 0.3) * b, stroke: col, 'stroke-opacity': (o.trait === undefined ? 0.9 : o.trait) * b, 'stroke-width': o.epaisseur || 1.6 }) + '/>');
          });
        } else if (o.type === 'point') {
          var q1 = P(V(o.en));
          h.push('<circle ' + attr({ cx: q1[0], cy: q1[1], r: o.rayon || 4.5, fill: col, opacity: a }) + '/>');
          if (o.nom) hs.push(etiquette(q1, o.nom, o.pos || 'ne', col, a));
        } else if (o.type === 'segment' || o.type === 'vecteur') {
          var A1 = o.type === 'vecteur' && !o.depuis ? (Rp.proj ? [0, 0, 0] : [0, 0]) : V(o.depuis || o.de_pt), B1 = V(o.vers);
          var qa = P(A1), qb = P(B1);
          var at2 = Object.assign({}, base, { x1: qa[0], y1: qa[1], x2: qb[0], y2: qb[1] });
          if (o.type === 'vecteur') at2['marker-end'] = fleche(col);
          h.push('<line ' + attr(at2) + '/>');
          if (o.nom) hs.push(etiquette(o.milieu ? [(qa[0] + qb[0]) / 2, (qa[1] + qb[1]) / 2] : qb, o.nom, o.pos || 'ne', col, a));
        } else if (o.type === 'droite') {      // droite passant par « par », dirigée par « dir », tracée sur [-L, L]
          var M0 = V(o.par || (Rp.proj ? [0, 0, 0] : [0, 0])), dv = V(o.dir), Lg = o.longueur || 20;
          var e1 = M0.map(function (x, i) { return x - Lg * dv[i]; }), e2 = M0.map(function (x, i) { return x + Lg * dv[i]; });
          var qa2 = P(e1), qb2 = P(e2);
          h.push('<line ' + attr(Object.assign({}, base, { x1: qa2[0], y1: qa2[1], x2: qb2[0], y2: qb2[1] })) + '/>');
          if (o.nom) { var en = V(o.posNom); hs.push(etiquette(P(en), o.nom, o.pos || 'ne', col, a)); }
        } else if (o.type === 'arc') {         // arc d'angle de centre « centre », rayon r, de l'angle a0 à a1 (radians)
          var C = V(o.centre || [0, 0]), r0 = o.r || 0.35, a0 = V(o.a0), a1 = V(o.a1), d3 = '', M = 40;
          if (Math.abs(a1 - a0) < 1e-3) return;
          for (var m = 0; m <= M; m++) {
            var th = a0 + (a1 - a0) * m / M, qq = P([C[0] + r0 * Math.cos(th), C[1] + r0 * Math.sin(th)]);
            d3 += (m ? 'L' : 'M') + qq[0].toFixed(1) + ' ' + qq[1].toFixed(1);
          }
          var at3 = Object.assign({}, base, { d: d3, 'stroke-width': o.epaisseur || 1.8 });
          if (o.fleche !== false) at3['marker-end'] = fleche(col);
          h.push('<path ' + attr(at3) + '/>');
          if (o.nom) {
            var am = (a0 + a1) / 2, rr = r0 + (o.ecart || 0.22);
            hs.push(etiquette(P([C[0] + rr * Math.cos(am), C[1] + rr * Math.sin(am)]), o.nom, 'c', col, a));
          }
        } else if (o.type === 'polygone') {
          var Q = V(o.sommets).map(P);
          var at4 = Object.assign({}, base, { points: Q.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') });
          if (o.remplir) { at4.fill = col; at4['fill-opacity'] = o.remplir; }
          h.push('<polygon ' + attr(at4) + '/>');
        } else if (o.type === 'texte') {
          var xx = V(o.x), yy = V(o.y);
          h.push('<text class="lab" x="' + X(xx) + '" y="' + Y(yy) + '" fill="' + col + '" opacity="' + a + '">' + o.texte + '</text>');
        } else if (o.type === 'tex') {
          hs.push(etiquette(P(V(o.en)), o.tex, o.pos || 'c', col, a));
        }
      });
      var defs = '<defs>' + Object.keys(marqueurs).map(function (k) { return marqueurs[k]; }).join('') + '</defs>';
      svg.innerHTML = defs + h.join('') + axes.join('');
      sur.innerHTML = hs.join('');
      if (A.mesure) { var mt = A.mesure(n, s); if (mes.dataset.t !== mt) { mes.innerHTML = tex(mt, false); mes.dataset.t = mt; } }
    }
    // Étiquette LaTeX posée par-dessus la figure (pos : n, s, e, o, ne, no, se, so, c)
    function etiquette(q, t, pos, col, a) {
      var dx = { e: 0, o: -100, n: -50, s: -50, ne: 0, no: -100, se: 0, so: -100, c: -50 }[pos],
          dy = { e: -50, o: -50, n: -100, s: 0, ne: -100, no: -100, se: 0, so: 0, c: -50 }[pos];
      var mx = pos === 'c' ? 0 : /e/.test(pos) ? 7 : /o/.test(pos) ? -7 : 0,
          my = pos === 'c' ? 0 : /n/.test(pos) ? -5 : /s/.test(pos) ? 5 : 0;
      return '<span style="left:' + (q[0] / 6).toFixed(2) + '%;top:' + (q[1] / 4.3).toFixed(2) + '%;color:' + col + ';opacity:' + a.toFixed(3) +
        ';transform:translate(calc(' + dx + '% + ' + mx + 'px),calc(' + dy + '% + ' + my + 'px))">' + tex('$' + t + '$', false) + '</span>';
    }
    function aller(i, q) { s = Math.max(0, Math.min(A.etapes.length - 1, i)); p = q; attente = 0; dessiner(); }

    function boucle(t) {
      if (!document.body.contains(racine)) return;       // animation retirée de la page
      // 3D : petit balancement de la vue au début pour révéler la profondeur (s'arrête dès qu'on touche la figure)
      if (vue && !vueTouchee) {
        if (debut === null) debut = t;
        var e = (t - debut) / 1000;
        if (e < 3.2) { vue[0] = Rp.vue[0] + 22 * Math.sin(2 * Math.PI * e / 3.2); Rp.proj = G.vue(vue[0], vue[1]); if (!(lecture || unPas)) dessiner(); }
        else if (vue[0] !== Rp.vue[0]) { vue[0] = Rp.vue[0]; Rp.proj = G.vue(vue[0], vue[1]); dessiner(); }
      }
      if (dernier !== null && (lecture || unPas)) {
        var dt = Math.min(0.1, (t - dernier) / 1000);
        if (p < 1) { p = Math.min(1, p + dt / A.etapes[s].duree); dessiner(); }
        else if (unPas) { unPas = false; dessiner(); }
        else if (s < A.etapes.length - 1) { attente += dt; if (attente > (A.etapes[s].pause || A.pause || 1.6)) aller(s + 1, 0); }
        else { lecture = false; dessiner(); }
      }
      dernier = t; requestAnimationFrame(boucle);
    }
    racine.querySelector('.anim-ctrl').addEventListener('click', function (e) {
      var a = e.target.dataset && e.target.dataset.a; if (!a) return;
      if (a === 'lect') {
        if (!lecture && s === A.etapes.length - 1 && p >= 1) aller(0, 0);
        lecture = !lecture; unPas = false;
      } else if (a === 'suiv') {
        lecture = false;
        if (p < 1) { p = 1; unPas = false; }
        else if (s < A.etapes.length - 1) { aller(s + 1, 0); unPas = true; }
      } else if (a === 'prec') {
        lecture = false; unPas = false;
        aller(Math.max(0, s - 1), 1);
      }
      dessiner();
    });
    if (A.param) {
      var curseur = racine.querySelector('.anim-param input'), etq = racine.querySelector('.anim-param span');
      var maj = function () { n = +curseur.value; etq.innerHTML = '<i>' + A.param.nom + '</i> = ' + n; dessiner(); };
      curseur.addEventListener('input', maj); maj();
    }
    if (vue && svg) {
      var cadre = racine.querySelector('.anim-cadre'), glisse = null;
      cadre.classList.add('anim-3d');
      var aide = document.createElement('div'); aide.className = 'anim-aide'; aide.textContent = '↻ Faites glisser pour tourner';
      var reinit = document.createElement('button'); reinit.className = 'anim-reinit'; reinit.textContent = '⟲'; reinit.title = 'Vue initiale';
      cadre.appendChild(aide); cadre.appendChild(reinit);
      reinit.onclick = function () { vue = Rp.vue.slice(); Rp.proj = G.vue(vue[0], vue[1]); dessiner(); };
      cadre.addEventListener('pointerdown', function (e) {
        if (e.target === reinit) return;
        glisse = { x: e.clientX, y: e.clientY, az: vue[0], el: vue[1] }; vueTouchee = true;
        cadre.setPointerCapture(e.pointerId); aide.style.opacity = 0;
      });
      cadre.addEventListener('pointermove', function (e) {
        if (!glisse) return;
        var k = 300 / cadre.clientWidth;            // même sensibilité quelle que soit la taille de l'écran
        vue[0] = glisse.az - (e.clientX - glisse.x) * 0.6 * k;
        vue[1] = Math.max(-85, Math.min(85, glisse.el + (e.clientY - glisse.y) * 0.6 * k));
        Rp.proj = G.vue(vue[0], vue[1]); dessiner();
      });
      ['pointerup', 'pointercancel'].forEach(function (t) { cadre.addEventListener(t, function () { glisse = null; }); });
    }
    dessiner(); requestAnimationFrame(boucle);
  };
})();

/* Petits outils de géométrie pour les descriptions d'animations. */
window.G = {
  pol: function (r, t) { return [r * Math.cos(t), r * Math.sin(t)]; },
  rot: function (P, t) { return [P[0] * Math.cos(t) - P[1] * Math.sin(t), P[0] * Math.sin(t) + P[1] * Math.cos(t)]; },
  // réflexion d'axe la droite passant par O d'angle a
  refl: function (P, a) { return [P[0] * Math.cos(2 * a) + P[1] * Math.sin(2 * a), P[0] * Math.sin(2 * a) - P[1] * Math.cos(2 * a)]; },
  ang: function (P) { return Math.atan2(P[1], P[0]); },
  norme: function (P) { return Math.hypot.apply(null, P); },
  mil: function (A, B) { return A.map(function (x, i) { return (x + B[i]) / 2; }); },
  lin: function (A, B, u) { return A.map(function (x, i) { return x + (B[i] - x) * u; }); },
  mat: function (M, P) { return M.map(function (l) { return l.reduce(function (s, x, j) { return s + x * P[j]; }, 0); }); },
  // vue cavalière : x vers l'avant-gauche
  cav: function (p) { return [p[1] - 0.5 * p[0], p[2] - 0.38 * p[0]]; }
};
/* Projection orthogonale vue depuis l'azimut az et l'élévation el (en degrés). */
G.vue = function (az, el) {
  az *= Math.PI / 180; el *= Math.PI / 180;
  var d = [-Math.sin(az), Math.cos(az), 0], h = [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)];
  return function (p) { return [p[0] * d[0] + p[1] * d[1] + p[2] * d[2], p[0] * h[0] + p[1] * h[1] + p[2] * h[2]]; };
};
