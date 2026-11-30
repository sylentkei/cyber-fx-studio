/* Hintergründe */

/* ===== Partikel ===== */
FX.register({
  id: 'network', cat: 'bg', group: 'particles', mount: 'bg',
  name: ['Partikel-Netzwerk', 'Particle network'],
  desc: ['Punkte treiben umher und verbinden sich mit Linien, wenn sie nah beieinander sind. Der Klassiker für Tech-Seiten.',
    'Dots drift around and connect with lines when they are close. The classic for tech sites.'],
  params: [
    P.count(90, 300),
    P.color('color', ['Punktfarbe', 'Dot color'], '#00f0ff', ['Farbe der Punkte.', 'Color of the dots.']),
    P.color('line', ['Linienfarbe', 'Line color'], '#ff2a6d', ['Farbe der Verbindungslinien.', 'Color of the connecting lines.']),
    P.range('dist', ['Verbindungsabstand', 'Link distance'], 40, 260, 1, 130, ['Ab welchem Abstand (Pixel) zwei Punkte verbunden werden.', 'Distance (pixels) at which two dots get connected.']),
    P.range('dot', ['Punktgröße', 'Dot size'], 0.5, 6, 0.1, 2, ['Radius der Punkte.', 'Radius of the dots.']),
    P.speed(0.6),
    P.select('mouse', ['Maus-Verhalten', 'Mouse behavior'], [['connect', ['Verbinden', 'Connect']], ['attract', ['Anziehen', 'Attract']], ['repel', ['Wegstoßen', 'Repel']], ['none', ['Keins', 'None']]], 'connect',
      ['Was passiert, wenn die Maus über den Bereich fährt.', 'What happens when the mouse moves over the area.'])
  ].concat(P.bg('#05050c')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, pts = [];
    function init() {
      pts = [];
      for (var i = 0; i < o.count; i++) pts.push({ x: Math.random() * s.w, y: Math.random() * s.h, vx: H.rand(-1, 1), vy: H.rand(-1, 1) });
    }
    init(); s.onresize = init;
    var lc = H.rgb(o.line);
    var stop = H.loop(function (dt) {
      s.clear(0);
      var sp = o.speed * 40 * dt;
      pts.forEach(function (p) {
        if (m.inside && o.mouse !== 'none' && o.mouse !== 'connect') {
          var dx = m.x - p.x, dy = m.y - p.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (d < 200) { var f = (o.mouse === 'attract' ? 1 : -1) * (1 - d / 200) * 0.6; p.vx += dx / d * f; p.vy += dy / d * f; }
        }
        var v = Math.sqrt(p.vx * p.vx + p.vy * p.vy); if (v > 2.5) { p.vx *= 2.5 / v; p.vy *= 2.5 / v; }
        p.x += p.vx * sp; p.y += p.vy * sp;
        if (p.x < 0 || p.x > s.w) { p.vx *= -1; p.x = H.clamp(p.x, 0, s.w); }
        if (p.y < 0 || p.y > s.h) { p.vy *= -1; p.y = H.clamp(p.y, 0, s.h); }
      });
      x.lineWidth = 1;
      var all = (m.inside && o.mouse === 'connect') ? pts.concat([{ x: m.x, y: m.y }]) : pts;
      for (var i = 0; i < all.length; i++) for (var j = i + 1; j < all.length; j++) {
        var a = all[i], b = all[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < o.dist * o.dist) {
          x.strokeStyle = 'rgba(' + lc[0] + ',' + lc[1] + ',' + lc[2] + ',' + (1 - Math.sqrt(d) / o.dist) * 0.8 + ')';
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        }
      }
      x.fillStyle = o.color;
      pts.forEach(function (p) { x.beginPath(); x.arc(p.x, p.y, o.dot, 0, 6.283); x.fill(); });
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'bokeh', cat: 'bg', group: 'particles', mount: 'bg',
  name: ['Bokeh-Lichter', 'Bokeh lights'],
  desc: ['Weiche, unscharfe Lichtkreise schweben langsam vorbei, wie bei einem Foto mit offener Blende.',
    'Soft blurred light circles float slowly by, like a photo with a wide-open aperture.'],
  params: [
    P.count(40, 150),
    P.color('c1', ['Farbe 1', 'Color 1'], '#ff2a6d', ['Erste Lichtfarbe.', 'First light color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#00f0ff', ['Zweite Lichtfarbe.', 'Second light color.']),
    P.color('c3', ['Farbe 3', 'Color 3'], '#f9f002', ['Dritte Lichtfarbe.', 'Third light color.']),
    P.range('size', ['Größe', 'Size'], 5, 120, 1, 45, ['Maximaler Radius der Lichter.', 'Maximum radius of the lights.']),
    P.range('alpha', ['Leuchtkraft', 'Brightness'], 0.05, 1, 0.01, 0.35, ['Wie kräftig die Lichter sind.', 'How strong the lights are.']),
    P.speed(0.5)
  ].concat(P.bg('#07040f')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, b = [], cols = [o.c1, o.c2, o.c3];
    function init() {
      b = [];
      for (var i = 0; i < o.count; i++) b.push({ x: Math.random() * s.w, y: Math.random() * s.h, r: H.rand(o.size * 0.2, o.size), a: H.rand(0, 6.28), sp: H.rand(0.2, 1), c: H.pick(cols), ph: Math.random() * 6 });
    }
    init(); s.onresize = init;
    x.globalCompositeOperation = 'lighter';
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.globalCompositeOperation = 'lighter';
      b.forEach(function (p) {
        p.x += Math.cos(p.a) * p.sp * o.speed * 20 * dt; p.y += Math.sin(p.a) * p.sp * o.speed * 20 * dt - o.speed * 6 * dt;
        p.a += H.rand(-0.02, 0.02);
        if (p.x < -p.r) p.x = s.w + p.r; if (p.x > s.w + p.r) p.x = -p.r; if (p.y < -p.r) p.y = s.h + p.r; if (p.y > s.h + p.r) p.y = -p.r;
        var al = o.alpha * (0.6 + 0.4 * Math.sin(t * p.sp + p.ph));
        var g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, H.rgba(p.c, al)); g.addColorStop(0.6, H.rgba(p.c, al * 0.5)); g.addColorStop(1, H.rgba(p.c, 0));
        x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
      });
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'fireflies', cat: 'bg', group: 'particles', mount: 'bg',
  name: ['Glühwürmchen', 'Fireflies'],
  desc: ['Kleine leuchtende Punkte schwirren zufällig herum und pulsieren sanft.', 'Small glowing dots buzz around randomly and pulse softly.'],
  params: [
    P.count(60, 250),
    P.color('color', ['Leuchtfarbe', 'Glow color'], '#d4ff3a', ['Farbe der Glühwürmchen.', 'Color of the fireflies.']),
    P.range('glow', ['Leuchtradius', 'Glow radius'], 2, 40, 1, 14, ['Wie weit das Licht strahlt.', 'How far the light shines.']),
    P.speed(1)
  ].concat(P.bg('#030805')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, f = [];
    function init() { f = []; for (var i = 0; i < o.count; i++) f.push({ x: Math.random() * s.w, y: Math.random() * s.h, a: Math.random() * 6.28, ph: Math.random() * 6.28, sp: H.rand(0.5, 1.5) }); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.globalCompositeOperation = 'lighter';
      f.forEach(function (p) {
        p.a += H.rand(-0.3, 0.3) * o.speed; p.x += Math.cos(p.a) * p.sp * o.speed * 30 * dt; p.y += Math.sin(p.a) * p.sp * o.speed * 30 * dt;
        if (p.x < 0) p.x += s.w; if (p.x > s.w) p.x -= s.w; if (p.y < 0) p.y += s.h; if (p.y > s.h) p.y -= s.h;
        var a = Math.max(0, Math.sin(t * 2 * p.sp + p.ph));
        var g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, o.glow);
        g.addColorStop(0, H.rgba(o.color, a)); g.addColorStop(0.2, H.rgba(o.color, a * 0.5)); g.addColorStop(1, H.rgba(o.color, 0));
        x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, o.glow, 0, 6.283); x.fill();
      });
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'flowfield', cat: 'bg', group: 'particles', mount: 'bg',
  name: ['Strömungsfeld', 'Flow field'],
  desc: ['Tausende Partikel folgen einer unsichtbaren Strömung und malen dabei fließende Linien, wie Wind oder Wasser.',
    'Thousands of particles follow an invisible current and paint flowing lines, like wind or water.'],
  params: [
    P.count(900, 3000, 50),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Farbe am Anfang des Verlaufs.', 'Color at the start of the gradient.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Farbe am Ende des Verlaufs.', 'Color at the end of the gradient.']),
    P.range('scale', ['Wirbelgröße', 'Swirl size'], 0.5, 10, 0.1, 3, ['Kleine Werte = große, ruhige Wirbel. Große Werte = viele kleine Wirbel.', 'Small values = large calm swirls. Large values = many small swirls.']),
    P.range('width', ['Linienbreite', 'Line width'], 0.3, 4, 0.1, 1, ['Dicke der gemalten Linien.', 'Thickness of the painted lines.']),
    P.speed(1), P.trail(0.94)
  ].concat(P.bg('#04040a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, p = [];
    function init() { p = []; for (var i = 0; i < o.count; i++) p.push({ x: Math.random() * s.w, y: Math.random() * s.h, l: Math.random() * 200 }); s.clear(0); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(o.trail);
      x.lineWidth = o.width;
      var sc = o.scale / 1000, z = t * 0.05 * o.speed;
      for (var i = 0; i < p.length; i++) {
        var q = p[i], a = H.noise(q.x * sc, q.y * sc, z) * 6.283 * 2, ox = q.x, oy = q.y;
        q.x += Math.cos(a) * o.speed * 60 * dt; q.y += Math.sin(a) * o.speed * 60 * dt; q.l -= 1;
        if (q.l < 0 || q.x < 0 || q.x > s.w || q.y < 0 || q.y > s.h) { q.x = Math.random() * s.w; q.y = Math.random() * s.h; q.l = H.rand(50, 250); continue; }
        x.strokeStyle = H.mix(o.c1, o.c2, q.x / s.w);
        x.beginPath(); x.moveTo(ox, oy); x.lineTo(q.x, q.y); x.stroke();
      }
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'vortex', cat: 'bg', group: 'particles', mount: 'bg',
  name: ['Partikel-Strudel', 'Particle vortex'],
  desc: ['Partikel kreisen um die Mitte und werden wie in einen Strudel hineingezogen.', 'Particles circle the center and get pulled in like a whirlpool.'],
  params: [
    P.count(600, 2000, 50),
    P.color('c1', ['Innenfarbe', 'Inner color'], '#ffffff', ['Farbe nahe der Mitte.', 'Color near the center.']),
    P.color('c2', ['Außenfarbe', 'Outer color'], '#b026ff', ['Farbe am Rand.', 'Color at the edge.']),
    P.range('pull', ['Sog', 'Pull'], 0, 3, 0.05, 1, ['Wie stark die Partikel zur Mitte gezogen werden.', 'How strongly particles are pulled to the center.']),
    P.bool('follow', ['Folgt der Maus', 'Follows mouse'], true, ['Die Mitte des Strudels wandert zur Maus.', 'The center of the vortex moves to the mouse.']),
    P.speed(1), P.trail(0.8)
  ].concat(P.bg('#05030a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, p = [], cx = 0, cy = 0;
    function spawn(q) { var r = H.rand(0.3, 0.75) * Math.max(s.w, s.h), a = Math.random() * 6.283; q.r = r; q.a = a; q.z = H.rand(0.5, 1.5); return q; }
    function init() { p = []; cx = s.w / 2; cy = s.h / 2; for (var i = 0; i < o.count; i++) { var q = spawn({}); q.r *= Math.random(); p.push(q); } }
    init(); s.onresize = init;
    var maxR = function () { return 0.75 * Math.max(s.w, s.h); };
    var stop = H.loop(function (dt) {
      s.clear(o.trail);
      var tx = o.follow && m.inside ? m.x : s.w / 2, ty = o.follow && m.inside ? m.y : s.h / 2;
      cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
      var mr = maxR();
      p.forEach(function (q) {
        q.a += (40 / (q.r + 20)) * o.speed * dt * 3 * q.z;
        q.r -= o.pull * o.speed * dt * 30 * q.z;
        if (q.r < 2) spawn(q);
        var t = Math.min(1, q.r / mr);
        x.fillStyle = H.mix(o.c1, o.c2, t);
        x.fillRect(cx + Math.cos(q.a) * q.r, cy + Math.sin(q.a) * q.r * 0.8, 1.6 * q.z, 1.6 * q.z);
      });
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

/* ===== Weltraum ===== */
FX.register({
  id: 'warp', cat: 'bg', group: 'space', mount: 'bg',
  name: ['Sternenflug (Warp)', 'Star warp'],
  desc: ['Sterne fliegen auf dich zu wie beim Sprung in den Hyperraum.', 'Stars fly towards you like a jump into hyperspace.'],
  params: [
    P.count(500, 2000, 50),
    P.color('color', ['Sternfarbe', 'Star color'], '#cfe9ff', ['Farbe der Sterne.', 'Color of the stars.']),
    P.speed(1.2),
    P.range('streak', ['Streifenlänge', 'Streak length'], 0, 1, 0.01, 0.6, ['Wie lang die Lichtstreifen der Sterne sind.', 'How long the light streaks of the stars are.']),
    P.bool('steer', ['Mit Maus lenken', 'Steer with mouse'], true, ['Der Fluchtpunkt folgt der Maus.', 'The vanishing point follows the mouse.'])
  ].concat(P.bg('#000006')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, st = [], cx = 0, cy = 0;
    function mk(q, far) { q.x = H.rand(-1, 1); q.y = H.rand(-1, 1); q.z = far ? 1 : Math.random(); q.pz = q.z; return q; }
    for (var i = 0; i < o.count; i++) st.push(mk({}));
    cx = s.w / 2; cy = s.h / 2;
    var stop = H.loop(function (dt) {
      s.clear(0);
      var tx = o.steer && m.inside ? m.x : s.w / 2, ty = o.steer && m.inside ? m.y : s.h / 2;
      cx += (tx - cx) * 0.04; cy += (ty - cy) * 0.04;
      var k = Math.max(s.w, s.h) * 0.5;
      x.strokeStyle = o.color; x.lineCap = 'round';
      st.forEach(function (q) {
        q.pz = q.z; q.z -= o.speed * dt * 0.4;
        if (q.z <= 0.01) { mk(q, true); return; }
        var sx = cx + q.x / q.z * k, sy = cy + q.y / q.z * k;
        var pz = q.z + (q.pz - q.z) * (1 + o.streak * 25);
        var px = cx + q.x / pz * k, py = cy + q.y / pz * k;
        if (sx < -50 || sx > s.w + 50 || sy < -50 || sy > s.h + 50) { mk(q, true); return; }
        x.globalAlpha = Math.min(1, (1 - q.z) * 1.5);
        x.lineWidth = Math.max(0.5, (1 - q.z) * 2.5);
        x.beginPath(); x.moveTo(px, py); x.lineTo(sx, sy); x.stroke();
      });
      x.globalAlpha = 1;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'starsky', cat: 'bg', group: 'space', mount: 'bg',
  name: ['Funkelnder Sternenhimmel', 'Twinkling night sky'],
  desc: ['Ruhiger Nachthimmel mit funkelnden Sternen und gelegentlichen Sternschnuppen.', 'Calm night sky with twinkling stars and occasional shooting stars.'],
  params: [
    P.count(300, 1000),
    P.color('color', ['Sternfarbe', 'Star color'], '#ffffff', ['Farbe der Sterne.', 'Color of the stars.']),
    P.range('twinkle', ['Funkeln', 'Twinkle'], 0, 1, 0.01, 0.7, ['Wie stark die Sterne flackern.', 'How much the stars flicker.']),
    P.range('shoot', ['Sternschnuppen', 'Shooting stars'], 0, 10, 0.1, 1.5, ['Wie oft Sternschnuppen kommen (pro 10 Sekunden).', 'How often shooting stars appear (per 10 seconds).']),
    P.color('sky', ['Horizontfarbe', 'Horizon color'], '#1a0b3a', ['Farbe des Verlaufs am unteren Rand.', 'Color of the gradient at the bottom.'])
  ].concat(P.bg('#02010a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, st = [], sh = [];
    function init() { st = []; for (var i = 0; i < o.count; i++) st.push({ x: Math.random() * s.w, y: Math.random() * s.h, r: Math.pow(Math.random(), 3) * 1.8 + 0.3, ph: Math.random() * 6.28, f: H.rand(1, 4) }); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      var g = x.createLinearGradient(0, 0, 0, s.h); g.addColorStop(0, H.rgba(o.sky, 0)); g.addColorStop(1, H.rgba(o.sky, 0.9));
      x.fillStyle = g; x.fillRect(0, 0, s.w, s.h);
      x.fillStyle = o.color;
      st.forEach(function (q) {
        x.globalAlpha = 1 - o.twinkle * (0.5 + 0.5 * Math.sin(t * q.f + q.ph));
        x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.283); x.fill();
      });
      x.globalAlpha = 1;
      if (Math.random() < o.shoot / 10 * dt) sh.push({ x: H.rand(0, s.w), y: H.rand(0, s.h * 0.5), vx: H.rand(-1, 1) > 0 ? 1 : -1, l: 1 });
      sh = sh.filter(function (q) {
        q.x += q.vx * 700 * dt; q.y += 300 * dt; q.l -= dt * 1.2;
        var gr = x.createLinearGradient(q.x, q.y, q.x - q.vx * 140, q.y - 60);
        gr.addColorStop(0, H.rgba(o.color, q.l)); gr.addColorStop(1, H.rgba(o.color, 0));
        x.strokeStyle = gr; x.lineWidth = 2; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x - q.vx * 140, q.y - 60); x.stroke();
        return q.l > 0;
      });
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'galaxy', cat: 'bg', group: 'space', mount: 'bg',
  name: ['Galaxie-Spirale', 'Spiral galaxy'],
  desc: ['Eine leuchtende Spiralgalaxie dreht sich langsam um ihr Zentrum.', 'A glowing spiral galaxy slowly rotates around its center.'],
  params: [
    P.count(2500, 6000, 200),
    P.range('arms', ['Spiralarme', 'Spiral arms'], 1, 8, 1, 3, ['Anzahl der Arme der Galaxie.', 'Number of the galaxy\'s arms.']),
    P.range('twist', ['Verdrehung', 'Twist'], 0, 6, 0.1, 2.5, ['Wie stark die Arme gekrümmt sind.', 'How strongly the arms are curved.']),
    P.color('c1', ['Kernfarbe', 'Core color'], '#ffd7a8', ['Farbe im Zentrum.', 'Color in the center.']),
    P.color('c2', ['Randfarbe', 'Edge color'], '#5a2bff', ['Farbe außen.', 'Color on the outside.']),
    P.range('tilt', ['Neigung', 'Tilt'], 0.2, 1, 0.01, 0.55, ['1 = von oben, kleiner = schräg von der Seite.', '1 = top view, smaller = tilted side view.']),
    P.speed(0.5)
  ].concat(P.bg('#020108')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, st = [];
    for (var i = 0; i < o.count; i++) {
      var r = Math.pow(Math.random(), 1.6), arm = Math.floor(Math.random() * o.arms);
      st.push({ r: r, a: arm / o.arms * 6.283 + r * o.twist * 3 + H.rand(-0.35, 0.35) * (1.2 - r), z: H.rand(1, 2.4), c: null });
    }
    st.forEach(function (q) { q.c = H.mix(o.c1, o.c2, Math.min(1, q.r * 1.3)); });
    var bgSt = [];
    for (var b = 0; b < 250; b++) bgSt.push([Math.random(), Math.random(), Math.random() * 0.6 + 0.2]);
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.globalCompositeOperation = 'lighter';
      var R = Math.max(s.w, s.h) * 0.42, cx = s.w / 2, cy = s.h / 2, rot = t * 0.15 * o.speed;
      x.fillStyle = '#ffffff';
      bgSt.forEach(function (b) { x.globalAlpha = b[2] * (0.6 + 0.4 * Math.sin(t * 2 + b[0] * 50)); x.fillRect(b[0] * s.w, b[1] * s.h, 1.2, 1.2); });
      x.globalAlpha = 1;
      var g = x.createRadialGradient(cx, cy, 0, cx, cy, R * 0.4);
      g.addColorStop(0, H.rgba(o.c1, 0.6)); g.addColorStop(0.5, H.rgba(o.c2, 0.12)); g.addColorStop(1, H.rgba(o.c2, 0));
      x.fillStyle = g; x.fillRect(0, 0, s.w, s.h);
      st.forEach(function (q) {
        var a = q.a + rot / (0.3 + q.r);
        x.fillStyle = q.c; x.globalAlpha = 0.95;
        x.fillRect(cx + Math.cos(a) * q.r * R, cy + Math.sin(a) * q.r * R * o.tilt, q.z, q.z);
      });
      x.globalAlpha = 1;
    });
    return function () { stop(); s.destroy(); };
  }
});

/* ===== Natur & Wetter ===== */
FX.register({
  id: 'snow', cat: 'bg', group: 'nature', mount: 'bg',
  name: ['Schneefall', 'Snowfall'],
  desc: ['Schneeflocken fallen sanft und werden vom Wind getragen.', 'Snowflakes fall gently and drift in the wind.'],
  params: [
    P.count(200, 800),
    P.color('color', ['Flockenfarbe', 'Flake color'], '#ffffff', ['Farbe der Flocken.', 'Color of the flakes.']),
    P.range('size', ['Größe', 'Size'], 0.5, 8, 0.1, 3, ['Maximale Flockengröße.', 'Maximum flake size.']),
    P.range('wind', ['Wind', 'Wind'], -3, 3, 0.05, 0.4, ['Negativ = nach links, positiv = nach rechts.', 'Negative = to the left, positive = to the right.']),
    P.bool('mouse', ['Maus pustet', 'Mouse blows'], true, ['Flocken weichen der Maus aus.', 'Flakes avoid the mouse.']),
    P.speed(1)
  ].concat(P.bg('#0a1020')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, f = [];
    function init() { f = []; for (var i = 0; i < o.count; i++) f.push({ x: Math.random() * s.w, y: Math.random() * s.h, r: H.rand(0.3, 1) * o.size, ph: Math.random() * 6.28, dx: 0 }); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.fillStyle = o.color;
      f.forEach(function (q) {
        q.y += (q.r * 12 + 15) * o.speed * dt;
        q.x += (o.wind * 30 + Math.sin(t + q.ph) * 12) * dt * o.speed + q.dx;
        q.dx *= 0.94;
        if (o.mouse && m.inside) { var dx = q.x - m.x, dy = q.y - m.y, d = Math.sqrt(dx * dx + dy * dy); if (d < 90) { q.dx += dx / d * 0.4; q.x += dx / d * 1.5; } }
        if (q.y > s.h + 5) { q.y = -5; q.x = Math.random() * s.w; }
        if (q.x > s.w + 5) q.x = -5; if (q.x < -5) q.x = s.w + 5;
        x.globalAlpha = 0.5 + q.r / o.size * 0.5;
        x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.283); x.fill();
      });
      x.globalAlpha = 1;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'rain', cat: 'bg', group: 'nature', mount: 'bg',
  name: ['Regen', 'Rain'],
  desc: ['Regentropfen prasseln schräg herunter und spritzen am Boden auf. Passt gut zu Neon-Städten.',
    'Raindrops pour down at an angle and splash at the bottom. Fits neon cities nicely.'],
  params: [
    P.count(350, 1200),
    P.color('color', ['Tropfenfarbe', 'Drop color'], '#7fd8ff', ['Farbe der Tropfen.', 'Color of the drops.']),
    P.range('angle', ['Neigung', 'Angle'], -40, 40, 1, 12, ['Winkel in Grad, in dem der Regen fällt.', 'Angle in degrees at which the rain falls.']),
    P.range('len', ['Tropfenlänge', 'Drop length'], 4, 60, 1, 18, ['Länge der Striche.', 'Length of the streaks.']),
    P.bool('splash', ['Spritzer', 'Splashes'], true, ['Tropfen spritzen am unteren Rand auf.', 'Drops splash at the bottom edge.']),
    P.speed(1)
  ].concat(P.bg('#050912')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, d = [], sp = [];
    var an = o.angle * Math.PI / 180, sx = Math.sin(an), sy = Math.cos(an);
    function init() { d = []; for (var i = 0; i < o.count; i++) d.push({ x: H.rand(-s.h * 0.5, s.w + s.h * 0.5), y: Math.random() * s.h, v: H.rand(0.7, 1.3), z: H.rand(0.3, 1) }); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt) {
      s.clear(0); x.strokeStyle = o.color; x.lineCap = 'round';
      d.forEach(function (q) {
        var v = 900 * q.v * o.speed * dt * q.z;
        q.x += sx * v; q.y += sy * v;
        if (q.y > s.h) {
          if (o.splash && Math.random() < 0.5) for (var k = 0; k < 3; k++) sp.push({ x: q.x, y: s.h, vx: H.rand(-60, 60), vy: H.rand(-120, -40), l: 0.5 });
          q.y = -o.len; q.x = H.rand(-s.h * 0.5, s.w + s.h * 0.5);
        }
        x.globalAlpha = q.z * 0.8; x.lineWidth = q.z * 1.4;
        x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x - sx * o.len * q.z, q.y - sy * o.len * q.z); x.stroke();
      });
      x.fillStyle = o.color;
      sp = sp.filter(function (q) { q.vy += 400 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt; x.globalAlpha = q.l * 2; x.fillRect(q.x, q.y, 1.5, 1.5); return q.l > 0; });
      x.globalAlpha = 1;
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'bubbles', cat: 'bg', group: 'nature', mount: 'bg',
  name: ['Aufsteigende Blasen', 'Rising bubbles'],
  desc: ['Schimmernde Blasen steigen nach oben und wackeln dabei leicht hin und her.', 'Shimmering bubbles rise and wobble slightly from side to side.'],
  params: [
    P.count(40, 200),
    P.color('color', ['Blasenfarbe', 'Bubble color'], '#5ef3ff', ['Farbe des Blasenrands.', 'Color of the bubble rim.']),
    P.range('size', ['Größe', 'Size'], 3, 60, 1, 22, ['Maximaler Radius.', 'Maximum radius.']),
    P.bool('pop', ['Platzen bei Klick', 'Pop on click'], true, ['Ein Klick lässt Blasen in der Nähe platzen.', 'A click pops nearby bubbles.']),
    P.speed(1)
  ].concat(P.bg('#031522')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, b = [], pops = [];
    function mk(q, any) { q.r = H.rand(0.25, 1) * o.size; q.x = Math.random() * s.w; q.y = any ? Math.random() * s.h : s.h + q.r; q.ph = Math.random() * 6.28; q.v = H.rand(0.6, 1.4); return q; }
    function init() { b = []; for (var i = 0; i < o.count; i++) b.push(mk({}, true)); }
    init(); s.onresize = init;
    m.on('click', function (cx, cy) {
      if (!o.pop) return;
      b.forEach(function (q) { if (Math.hypot(q.x - cx, q.y - cy) < q.r + 30) { pops.push({ x: q.x, y: q.y, r: q.r, l: 1 }); mk(q); } });
    });
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      b.forEach(function (q) {
        q.y -= (20 + q.r * 2) * q.v * o.speed * dt; var xx = q.x + Math.sin(t * 2 * q.v + q.ph) * q.r * 0.4;
        if (q.y < -q.r) mk(q);
        x.strokeStyle = H.rgba(o.color, 0.7); x.lineWidth = 1.2;
        var g = x.createRadialGradient(xx - q.r * 0.3, q.y - q.r * 0.3, 0, xx, q.y, q.r);
        g.addColorStop(0, H.rgba('#ffffff', 0.25)); g.addColorStop(0.7, H.rgba(o.color, 0.05)); g.addColorStop(1, H.rgba(o.color, 0.25));
        x.fillStyle = g; x.beginPath(); x.arc(xx, q.y, q.r, 0, 6.283); x.fill(); x.stroke();
        x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.arc(xx - q.r * 0.4, q.y - q.r * 0.4, q.r * 0.12, 0, 6.283); x.fill();
      });
      pops = pops.filter(function (q) {
        q.l -= dt * 3; x.strokeStyle = H.rgba(o.color, q.l);
        for (var k = 0; k < 8; k++) { var a = k / 8 * 6.283, r1 = q.r * (1.6 - q.l * 0.6), r2 = r1 + 6; x.beginPath(); x.moveTo(q.x + Math.cos(a) * r1, q.y + Math.sin(a) * r1); x.lineTo(q.x + Math.cos(a) * r2, q.y + Math.sin(a) * r2); x.stroke(); }
        return q.l > 0;
      });
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'petals', cat: 'bg', group: 'nature', mount: 'bg',
  name: ['Kirschblüten', 'Cherry blossoms'],
  desc: ['Blütenblätter segeln drehend durch die Luft.', 'Petals sail through the air, spinning as they go.'],
  params: [
    P.count(60, 250),
    P.color('c1', ['Farbe 1', 'Color 1'], '#ffb7d5', ['Hauptfarbe der Blätter.', 'Main petal color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff7eb6', ['Zweite Blattfarbe.', 'Second petal color.']),
    P.range('size', ['Größe', 'Size'], 3, 30, 1, 11, ['Größe der Blätter.', 'Size of the petals.']),
    P.range('wind', ['Wind', 'Wind'], -3, 3, 0.05, 1, ['Windrichtung und -stärke.', 'Wind direction and strength.']),
    P.speed(1)
  ].concat(P.bg('#1a0d1f')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, f = [];
    function mk(q, any) { q.x = Math.random() * (s.w + 200) - 100; q.y = any ? Math.random() * s.h : -20; q.s = H.rand(0.5, 1) * o.size; q.r = Math.random() * 6.28; q.vr = H.rand(-2, 2); q.fl = Math.random() * 6.28; q.c = Math.random() < 0.5 ? o.c1 : o.c2; return q; }
    function init() { f = []; for (var i = 0; i < o.count; i++) f.push(mk({}, true)); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      f.forEach(function (q) {
        q.y += (25 + q.s * 2) * o.speed * dt; q.x += (o.wind * 40 + Math.sin(t + q.fl) * 20) * o.speed * dt;
        q.r += q.vr * dt * o.speed; q.fl += dt * 2 * o.speed;
        if (q.y > s.h + 20 || q.x > s.w + 120 || q.x < -120) mk(q);
        x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.scale(1, Math.abs(Math.sin(q.fl)) * 0.7 + 0.3);
        x.fillStyle = q.c; x.beginPath(); x.moveTo(0, -q.s);
        x.bezierCurveTo(q.s, -q.s * 0.6, q.s * 0.7, q.s * 0.6, 0, q.s); x.bezierCurveTo(-q.s * 0.7, q.s * 0.6, -q.s, -q.s * 0.6, 0, -q.s); x.fill();
        x.restore();
      });
    });
    return function () { stop(); s.destroy(); };
  }
});

/* ===== Retro & Cyber ===== */
FX.register({
  id: 'matrix', cat: 'bg', group: 'cyber', mount: 'bg',
  name: ['Code-Regen', 'Code rain'],
  desc: ['Leuchtende Zeichen rieseln in Spalten herunter, wie in bekannten Hacker-Filmen.', 'Glowing characters trickle down in columns, like in well-known hacker movies.'],
  params: [
    P.range('fs', ['Zeichengröße', 'Character size'], 8, 40, 1, 16, ['Größe der Zeichen in Pixeln.', 'Size of the characters in pixels.']),
    P.color('color', ['Zeichenfarbe', 'Character color'], '#00ff9c', ['Farbe der fallenden Zeichen.', 'Color of the falling characters.']),
    P.color('head', ['Spitzenfarbe', 'Head color'], '#e8fff4', ['Farbe des vordersten, hellsten Zeichens.', 'Color of the leading, brightest character.']),
    P.select('chars', ['Zeichensatz', 'Character set'], [['kata', ['Katakana', 'Katakana']], ['bin', ['Binär (0/1)', 'Binary (0/1)']], ['hex', ['Hexadezimal', 'Hexadecimal']], ['latin', ['Buchstaben & Zahlen', 'Letters & numbers']], ['sym', ['Symbole', 'Symbols']]], 'kata',
      ['Welche Zeichen herunterfallen.', 'Which characters fall down.']),
    P.speed(1), P.trail(0.9)
  ].concat(P.bg('#000300')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, cols = [], acc = 0;
    var sets = { kata: 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789', bin: '01', hex: '0123456789ABCDEF', latin: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', sym: '+-*/<>=#$%&@!?{}[]~^|' };
    var ch = sets[o.chars] || sets.kata;
    function init() { cols = []; var n = Math.ceil(s.w / o.fs); for (var i = 0; i < n; i++) cols.push(Math.random() * -s.h / o.fs); s.clear(0); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt) {
      acc += dt * o.speed * 20; if (acc < 1) return; acc = 0;
      s.clear(o.trail);
      x.font = o.fs + 'px Consolas, monospace'; x.textBaseline = 'top';
      for (var i = 0; i < cols.length; i++) {
        var y = cols[i];
        if (y >= 0) {
          x.fillStyle = o.color; x.fillText(ch[Math.floor(Math.random() * ch.length)], i * o.fs, (y - 1) * o.fs);
          x.fillStyle = o.head; x.fillText(ch[Math.floor(Math.random() * ch.length)], i * o.fs, y * o.fs);
        }
        cols[i] = y * o.fs > s.h && Math.random() > 0.975 ? 0 : y + 1;
      }
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'synthgrid', cat: 'bg', group: 'cyber', mount: 'bg',
  name: ['Synthwave-Gitter', 'Synthwave grid'],
  desc: ['Ein Neon-Gitter rast auf dich zu, dahinter eine Retro-Sonne. Purer 80er-Look.', 'A neon grid rushes towards you with a retro sun behind it. Pure 80s look.'],
  params: [
    P.color('grid', ['Gitterfarbe', 'Grid color'], '#ff2a6d', ['Farbe der Gitterlinien.', 'Color of the grid lines.']),
    P.bool('sun', ['Sonne', 'Sun'], true, ['Retro-Sonne am Horizont anzeigen.', 'Show a retro sun on the horizon.']),
    P.color('sun1', ['Sonne oben', 'Sun top'], '#f9f002', ['Farbe oben in der Sonne.', 'Color at the top of the sun.']),
    P.color('sun2', ['Sonne unten', 'Sun bottom'], '#ff2a6d', ['Farbe unten in der Sonne.', 'Color at the bottom of the sun.']),
    P.range('horizon', ['Horizonthöhe', 'Horizon height'], 0.2, 0.8, 0.01, 0.55, ['Wo der Horizont liegt (Anteil der Höhe).', 'Where the horizon is (fraction of the height).']),
    P.range('cells', ['Gitterdichte', 'Grid density'], 6, 40, 1, 18, ['Anzahl der Längslinien.', 'Number of lengthwise lines.']),
    P.color('sky', ['Himmelfarbe', 'Sky color'], '#2b0b4a', ['Farbe des Himmels über dem Horizont.', 'Color of the sky above the horizon.']),
    P.speed(1)
  ].concat(P.bg('#0b0016')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, off = 0;
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      var hy = s.h * o.horizon, cx = s.w / 2;
      var g = x.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, H.rgba(o.sky, 0)); g.addColorStop(1, H.rgba(o.sky, 1));
      x.fillStyle = g; x.fillRect(0, 0, s.w, hy);
      if (o.sun) {
        var R = Math.min(s.w, s.h) * 0.22, sy = hy - R * 0.45;
        x.save(); x.beginPath(); x.rect(0, 0, s.w, hy); x.clip();
        var sg = x.createLinearGradient(0, sy - R, 0, sy + R); sg.addColorStop(0, o.sun1); sg.addColorStop(1, o.sun2);
        x.shadowColor = o.sun2; x.shadowBlur = 60; x.fillStyle = sg; x.beginPath(); x.arc(cx, sy, R, 0, 6.283); x.fill(); x.shadowBlur = 0;
        x.globalCompositeOperation = 'destination-out';
        for (var k = 0; k < 7; k++) { var yy = sy + R * (0.05 + k * 0.14), hh = 2 + k * 2.2; x.fillRect(cx - R, yy, R * 2, hh); }
        x.restore();
      }
      off = (off + dt * o.speed * 0.6) % 1;
      x.strokeStyle = o.grid; x.lineWidth = 1.5; x.shadowColor = o.grid; x.shadowBlur = 8;
      var gh = s.h - hy;
      for (var i = 0; i < 24; i++) {
        var z = (i + 1 - off) / 24, y = hy + gh * Math.pow(z, 2.2);
        x.globalAlpha = Math.min(1, z * 1.5); x.beginPath(); x.moveTo(0, y); x.lineTo(s.w, y); x.stroke();
      }
      x.globalAlpha = 1;
      for (var j = -o.cells; j <= o.cells; j++) {
        x.beginPath(); x.moveTo(cx + j * (s.w / o.cells) * 0.15, hy); x.lineTo(cx + j * (s.w / o.cells) * 2.2, s.h); x.stroke();
      }
      x.shadowBlur = 0;
      x.fillStyle = o.grid; x.fillRect(0, hy - 1, s.w, 2);
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'hexgrid', cat: 'bg', group: 'cyber', mount: 'bg',
  name: ['Hexagon-Puls', 'Hexagon pulse'],
  desc: ['Ein Wabenmuster, durch das Lichtwellen laufen. Unter der Maus leuchten die Waben auf.', 'A honeycomb pattern with waves of light running through it. Cells light up under the mouse.'],
  params: [
    P.range('size', ['Wabengröße', 'Cell size'], 10, 80, 1, 28, ['Radius einer Wabe.', 'Radius of one cell.']),
    P.color('color', ['Linienfarbe', 'Line color'], '#00f0ff', ['Farbe der Wabenränder.', 'Color of the cell outlines.']),
    P.color('glow', ['Leuchtfarbe', 'Glow color'], '#ff2a6d', ['Farbe, in der Waben aufleuchten.', 'Color in which cells light up.']),
    P.range('base', ['Grundhelligkeit', 'Base brightness'], 0, 1, 0.01, 0.12, ['Wie sichtbar die Waben ohne Puls sind.', 'How visible the cells are without a pulse.']),
    P.speed(1)
  ].concat(P.bg('#03060c')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, heat = {};
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      var r = o.size, w = Math.sqrt(3) * r, hgt = 1.5 * r;
      var cols = Math.ceil(s.w / w) + 2, rows = Math.ceil(s.h / hgt) + 2;
      x.lineWidth = 1;
      for (var j = -1; j < rows; j++) for (var i = -1; i < cols; i++) {
        var cx = i * w + (j & 1 ? w / 2 : 0), cy = j * hgt, key = i + ':' + j;
        var wave = Math.max(0, Math.sin((cx + cy) * 0.01 - t * 2 * o.speed) * Math.sin(cy * 0.007 + t * o.speed));
        var md = m.inside ? Math.hypot(cx - m.x, cy - m.y) : 1e9;
        if (md < r * 3) heat[key] = 1;
        var hv = heat[key] || 0; if (hv) { heat[key] = hv - dt * 0.8; if (heat[key] <= 0) delete heat[key]; }
        var a = o.base + wave * 0.35, gl = Math.max(hv, 0);
        x.beginPath();
        for (var k = 0; k < 6; k++) { var an = Math.PI / 6 + k * Math.PI / 3, px = cx + Math.cos(an) * (r - 2), py = cy + Math.sin(an) * (r - 2); k ? x.lineTo(px, py) : x.moveTo(px, py); }
        x.closePath();
        if (gl > 0) { x.fillStyle = H.rgba(o.glow, gl * 0.45); x.fill(); }
        x.strokeStyle = gl > 0 ? H.rgba(o.glow, Math.min(1, a + gl)) : H.rgba(o.color, a);
        x.stroke();
      }
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'circuit', cat: 'bg', group: 'cyber', mount: 'bg',
  name: ['Leiterbahnen', 'Circuit traces'],
  desc: ['Lichtimpulse laufen wie Strom über eine Platine und biegen rechtwinklig ab.', 'Light pulses run like current over a circuit board, turning at right angles.'],
  params: [
    P.count(40, 150, 3),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Erste Impulsfarbe.', 'First pulse color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Zweite Impulsfarbe.', 'Second pulse color.']),
    P.range('grid', ['Rasterabstand', 'Grid spacing'], 8, 60, 1, 20, ['Abstand der Bahnen.', 'Spacing between the traces.']),
    P.speed(1), P.trail(0.93)
  ].concat(P.bg('#02060a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, w = [];
    var dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    function mk(q) { q.x = Math.round(Math.random() * s.w / o.grid) * o.grid; q.y = Math.round(Math.random() * s.h / o.grid) * o.grid; q.d = Math.floor(Math.random() * 4); q.p = 0; q.c = Math.random() < 0.5 ? o.c1 : o.c2; q.l = H.rand(20, 80); return q; }
    function init() { w = []; for (var i = 0; i < o.count; i++) w.push(mk({})); s.clear(0); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt) {
      s.clear(o.trail); x.lineWidth = 2; x.lineCap = 'square';
      w.forEach(function (q) {
        var st = o.speed * 160 * dt, d = dirs[q.d], ox = q.x, oy = q.y;
        q.x += d[0] * st; q.y += d[1] * st; q.p += st; q.l -= st / o.grid;
        if (q.p >= o.grid) {
          q.p = 0; q.x = Math.round(q.x / o.grid) * o.grid; q.y = Math.round(q.y / o.grid) * o.grid;
          if (Math.random() < 0.3) q.d = (q.d + (Math.random() < 0.5 ? 1 : 3)) % 4;
          if (Math.random() < 0.05) { x.fillStyle = q.c; x.beginPath(); x.arc(q.x, q.y, 3, 0, 6.283); x.fill(); }
        }
        x.strokeStyle = q.c; x.shadowColor = q.c; x.shadowBlur = 6;
        x.beginPath(); x.moveTo(ox, oy); x.lineTo(q.x, q.y); x.stroke();
        if (q.l < 0 || q.x < 0 || q.x > s.w || q.y < 0 || q.y > s.h) mk(q);
      });
      x.shadowBlur = 0;
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'streaks', cat: 'bg', group: 'cyber', mount: 'bg',
  name: ['Lichtstreifen', 'Light streaks'],
  desc: ['Schnelle Neonstreifen zischen durchs Bild, wie Datenströme oder Autolichter bei Nacht.', 'Fast neon streaks zip across the screen, like data streams or car lights at night.'],
  params: [
    P.count(40, 200),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Erste Streifenfarbe.', 'First streak color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Zweite Streifenfarbe.', 'Second streak color.']),
    P.select('dir', ['Richtung', 'Direction'], [['right', ['Nach rechts', 'To the right']], ['left', ['Nach links', 'To the left']], ['up', ['Nach oben', 'Upwards']], ['down', ['Nach unten', 'Downwards']], ['diag', ['Diagonal', 'Diagonal']]], 'right',
      ['In welche Richtung die Streifen fliegen.', 'Which direction the streaks fly in.']),
    P.range('len', ['Länge', 'Length'], 20, 600, 1, 180, ['Länge der Streifen.', 'Length of the streaks.']),
    P.speed(1)
  ].concat(P.bg('#03030a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, st = [];
    var D = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1], diag: [0.8, -0.6] }[o.dir] || [1, 0];
    function mk(q, any) {
      q.v = H.rand(300, 1100); q.l = H.rand(0.3, 1) * o.len; q.w = H.rand(0.5, 2.5); q.c = Math.random() < 0.5 ? o.c1 : o.c2;
      var t = any ? Math.random() : 0, span = s.w + s.h;
      q.x = D[0] ? (D[0] > 0 ? -q.l + t * span : s.w + q.l - t * span) : Math.random() * s.w;
      q.y = D[1] ? (D[1] > 0 ? -q.l + t * span : s.h + q.l - t * span) : Math.random() * s.h;
      if (D[0] && D[1]) { q.x = Math.random() * s.w - s.h * 0.5; q.y = s.h + Math.random() * s.h * 0.5; }
      return q;
    }
    function init() { st = []; for (var i = 0; i < o.count; i++) st.push(mk({}, true)); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt) {
      s.clear(0); x.lineCap = 'round';
      st.forEach(function (q) {
        q.x += D[0] * q.v * o.speed * dt; q.y += D[1] * q.v * o.speed * dt;
        var tx = q.x - D[0] * q.l, ty = q.y - D[1] * q.l;
        var g = x.createLinearGradient(tx, ty, q.x, q.y); g.addColorStop(0, H.rgba(q.c, 0)); g.addColorStop(1, q.c);
        x.strokeStyle = g; x.lineWidth = q.w; x.beginPath(); x.moveTo(tx, ty); x.lineTo(q.x, q.y); x.stroke();
        if (tx > s.w + 50 || tx < -s.w - 50 || ty > s.h + 50 || ty < -s.h - 50 || (D[0] > 0 && tx > s.w) || (D[0] < 0 && tx < 0) || (D[1] > 0 && ty > s.h) || (D[1] < 0 && ty < 0)) mk(q);
      });
    });
    return function () { stop(); s.destroy(); };
  }
});

/* ===== Abstrakt & Farbe ===== */
FX.register({
  id: 'aurora', cat: 'bg', group: 'abstract', mount: 'bg',
  name: ['Nordlicht', 'Aurora'],
  desc: ['Weiche, wehende Lichtvorhänge in mehreren Farben, wie ein Polarlicht.', 'Soft, waving curtains of light in several colors, like the northern lights.'],
  params: [
    P.color('c1', ['Farbe 1', 'Color 1'], '#00ffa3', ['Erste Lichtfarbe.', 'First light color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#00b3ff', ['Zweite Lichtfarbe.', 'Second light color.']),
    P.color('c3', ['Farbe 3', 'Color 3'], '#b026ff', ['Dritte Lichtfarbe.', 'Third light color.']),
    P.range('intensity', ['Intensität', 'Intensity'], 0.1, 1, 0.01, 0.55, ['Wie hell das Licht ist.', 'How bright the light is.']),
    P.range('height', ['Höhe', 'Height'], 0.1, 1, 0.01, 0.5, ['Wie hoch die Lichtvorhänge reichen.', 'How tall the light curtains are.']),
    P.speed(0.6)
  ].concat(P.bg('#020611')),
  run: function (el, o, H) {
    /* niedrige Auflösung + weiches Hochskalieren: keine Nähte zwischen den Lichtsäulen */
    var s = H.canvas(el, { bg: o.bg, ba: o.ba, scale: 0.25 }), x = s.ctx, cols = [o.c1, o.c2, o.c3];
    s.c.style.filter = 'blur(2px)';
    var stop = H.loop(function (dt, t) {
      var W = s.c.width, Hc = s.c.height, k = s.w / W;
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, W, Hc);
      x.globalCompositeOperation = 'lighter';
      var T = t * o.speed;
      for (var b = 0; b < 3; b++) {
        var c = cols[b];
        for (var px = 0; px < W; px++) {
          var cx = px * k;
          var n = H.noise(cx * 0.003 + b * 10, T * 0.3 + b);
          var base = Hc * (0.35 + b * 0.1) + n * Hc * 0.15;
          var hh = Hc * o.height * (0.5 + 0.5 * H.noise(cx * 0.006, T * 0.5 + b * 3));
          var a = o.intensity * (0.4 + 0.6 * Math.max(0, H.noise(cx * 0.01, T * 0.7 + b * 5) + 0.3));
          var g = x.createLinearGradient(0, base - hh, 0, base);
          g.addColorStop(0, H.rgba(c, 0)); g.addColorStop(0.8, H.rgba(c, a * 0.5)); g.addColorStop(1, H.rgba(c, 0));
          x.fillStyle = g; x.fillRect(px, base - hh, 1, hh);
        }
      }
      x.globalCompositeOperation = 'source-over';
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'meshgradient', cat: 'bg', group: 'abstract', mount: 'bg',
  name: ['Fließender Farbverlauf', 'Flowing gradient'],
  desc: ['Große, weiche Farbflächen wandern langsam ineinander. Modern und ruhig, sehr beliebt bei Startups.',
    'Large soft color blobs slowly drift into each other. Modern and calm, very popular with startups.'],
  params: [
    P.color('c1', ['Farbe 1', 'Color 1'], '#ff2a6d', ['Erste Farbe.', 'First color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#00f0ff', ['Zweite Farbe.', 'Second color.']),
    P.color('c3', ['Farbe 3', 'Color 3'], '#7a00ff', ['Dritte Farbe.', 'Third color.']),
    P.color('c4', ['Farbe 4', 'Color 4'], '#f9f002', ['Vierte Farbe.', 'Fourth color.']),
    P.range('blur', ['Weichheit', 'Softness'], 20, 200, 1, 90, ['Wie verschwommen die Farbflächen sind.', 'How blurred the color blobs are.']),
    P.range('alpha', ['Sättigung', 'Saturation'], 0.1, 1, 0.01, 0.7, ['Kräftigkeit der Farben.', 'Strength of the colors.']),
    P.speed(0.5)
  ].concat(P.bg('#0a0614')),
  run: function (el, o, H) {
    H.prep(el);
    var id = H.uid('mg'), wrap = H.div(el, id);
    var body = H.isBody(el);
    var css = '.' + id + '{position:' + (body ? 'fixed' : 'absolute') + ';inset:0;overflow:hidden;pointer-events:none;z-index:' + (body ? -1 : 0) + ';background:' + H.rgba(o.bg, o.ba) + '}' +
      '.' + id + ' i{position:absolute;width:75%;height:75%;border-radius:50%;filter:blur(' + o.blur + 'px);opacity:' + o.alpha + ';mix-blend-mode:screen;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}';
    var c = [o.c1, o.c2, o.c3, o.c4], pos = [[-20, -25], [45, -20], [-20, 40], [45, 45]];
    for (var i = 0; i < 4; i++) {
      css += '@keyframes ' + id + 'k' + i + '{0%{transform:translate(0,0) scale(1)}33%{transform:translate(' + (i % 2 ? -30 : 30) + '%,' + (i < 2 ? 25 : -25) + '%) scale(1.2)}66%{transform:translate(' + (i % 2 ? 10 : -10) + '%,' + (i < 2 ? -15 : 15) + '%) scale(.85)}100%{transform:translate(' + (i % 2 ? -20 : 20) + '%,' + (i < 2 ? 10 : -10) + '%) scale(1.1)}}';
      css += '.' + id + ' i:nth-child(' + (i + 2) + '){left:' + pos[i][0] + '%;top:' + pos[i][1] + '%;background:' + c[i] + ';animation-name:' + id + 'k' + i + ';animation-duration:' + ((12 + i * 3) / o.speed).toFixed(2) + 's}';
    }
    H.css(wrap, css);
    for (var j = 0; j < 4; j++) wrap.appendChild(document.createElement('i'));
    return function () { wrap.remove(); };
  }
});

FX.register({
  id: 'waves', cat: 'bg', group: 'abstract', mount: 'bg',
  name: ['Wellenlinien', 'Wave lines'],
  desc: ['Viele feine Linien schwingen wie Schallwellen oder Seide übereinander.', 'Many fine lines oscillate on top of each other like sound waves or silk.'],
  params: [
    P.range('lines', ['Linienanzahl', 'Number of lines'], 2, 60, 1, 24, ['Wie viele Wellenlinien.', 'How many wave lines.']),
    P.color('c1', ['Farbe oben', 'Top color'], '#00f0ff', ['Farbe der ersten Linie.', 'Color of the first line.']),
    P.color('c2', ['Farbe unten', 'Bottom color'], '#ff2a6d', ['Farbe der letzten Linie.', 'Color of the last line.']),
    P.range('amp', ['Wellenhöhe', 'Amplitude'], 5, 200, 1, 60, ['Wie hoch die Wellen ausschlagen.', 'How high the waves swing.']),
    P.range('freq', ['Wellenanzahl', 'Frequency'], 0.5, 8, 0.1, 2, ['Wie viele Wellenberge zu sehen sind.', 'How many wave crests are visible.']),
    P.range('width', ['Linienbreite', 'Line width'], 0.3, 5, 0.1, 1.2, ['Dicke der Linien.', 'Thickness of the lines.']),
    P.speed(1)
  ].concat(P.bg('#05040d')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx;
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.lineWidth = o.width;
      var T = t * o.speed;
      for (var i = 0; i < o.lines; i++) {
        var k = o.lines > 1 ? i / (o.lines - 1) : 0;
        x.strokeStyle = H.mix(o.c1, o.c2, k); x.globalAlpha = 0.85;
        x.beginPath();
        for (var px = 0; px <= s.w; px += 6) {
          var u = px / s.w;
          var y = s.h / 2 + Math.sin(u * 6.283 * o.freq + T + k * 2) * o.amp * Math.sin(u * Math.PI) +
            Math.sin(u * 12 + T * 1.7 + k * 4) * o.amp * 0.25 + (k - 0.5) * o.amp * 0.8;
          if (m.inside) { var d = Math.abs(px - m.x); if (d < 150) y += (m.y - y) * (1 - d / 150) * 0.3; }
          px ? x.lineTo(px, y) : x.moveTo(px, y);
        }
        x.stroke();
      }
      x.globalAlpha = 1;
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'lava', cat: 'bg', group: 'abstract', mount: 'bg',
  name: ['Lavalampe', 'Lava lamp'],
  desc: ['Weiche Blasen verschmelzen und trennen sich wieder wie Wachs in einer Lavalampe.', 'Soft blobs merge and separate again like wax in a lava lamp.'],
  params: [
    P.count(9, 20, 2),
    P.color('c1', ['Farbe 1', 'Color 1'], '#ff2a6d', ['Farbe unten.', 'Color at the bottom.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#f9f002', ['Farbe oben.', 'Color at the top.']),
    P.range('size', ['Blasengröße', 'Blob size'], 0.3, 2.5, 0.05, 1, ['Größe der Blasen.', 'Size of the blobs.']),
    P.speed(0.6)
  ].concat(P.bg('#12001a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba, scale: 0.25 }), x = s.ctx, b = [];
    s.c.style.imageRendering = 'auto';
    for (var i = 0; i < o.count; i++) b.push({ x: Math.random(), y: Math.random(), vx: H.rand(-1, 1), vy: H.rand(-1, 1), r: H.rand(0.06, 0.13) * o.size });
    var c1 = H.rgb(o.c1), c2 = H.rgb(o.c2), img = null;
    var stop = H.loop(function (dt) {
      var W = s.c.width, Hh = s.c.height;
      if (!img || img.width !== W || img.height !== Hh) img = x.createImageData(W, Hh);
      b.forEach(function (q) {
        q.x += q.vx * dt * 0.05 * o.speed; q.y += q.vy * dt * 0.05 * o.speed;
        if (q.x < 0 || q.x > 1) q.vx *= -1; if (q.y < 0 || q.y > 1) q.vy *= -1;
      });
      var d = img.data, asp = W / Hh, mn = Math.min(W, Hh);
      for (var py = 0; py < Hh; py++) for (var px = 0; px < W; px++) {
        var sum = 0, u = px / W, v = py / Hh;
        for (var k = 0; k < b.length; k++) { var dx = (u - b[k].x) * asp, dy = v - b[k].y, rr = b[k].r * b[k].r; sum += rr / (dx * dx + dy * dy + 0.0001); }
        var i4 = (py * W + px) * 4;
        if (sum > 1) {
          var e = Math.min(1, (sum - 1) * 2);
          d[i4] = c1[0] + (c2[0] - c1[0]) * (1 - v); d[i4 + 1] = c1[1] + (c2[1] - c1[1]) * (1 - v); d[i4 + 2] = c1[2] + (c2[2] - c1[2]) * (1 - v); d[i4 + 3] = 155 + e * 100;
        } else { d[i4 + 3] = sum > 0.7 ? (sum - 0.7) / 0.3 * 120 : 0; d[i4] = c1[0]; d[i4 + 1] = c1[1]; d[i4 + 2] = c1[2]; }
      }
      x.putImageData(img, 0, 0);
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'plasma', cat: 'bg', group: 'abstract', mount: 'bg',
  name: ['Plasma', 'Plasma'],
  desc: ['Ein schillerndes, wabberndes Farbmuster wie aus alten Demo-Szene-Programmen.', 'A shimmering, wobbling color pattern like in old demoscene programs.'],
  params: [
    P.color('c1', ['Farbe 1', 'Color 1'], '#ff2a6d', ['Erste Farbe.', 'First color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#00f0ff', ['Zweite Farbe.', 'Second color.']),
    P.color('c3', ['Farbe 3', 'Color 3'], '#120024', ['Dritte Farbe (dunkel).', 'Third color (dark).']),
    P.range('scale', ['Mustergröße', 'Pattern size'], 0.2, 4, 0.05, 1, ['Größe der Farbwellen.', 'Size of the color waves.']),
    P.range('res', ['Pixel-Look', 'Pixel look'], 2, 16, 1, 5, ['Größere Werte = grobere Pixel, schnellere Darstellung.', 'Larger values = coarser pixels, faster rendering.']),
    P.speed(1)
  ].concat(P.bg('#000000', 0)),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba, scale: 1 / o.res }), x = s.ctx, img = null;
    s.c.style.imageRendering = 'pixelated';
    var C = [H.rgb(o.c3), H.rgb(o.c1), H.rgb(o.c2), H.rgb(o.c3)];
    function pal(t) { t = (t % 1 + 1) % 1 * 3; var i = Math.floor(t), f = t - i, a = C[i], b = C[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
    var stop = H.loop(function (dt, t) {
      var W = s.c.width, Hh = s.c.height; if (!img || img.width !== W || img.height !== Hh) img = x.createImageData(W, Hh);
      var d = img.data, T = t * o.speed, k = 0.04 * o.res / o.scale;
      for (var py = 0; py < Hh; py++) for (var px = 0; px < W; px++) {
        var u = px * k, v = py * k;
        var val = Math.sin(u + T) + Math.sin((v + T) * 0.7) + Math.sin((u + v + T) * 0.5) + Math.sin(Math.sqrt(u * u + v * v) * 0.8 - T);
        var c = pal(val / 8 + T * 0.05), i4 = (py * W + px) * 4;
        d[i4] = c[0]; d[i4 + 1] = c[1]; d[i4 + 2] = c[2]; d[i4 + 3] = 255;
      }
      x.putImageData(img, 0, 0);
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'dotwave', cat: 'bg', group: 'abstract', mount: 'bg',
  name: ['Punktraster-Welle', 'Dot grid wave'],
  desc: ['Ein Raster aus Punkten, durch das eine Welle läuft. Die Maus erzeugt kleine Wellenringe.', 'A grid of dots with a wave running through it. The mouse makes little ripples.'],
  params: [
    P.range('gap', ['Rasterabstand', 'Grid spacing'], 8, 60, 1, 22, ['Abstand zwischen den Punkten.', 'Distance between the dots.']),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Farbe im Wellental.', 'Color in the trough.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Farbe auf dem Wellenberg.', 'Color on the crest.']),
    P.range('dot', ['Punktgröße', 'Dot size'], 0.5, 6, 0.1, 2.2, ['Maximaler Punktradius.', 'Maximum dot radius.']),
    P.speed(1)
  ].concat(P.bg('#04040b')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, rip = [];
    m.on('click', function (cx, cy) { rip.push({ x: cx, y: cy, t: 0 }); });
    var last = 0;
    m.on('move', function () { var n = performance.now(); if (m.inside && n - last > 120) { last = n; rip.push({ x: m.x, y: m.y, t: 0, small: 1 }); } });
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      rip = rip.filter(function (r) { r.t += dt; return r.t < 2; });
      var T = t * o.speed;
      for (var py = o.gap / 2; py < s.h; py += o.gap) for (var px = o.gap / 2; px < s.w; px += o.gap) {
        var w = Math.sin(px * 0.012 + T) * Math.cos(py * 0.015 + T * 0.8) * 0.5 + 0.5;
        for (var i = 0; i < rip.length; i++) {
          var r = rip[i], d = Math.hypot(px - r.x, py - r.y), front = r.t * 300;
          var e = Math.max(0, 1 - Math.abs(d - front) / 40) * (1 - r.t / 2) * (r.small ? 0.5 : 1);
          w += e;
        }
        w = Math.min(1.5, w);
        x.fillStyle = H.mix(o.c1, o.c2, Math.min(1, w));
        x.beginPath(); x.arc(px, py, Math.max(0.3, o.dot * (0.3 + w * 0.7)), 0, 6.283); x.fill();
      }
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

/* ===== Feier & Events ===== */
FX.register({
  id: 'fireworks', cat: 'bg', group: 'party', mount: 'bg',
  name: ['Feuerwerk', 'Fireworks'],
  desc: ['Raketen steigen auf und explodieren in bunten Funkenregen. Klick löst eine Rakete aus.', 'Rockets rise and explode into colorful showers of sparks. Clicking launches a rocket.'],
  params: [
    P.range('rate', ['Häufigkeit', 'Frequency'], 0, 5, 0.05, 1.2, ['Raketen pro Sekunde. 0 = nur per Klick.', 'Rockets per second. 0 = only on click.']),
    P.range('sparks', ['Funken pro Explosion', 'Sparks per burst'], 20, 300, 1, 90, ['Wie viele Funken eine Explosion hat.', 'How many sparks a burst has.']),
    P.range('gravity', ['Schwerkraft', 'Gravity'], 0, 3, 0.05, 1, ['Wie schnell die Funken herabfallen.', 'How fast the sparks fall down.']),
    P.select('palette', ['Farben', 'Colors'], [['rainbow', ['Regenbogen', 'Rainbow']], ['neon', ['Neon (Cyan/Pink)', 'Neon (cyan/pink)']], ['gold', ['Gold', 'Gold']], ['custom', ['Eigene Farbe', 'Custom color']]], 'rainbow',
      ['Welche Farben die Explosionen haben.', 'Which colors the explosions have.']),
    P.color('color', ['Eigene Farbe', 'Custom color'], '#00f0ff', ['Wird benutzt, wenn bei Farben „Eigene Farbe“ gewählt ist.', 'Used when "Custom color" is selected.']),
    P.trail(0.82)
  ].concat(P.bg('#03020a')),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), m = H.mouse(el), x = s.ctx, rk = [], sp = [], acc = 0;
    function col() {
      if (o.palette === 'neon') return H.pick(['#00f0ff', '#ff2a6d', '#f9f002', '#b026ff']);
      if (o.palette === 'gold') return H.pick(['#ffd36b', '#ffb02e', '#fff2c4']);
      if (o.palette === 'custom') return o.color;
      return 'hsl(' + Math.floor(Math.random() * 360) + ',100%,60%)';
    }
    function launch(tx, ty) { rk.push({ x: tx != null ? tx : H.rand(s.w * 0.15, s.w * 0.85), y: s.h, ty: ty != null ? ty : H.rand(s.h * 0.15, s.h * 0.5), c: col() }); }
    m.on('click', function (cx, cy) { launch(cx, cy); });
    var stop = H.loop(function (dt) {
      s.clear(o.trail); x.globalCompositeOperation = 'lighter';
      acc += dt * o.rate; while (acc > 1) { acc -= 1; launch(); }
      rk = rk.filter(function (r) {
        r.y -= 600 * dt; x.fillStyle = r.c; x.fillRect(r.x - 1, r.y, 2, 6);
        if (r.y <= r.ty) {
          for (var i = 0; i < o.sparks; i++) { var a = Math.random() * 6.283, v = Math.sqrt(Math.random()) * 260; sp.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: H.rand(0.7, 1.4), c: Math.random() < 0.85 ? r.c : '#ffffff' }); }
          return false;
        }
        return true;
      });
      sp = sp.filter(function (q) {
        q.vx *= 0.985; q.vy = q.vy * 0.985 + 160 * o.gravity * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt;
        x.globalAlpha = Math.max(0, Math.min(1, q.l)); x.fillStyle = q.c; x.fillRect(q.x, q.y, 2, 2);
        return q.l > 0;
      });
      x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});

FX.register({
  id: 'confetti', cat: 'bg', group: 'party', mount: 'bg',
  name: ['Konfetti-Regen', 'Confetti rain'],
  desc: ['Bunte Papierschnipsel flattern dauerhaft herunter. Ideal für Gewinnspiele oder Geburtstage.', 'Colorful paper bits keep fluttering down. Ideal for giveaways or birthdays.'],
  params: [
    P.count(150, 500),
    P.text('colors', ['Farben', 'Colors'], '#ff2a6d, #00f0ff, #f9f002, #b026ff, #3dff8b', ['Farben, durch Kommas getrennt.', 'Colors, separated by commas.']),
    P.range('size', ['Größe', 'Size'], 3, 20, 0.5, 8, ['Größe der Schnipsel.', 'Size of the pieces.']),
    P.speed(1)
  ].concat(P.bg('#0a0614', 0)),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, c = [], cols = H.list(o.colors);
    if (!cols.length) cols = ['#ffffff'];
    function mk(q, any) { q.x = Math.random() * s.w; q.y = any ? Math.random() * s.h : -20; q.w = H.rand(0.6, 1) * o.size; q.h = q.w * H.rand(0.4, 0.8); q.r = Math.random() * 6.28; q.vr = H.rand(-5, 5); q.fl = Math.random() * 6.28; q.vf = H.rand(4, 9); q.vy = H.rand(40, 90); q.c = H.pick(cols); return q; }
    function init() { c = []; for (var i = 0; i < o.count; i++) c.push(mk({}, true)); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      c.forEach(function (q) {
        q.y += q.vy * o.speed * dt; q.x += Math.sin(t * 2 + q.fl) * 30 * dt; q.r += q.vr * dt; q.fl += q.vf * dt * o.speed;
        if (q.y > s.h + 20) mk(q);
        x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.scale(1, Math.cos(q.fl));
        x.fillStyle = q.c; x.fillRect(-q.w / 2, -q.h / 2, q.w, q.h); x.restore();
      });
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'floatemoji', cat: 'bg', group: 'party', mount: 'bg',
  name: ['Aufsteigende Emojis', 'Floating emojis'],
  desc: ['Herzen, Sterne oder beliebige Emojis schweben von unten nach oben.', 'Hearts, stars or any emojis float from the bottom to the top.'],
  params: [
    P.text('emoji', ['Emojis', 'Emojis'], '💖,✨,💜,⭐', ['Emojis oder Zeichen, durch Kommas getrennt.', 'Emojis or characters, separated by commas.']),
    P.count(30, 150),
    P.range('size', ['Größe', 'Size'], 10, 80, 1, 28, ['Größe der Emojis.', 'Size of the emojis.']),
    P.speed(1)
  ].concat(P.bg('#120818', 0)),
  run: function (el, o, H) {
    var s = H.canvas(el, { bg: o.bg, ba: o.ba }), x = s.ctx, e = [], em = H.list(o.emoji);
    if (!em.length) em = ['❤'];
    function mk(q, any) { q.x = Math.random() * s.w; q.y = any ? Math.random() * s.h : s.h + 40; q.s = H.rand(0.5, 1) * o.size; q.ph = Math.random() * 6.28; q.v = H.rand(30, 70); q.e = H.pick(em); return q; }
    function init() { e = []; for (var i = 0; i < o.count; i++) e.push(mk({}, true)); }
    init(); s.onresize = init;
    var stop = H.loop(function (dt, t) {
      s.clear(0); x.textAlign = 'center'; x.textBaseline = 'middle';
      e.forEach(function (q) {
        q.y -= q.v * o.speed * dt; if (q.y < -40) mk(q);
        x.globalAlpha = Math.min(1, q.y / s.h * 1.5);
        x.font = q.s + 'px "Segoe UI Emoji","Apple Color Emoji",sans-serif';
        x.fillText(q.e, q.x + Math.sin(t * 1.5 + q.ph) * 15, q.y);
      });
      x.globalAlpha = 1;
    });
    return function () { stop(); s.destroy(); };
  }
});
