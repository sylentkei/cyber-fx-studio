/* Maus & Cursor */

FX.register({
  id: 'csparks', cat: 'cursor', group: 'trail', mount: 'cursor',
  name: ['Funkenspur', 'Spark trail'],
  desc: ['Hinter der Maus sprühen Funken, die langsam herunterfallen und verglühen.', 'Sparks spray out behind the mouse, slowly falling and burning out.'],
  params: [
    P.text('colors', ['Farben', 'Colors'], '#00f0ff, #ff2a6d, #f9f002', ['Funkenfarben, durch Kommas getrennt.', 'Spark colors, separated by commas.']),
    P.range('amount', ['Menge', 'Amount'], 1, 15, 1, 4, ['Funken pro Mausbewegung.', 'Sparks per mouse movement.']),
    P.range('size', ['Größe', 'Size'], 0.5, 8, 0.1, 2.5, ['Größe der Funken.', 'Size of the sparks.']),
    P.range('gravity', ['Schwerkraft', 'Gravity'], -2, 3, 0.05, 1, ['Negativ = Funken steigen auf.', 'Negative = sparks rise.']),
    P.range('life', ['Lebensdauer', 'Lifetime'], 0.2, 3, 0.05, 0.9, ['Wie lange ein Funke sichtbar ist (Sekunden).', 'How long a spark is visible (seconds).'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, p = [], cols = H.list(o.colors);
    if (!cols.length) cols = ['#fff'];
    m.on('move', function (mm) {
      if (!mm.inside) return;
      for (var i = 0; i < o.amount; i++) p.push({ x: mm.x, y: mm.y, vx: H.rand(-60, 60) + mm.vx * 3, vy: H.rand(-80, 20) + mm.vy * 3, l: o.life, c: H.pick(cols), s: H.rand(0.5, 1) * o.size });
    });
    var stop = H.loop(function (dt) {
      s.clear(0); x.globalCompositeOperation = 'lighter';
      p = p.filter(function (q) {
        q.vy += 300 * o.gravity * dt; q.vx *= 0.97; q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt;
        var k = Math.max(0, q.l / o.life);
        x.fillStyle = q.c; x.globalAlpha = k; x.beginPath(); x.arc(q.x, q.y, q.s * (0.4 + k * 0.6), 0, 6.283); x.fill();
        return q.l > 0;
      });
      if (p.length > 1500) p.splice(0, p.length - 1500);
      x.globalAlpha = 1;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'cfairy', cat: 'cursor', group: 'trail', mount: 'cursor',
  name: ['Feenstaub', 'Fairy dust'],
  desc: ['Kleine funkelnde Sterne in Regenbogenfarben rieseln von der Maus.', 'Tiny twinkling stars in rainbow colors trickle off the mouse.'],
  params: [
    P.text('chars', ['Zeichen', 'Characters'], '✦,✧,★,·', ['Zeichen, die als Sterne benutzt werden.', 'Characters used as stars.']),
    P.select('palette', ['Farben', 'Colors'], [['rainbow', ['Regenbogen', 'Rainbow']], ['neon', ['Neon', 'Neon']], ['gold', ['Gold', 'Gold']], ['white', ['Weiß', 'White']]], 'rainbow', ['Farbschema der Sterne.', 'Color scheme of the stars.']),
    P.range('size', ['Größe', 'Size'], 6, 40, 1, 16, ['Größe der Sterne.', 'Size of the stars.']),
    P.range('amount', ['Menge', 'Amount'], 1, 6, 1, 2, ['Sterne pro Bewegung.', 'Stars per movement.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, p = [], ch = H.list(o.chars), h = 0;
    if (!ch.length) ch = ['*'];
    function col() {
      if (o.palette === 'neon') return H.pick(['#00f0ff', '#ff2a6d', '#f9f002', '#b026ff']);
      if (o.palette === 'gold') return H.pick(['#ffd36b', '#ffe9a8', '#ffb02e']);
      if (o.palette === 'white') return '#ffffff';
      h = (h + 7) % 360; return 'hsl(' + h + ',100%,65%)';
    }
    m.on('move', function (mm) {
      if (!mm.inside) return;
      for (var i = 0; i < o.amount; i++) p.push({ x: mm.x + H.rand(-6, 6), y: mm.y + H.rand(-6, 6), vx: H.rand(-20, 20), vy: H.rand(10, 50), l: 1.2, c: col(), ch: H.pick(ch), r: Math.random() * 6, s: H.rand(0.5, 1) * o.size });
    });
    var stop = H.loop(function (dt) {
      s.clear(0); x.textAlign = 'center'; x.textBaseline = 'middle';
      p = p.filter(function (q) {
        q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt; q.r += dt * 3;
        x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.globalAlpha = Math.max(0, q.l / 1.2);
        x.fillStyle = q.c; x.shadowColor = q.c; x.shadowBlur = 8; x.font = q.s + 'px Segoe UI Symbol, sans-serif'; x.fillText(q.ch, 0, 0); x.restore();
        return q.l > 0;
      });
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'crainbow', cat: 'cursor', group: 'trail', mount: 'cursor',
  name: ['Leuchtband', 'Glow ribbon'],
  desc: ['Ein weiches Leuchtband zieht sich hinter der Maus her und wird zum Ende dünner.', 'A soft glowing ribbon trails behind the mouse and tapers off at the end.'],
  params: [
    P.range('len', ['Länge', 'Length'], 5, 80, 1, 30, ['Wie viele Punkte das Band lang ist.', 'How many points long the ribbon is.']),
    P.range('width', ['Breite', 'Width'], 1, 30, 0.5, 8, ['Dicke am Anfang des Bands.', 'Thickness at the start of the ribbon.']),
    P.select('mode', ['Farbmodus', 'Color mode'], [['rainbow', ['Regenbogen', 'Rainbow']], ['two', ['Zwei Farben', 'Two colors']]], 'rainbow', ['Wie das Band eingefärbt wird.', 'How the ribbon is colored.']),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Farbe am Anfang (bei „Zwei Farben“).', 'Color at the start (with "Two colors").']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Farbe am Ende (bei „Zwei Farben“).', 'Color at the end (with "Two colors").']),
    P.range('glow', ['Leuchten', 'Glow'], 0, 40, 1, 15, ['Stärke des Schimmers.', 'Strength of the glow.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, pts = [], hue = 0;
    var stop = H.loop(function (dt) {
      s.clear(0);
      if (m.inside) pts.unshift({ x: m.x, y: m.y }); else if (pts.length) pts.pop();
      if (pts.length > o.len) pts.length = o.len;
      hue = (hue + dt * 120) % 360; x.lineCap = 'round'; x.shadowBlur = o.glow;
      for (var i = 1; i < pts.length; i++) {
        var k = i / o.len, col = o.mode === 'rainbow' ? 'hsl(' + ((hue + i * 8) % 360) + ',100%,60%)' : H.mix(o.c1, o.c2, k);
        x.strokeStyle = col; x.shadowColor = col; x.globalAlpha = 1 - k; x.lineWidth = Math.max(0.5, o.width * (1 - k));
        x.beginPath(); x.moveTo(pts[i - 1].x, pts[i - 1].y); x.lineTo(pts[i].x, pts[i].y); x.stroke();
      }
      x.globalAlpha = 1; x.shadowBlur = 0;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'cemoji', cat: 'cursor', group: 'trail', mount: 'cursor',
  name: ['Emoji-Spur', 'Emoji trail'],
  desc: ['Emojis purzeln aus der Maus und fallen herunter.', 'Emojis tumble out of the mouse and fall down.'],
  params: [
    P.text('emoji', ['Emojis', 'Emojis'], '🔥,⚡,💥,✨', ['Emojis, durch Kommas getrennt.', 'Emojis, separated by commas.']),
    P.range('size', ['Größe', 'Size'], 10, 60, 1, 24, ['Größe der Emojis.', 'Size of the emojis.']),
    P.range('rate', ['Häufigkeit', 'Rate'], 0.1, 1, 0.05, 0.4, ['Wie oft ein Emoji erscheint.', 'How often an emoji appears.']),
    P.range('gravity', ['Schwerkraft', 'Gravity'], -1, 3, 0.05, 1, ['Negativ = steigen auf.', 'Negative = rise up.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, p = [], em = H.list(o.emoji);
    if (!em.length) em = ['⭐'];
    m.on('move', function (mm) { if (mm.inside && Math.random() < o.rate) p.push({ x: mm.x, y: mm.y, vx: H.rand(-80, 80), vy: H.rand(-150, -40), r: 0, vr: H.rand(-4, 4), l: 1.6, e: H.pick(em) }); });
    var stop = H.loop(function (dt) {
      s.clear(0); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = o.size + 'px "Segoe UI Emoji","Apple Color Emoji",sans-serif';
      p = p.filter(function (q) {
        q.vy += 400 * o.gravity * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; q.l -= dt;
        x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.globalAlpha = Math.min(1, q.l); x.fillText(q.e, 0, 0); x.restore();
        return q.l > 0;
      });
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'csnake', cat: 'cursor', group: 'trail', mount: 'cursor',
  name: ['Elastische Kette', 'Elastic chain'],
  desc: ['Eine Kette aus Kreisen folgt der Maus federnd wie ein Schlangenschwanz.', 'A chain of circles follows the mouse springily like a snake\'s tail.'],
  params: [
    P.range('n', ['Glieder', 'Segments'], 3, 60, 1, 22, ['Anzahl der Kreise.', 'Number of circles.']),
    P.range('size', ['Größe', 'Size'], 2, 40, 0.5, 14, ['Größe des ersten Kreises.', 'Size of the first circle.']),
    P.color('c1', ['Farbe Kopf', 'Head color'], '#ff2a6d', ['Farbe des ersten Glieds.', 'Color of the first segment.']),
    P.color('c2', ['Farbe Schwanz', 'Tail color'], '#00f0ff', ['Farbe des letzten Glieds.', 'Color of the last segment.']),
    P.range('ease', ['Trägheit', 'Lag'], 0.05, 0.9, 0.01, 0.35, ['Kleiner = träger und weicher.', 'Smaller = slower and softer.']),
    P.bool('fill', ['Gefüllt', 'Filled'], false, ['Kreise füllen statt nur Umriss.', 'Fill circles instead of outline only.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, seg = [];
    for (var i = 0; i < o.n; i++) seg.push({ x: s.w / 2, y: s.h / 2 });
    var stop = H.loop(function () {
      s.clear(0);
      var tx = m.inside ? m.x : seg[0].x, ty = m.inside ? m.y : seg[0].y;
      seg.forEach(function (q, i) {
        q.x += (tx - q.x) * o.ease; q.y += (ty - q.y) * o.ease; tx = q.x; ty = q.y;
      });
      x.lineWidth = 2;
      for (var j = seg.length - 1; j >= 0; j--) {
        var k = j / Math.max(1, seg.length - 1), c = H.mix(o.c1, o.c2, k), r = o.size * (1 - k * 0.8);
        x.beginPath(); x.arc(seg[j].x, seg[j].y, r, 0, 6.283);
        if (o.fill) { x.fillStyle = c; x.globalAlpha = 1 - k * 0.7; x.fill(); } else { x.strokeStyle = c; x.globalAlpha = 1 - k * 0.7; x.stroke(); }
      }
      x.globalAlpha = 1;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'celectric', cat: 'cursor', group: 'trail', mount: 'cursor',
  name: ['Elektro-Spur', 'Electric trail'],
  desc: ['Zuckende Blitze knistern hinter der Maus her. Sehr cyberpunk.', 'Twitching lightning bolts crackle along behind the mouse. Very cyberpunk.'],
  params: [
    P.color('color', ['Blitzfarbe', 'Bolt color'], '#7df9ff', ['Farbe der Blitze.', 'Color of the bolts.']),
    P.range('len', ['Länge', 'Length'], 4, 40, 1, 16, ['Länge der Spur.', 'Length of the trail.']),
    P.range('jitter', ['Zacken', 'Jaggedness'], 0, 30, 1, 10, ['Wie wild die Blitze zucken.', 'How wildly the bolts twitch.']),
    P.range('bolts', ['Anzahl Blitze', 'Number of bolts'], 1, 5, 1, 2, ['Blitze gleichzeitig.', 'Bolts at the same time.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, pts = [];
    var stop = H.loop(function () {
      s.clear(0);
      if (m.inside) pts.unshift({ x: m.x, y: m.y }); else if (pts.length) pts.pop();
      if (pts.length > o.len) pts.length = o.len;
      if (pts.length < 2) return;
      x.shadowColor = o.color; x.shadowBlur = 14; x.lineJoin = 'miter';
      for (var b = 0; b < o.bolts; b++) {
        x.strokeStyle = b ? H.rgba(o.color, 0.5) : '#ffffff'; x.lineWidth = b ? 1 : 1.8;
        x.beginPath(); x.moveTo(pts[0].x, pts[0].y);
        for (var i = 1; i < pts.length; i++) { var k = 1 - i / pts.length; x.lineTo(pts[i].x + H.rand(-1, 1) * o.jitter * (1 - k * 0.5), pts[i].y + H.rand(-1, 1) * o.jitter * (1 - k * 0.5)); }
        x.stroke();
      }
      x.strokeStyle = o.color; x.lineWidth = 4; x.globalAlpha = 0.25; x.beginPath(); x.moveTo(pts[0].x, pts[0].y);
      for (var j = 1; j < pts.length; j++) x.lineTo(pts[j].x, pts[j].y); x.stroke(); x.globalAlpha = 1; x.shadowBlur = 0;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

/* ===== Klick-Effekte ===== */
FX.register({
  id: 'cburst', cat: 'cursor', group: 'click', mount: 'cursor',
  name: ['Klick-Explosion', 'Click burst'],
  desc: ['Bei jedem Klick explodieren bunte Partikel in alle Richtungen.', 'On every click, colorful particles explode in all directions.'],
  params: [
    P.text('colors', ['Farben', 'Colors'], '#00f0ff, #ff2a6d, #f9f002, #b026ff', ['Partikelfarben, durch Kommas getrennt.', 'Particle colors, separated by commas.']),
    P.range('count', ['Partikel pro Klick', 'Particles per click'], 5, 150, 1, 40, ['Wie viele Teilchen pro Klick.', 'How many particles per click.']),
    P.range('power', ['Wucht', 'Power'], 50, 800, 10, 300, ['Wie weit die Teilchen fliegen.', 'How far the particles fly.']),
    P.select('shape', ['Form', 'Shape'], [['circle', ['Kreise', 'Circles']], ['square', ['Quadrate', 'Squares']], ['line', ['Striche', 'Lines']], ['star', ['Sterne', 'Stars']]], 'circle', ['Form der Partikel.', 'Shape of the particles.']),
    P.range('gravity', ['Schwerkraft', 'Gravity'], 0, 3, 0.05, 0.6, ['Wie schnell sie herabfallen.', 'How fast they fall.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, p = [], cols = H.list(o.colors);
    if (!cols.length) cols = ['#fff'];
    m.on('click', function (cx, cy) {
      for (var i = 0; i < o.count; i++) { var a = Math.random() * 6.283, v = H.rand(0.3, 1) * o.power; p.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: H.rand(0.6, 1.2), c: H.pick(cols), r: Math.random() * 6, s: H.rand(2, 5) }); }
    });
    var stop = H.loop(function (dt) {
      s.clear(0);
      p = p.filter(function (q) {
        q.vx *= 0.94; q.vy = q.vy * 0.94 + 600 * o.gravity * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt; q.r += dt * 5;
        x.globalAlpha = Math.max(0, Math.min(1, q.l * 1.5)); x.fillStyle = q.c; x.strokeStyle = q.c; x.lineWidth = 2;
        x.save(); x.translate(q.x, q.y); x.rotate(q.r);
        if (o.shape === 'square') x.fillRect(-q.s, -q.s, q.s * 2, q.s * 2);
        else if (o.shape === 'line') { x.beginPath(); x.moveTo(-q.s * 2, 0); x.lineTo(q.s * 2, 0); x.stroke(); }
        else if (o.shape === 'star') { x.beginPath(); for (var k = 0; k < 10; k++) { var rr = k % 2 ? q.s : q.s * 2.2, an = k * Math.PI / 5; x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } x.fill(); }
        else { x.beginPath(); x.arc(0, 0, q.s, 0, 6.283); x.fill(); }
        x.restore(); return q.l > 0;
      });
      x.globalAlpha = 1;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'cripple', cat: 'cursor', group: 'click', mount: 'cursor',
  name: ['Klick-Wellen', 'Click ripples'],
  desc: ['Ein Klick erzeugt leuchtende Ringe, die sich wie Wellen im Wasser ausbreiten.', 'A click creates glowing rings that spread out like ripples in water.'],
  params: [
    P.color('color', ['Ringfarbe', 'Ring color'], '#00f0ff', ['Farbe der Ringe.', 'Color of the rings.']),
    P.range('rings', ['Ringe', 'Rings'], 1, 6, 1, 3, ['Ringe pro Klick.', 'Rings per click.']),
    P.range('size', ['Größe', 'Size'], 20, 400, 5, 120, ['Wie groß die Ringe werden.', 'How big the rings get.']),
    P.range('dur', ['Dauer', 'Duration'], 0.2, 3, 0.05, 0.9, ['Wie lange ein Ring sichtbar ist.', 'How long a ring is visible.']),
    P.bool('hover', ['Auch beim Bewegen', 'Also on move'], false, ['Kleine Wellen auch beim Bewegen der Maus.', 'Small ripples also when moving the mouse.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, r = [], last = 0;
    m.on('click', function (cx, cy) { for (var i = 0; i < o.rings; i++) r.push({ x: cx, y: cy, t: -i * 0.12, big: 1 }); });
    m.on('move', function (mm) { var n = performance.now(); if (o.hover && mm.inside && n - last > 90) { last = n; r.push({ x: mm.x, y: mm.y, t: 0, big: 0.3 }); } });
    var stop = H.loop(function (dt) {
      s.clear(0); x.shadowColor = o.color; x.shadowBlur = 10;
      r = r.filter(function (q) {
        q.t += dt; if (q.t < 0) return true;
        var k = q.t / o.dur; if (k >= 1) return false;
        var e = 1 - Math.pow(1 - k, 3);
        x.strokeStyle = H.rgba(o.color, 1 - k); x.lineWidth = 3 * (1 - k) + 0.5;
        x.beginPath(); x.arc(q.x, q.y, e * o.size * q.big, 0, 6.283); x.stroke();
        return true;
      });
      x.shadowBlur = 0;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'ctext', cat: 'cursor', group: 'click', mount: 'cursor',
  name: ['Klick-Wörter', 'Click words'],
  desc: ['Bei jedem Klick steigt ein Wort oder Zeichen auf, z. B. „+1“, „WOW“ oder ein Herz.', 'Each click makes a word or symbol float up, e.g. "+1", "WOW" or a heart.'],
  params: [
    P.text('words', ['Wörter', 'Words'], '+1,WOW,NICE,❤,★,BOOM', ['Wörter, durch Kommas getrennt. Sie kommen der Reihe nach.', 'Words, separated by commas. They appear in order.']),
    P.text('colors', ['Farben', 'Colors'], '#ff2a6d, #00f0ff, #f9f002', ['Farben, durch Kommas getrennt.', 'Colors, separated by commas.']),
    P.range('size', ['Größe', 'Size'], 10, 60, 1, 22, ['Schriftgröße.', 'Font size.']),
    P.range('rise', ['Steighöhe', 'Rise height'], 20, 300, 5, 90, ['Wie weit das Wort aufsteigt.', 'How far the word rises.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9999 : 0 }), m = H.mouse(el), x = s.ctx, p = [], w = H.list(o.words), cols = H.list(o.colors), i = 0;
    if (!w.length) w = ['+1']; if (!cols.length) cols = ['#fff'];
    m.on('click', function (cx, cy) { p.push({ x: cx, y: cy, t: 0, w: w[i % w.length], c: cols[i % cols.length] }); i++; });
    var stop = H.loop(function (dt) {
      s.clear(0); x.textAlign = 'center'; x.textBaseline = 'middle';
      p = p.filter(function (q) {
        q.t += dt; var k = q.t / 1.1; if (k >= 1) return false;
        var e = 1 - Math.pow(1 - k, 2), sc = k < 0.15 ? k / 0.15 * 1.3 : 1.3 - Math.min(0.3, (k - 0.15));
        x.globalAlpha = 1 - k * k; x.fillStyle = q.c; x.shadowColor = q.c; x.shadowBlur = 12;
        x.font = '800 ' + (o.size * sc) + 'px Bahnschrift, Segoe UI, sans-serif'; x.fillText(q.w, q.x, q.y - e * o.rise);
        return true;
      });
      x.globalAlpha = 1; x.shadowBlur = 0;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

/* ===== Zeiger & Licht ===== */
FX.register({
  id: 'cring', cat: 'cursor', group: 'follow', mount: 'cursor',
  name: ['Ring-Cursor', 'Ring cursor'],
  desc: ['Ein Punkt und ein weicher Ring ersetzen den Mauszeiger. Über Links und Buttons wird der Ring größer.',
    'A dot and a smooth ring replace the mouse pointer. Over links and buttons the ring grows.'],
  params: [
    P.color('color', ['Farbe', 'Color'], '#00f0ff', ['Farbe von Ring und Punkt.', 'Color of ring and dot.']),
    P.range('size', ['Ringgröße', 'Ring size'], 10, 100, 1, 36, ['Durchmesser des Rings.', 'Diameter of the ring.']),
    P.range('lag', ['Nachziehen', 'Lag'], 0.05, 1, 0.01, 0.18, ['Kleiner = der Ring folgt langsamer.', 'Smaller = the ring follows more slowly.']),
    P.bool('hide', ['Normalen Zeiger verstecken', 'Hide normal pointer'], true, ['Den Windows-Mauszeiger ausblenden.', 'Hide the regular mouse pointer.']),
    P.bool('blend', ['Invertieren', 'Invert'], false, ['Ring invertiert die Farben darunter (Differenz-Modus).', 'Ring inverts the colors below it (difference mode).'])
  ],
  run: function (el, o, H) {
    H.prep(el);
    var body = H.isBody(el), id = H.uid('cr'), pos = body ? 'fixed' : 'absolute';
    var pageWide = body || el.parentElement === document.body, host = el.parentElement || el;
    var st = H.css(el, '.' + id + '{position:' + pos + ';left:0;top:0;pointer-events:none;z-index:' + (body ? 10000 : 5) + ';border-radius:50%;transform:translate(-50%,-50%);' + (o.blend ? 'mix-blend-mode:difference;' : '') + '}' +
      '.' + id + '.r{width:' + o.size + 'px;height:' + o.size + 'px;border:2px solid ' + o.color + ';box-shadow:0 0 12px ' + H.rgba(o.color, 0.5) + ';transition:width .2s,height .2s,background .2s}' +
      '.' + id + '.r.big{width:' + o.size * 1.8 + 'px;height:' + o.size * 1.8 + 'px;background:' + H.rgba(o.color, 0.12) + '}' +
      '.' + id + '.r.down{width:' + o.size * 0.7 + 'px;height:' + o.size * 0.7 + 'px}' +
      '.' + id + '.d{width:6px;height:6px;background:' + o.color + '}' + (o.hide && pageWide ? 'html,body,a,button{cursor:none!important}' : ''));
    var r = H.div(el, id + ' r'), d = H.div(el, id + ' d'), m = H.mouse(el), rx = -100, ry = -100, prevCur = host.style.cursor;
    if (o.hide && !pageWide) { host.style.cursor = 'none'; }
    var over = function (e) { r.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,[role=button],input,select,textarea,label'))); };
    addEventListener('pointerover', over);
    var stop = H.loop(function () {
      var vis = m.inside ? 1 : 0; r.style.opacity = d.style.opacity = vis;
      rx += (m.x - rx) * o.lag; ry += (m.y - ry) * o.lag;
      r.classList.toggle('down', m.down);
      r.style.left = rx + 'px'; r.style.top = ry + 'px'; d.style.left = m.x + 'px'; d.style.top = m.y + 'px';
    });
    return function () { stop(); m.destroy(); removeEventListener('pointerover', over); r.remove(); d.remove(); st.remove(); if (o.hide && !pageWide) host.style.cursor = prevCur; };
  }
});

FX.register({
  id: 'cspot', cat: 'cursor', group: 'follow', mount: 'overlay',
  name: ['Taschenlampe', 'Flashlight'],
  desc: ['Alles ist dunkel, nur rund um die Maus ist es hell wie im Lichtkegel einer Taschenlampe.', 'Everything is dark except around the mouse, like the beam of a flashlight.'],
  params: [
    P.range('radius', ['Lichtradius', 'Light radius'], 40, 600, 5, 180, ['Größe des hellen Bereichs.', 'Size of the bright area.']),
    P.range('dark', ['Dunkelheit', 'Darkness'], 0.2, 1, 0.01, 0.88, ['Wie dunkel der Rest ist.', 'How dark the rest is.']),
    P.color('color', ['Schattenfarbe', 'Shadow color'], '#000000', ['Farbe der Dunkelheit.', 'Color of the darkness.']),
    P.range('soft', ['Weichheit', 'Softness'], 0, 1, 0.01, 0.6, ['Wie weich der Rand des Lichtkegels ist.', 'How soft the edge of the beam is.'])
  ],
  run: function (el, o, H) {
    H.prep(el);
    var body = H.isBody(el), d = H.div(el), m = H.mouse(el), cx = -1000, cy = -1000;
    d.style.cssText = 'position:' + (body ? 'fixed' : 'absolute') + ';inset:0;pointer-events:none;z-index:' + (body ? 9998 : 4);
    var stop = H.loop(function () {
      var r = H.size(el), tx = m.inside ? m.x : r.width / 2, ty = m.inside ? m.y : r.height / 2;
      cx += (tx - cx) * 0.25; cy += (ty - cy) * 0.25;
      d.style.background = 'radial-gradient(circle ' + o.radius + 'px at ' + cx + 'px ' + cy + 'px,' + H.rgba(o.color, 0) + ' ' + (1 - o.soft) * 100 + '%,' + H.rgba(o.color, o.dark) + ' 100%)';
    });
    return function () { stop(); m.destroy(); d.remove(); };
  }
});

FX.register({
  id: 'cmagnetdots', cat: 'cursor', group: 'follow', mount: 'cursor',
  name: ['Magnetfeld-Pfeile', 'Magnetic field arrows'],
  desc: ['Ein Raster aus kleinen Strichen dreht sich immer zur Maus, wie Kompassnadeln.', 'A grid of small dashes always turns towards the mouse, like compass needles.'],
  params: [
    P.range('gap', ['Rasterabstand', 'Grid spacing'], 12, 80, 1, 30, ['Abstand der Striche.', 'Spacing of the dashes.']),
    P.range('len', ['Strichlänge', 'Dash length'], 3, 40, 1, 12, ['Länge der Striche.', 'Length of the dashes.']),
    P.color('c1', ['Farbe fern', 'Far color'], '#2a2a55', ['Farbe weit weg von der Maus.', 'Color far from the mouse.']),
    P.color('c2', ['Farbe nah', 'Near color'], '#00f0ff', ['Farbe nah an der Maus.', 'Color close to the mouse.']),
    P.range('reach', ['Reichweite', 'Reach'], 50, 800, 10, 300, ['Bis wohin die Farbe aufleuchtet.', 'How far the color lights up.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? -1 : 0 }), m = H.mouse(el), x = s.ctx;
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.lineCap = 'round'; x.lineWidth = 2;
      var mx = m.inside ? m.x : s.w / 2 + Math.cos(t) * s.w * 0.3, my = m.inside ? m.y : s.h / 2 + Math.sin(t * 1.3) * s.h * 0.3;
      for (var py = o.gap / 2; py < s.h; py += o.gap) for (var px = o.gap / 2; px < s.w; px += o.gap) {
        var a = Math.atan2(my - py, mx - px), d = Math.hypot(mx - px, my - py), k = Math.max(0, 1 - d / o.reach);
        var l = o.len * (0.6 + k * 0.8);
        x.strokeStyle = H.mix(o.c1, o.c2, k);
        x.beginPath(); x.moveTo(px - Math.cos(a) * l / 2, py - Math.sin(a) * l / 2); x.lineTo(px + Math.cos(a) * l / 2, py + Math.sin(a) * l / 2); x.stroke();
      }
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});
