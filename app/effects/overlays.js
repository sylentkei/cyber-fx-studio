/* Overlays & Filter: liegen über allem, lassen Klicks durch */

FX.register({
  id: 'oscan', cat: 'overlay', group: 'screen', mount: 'overlay',
  name: ['Scanlinien', 'Scanlines'],
  desc: ['Feine waagerechte Linien wie auf einem alten Röhrenmonitor, optional mit wanderndem Balken.', 'Fine horizontal lines like on an old CRT monitor, optionally with a moving bar.'],
  params: [
    P.range('gap', ['Linienabstand', 'Line spacing'], 2, 12, 1, 3, ['Abstand der Linien in Pixeln.', 'Spacing of the lines in pixels.']),
    P.range('alpha', ['Deckkraft', 'Opacity'], 0.02, 0.8, 0.01, 0.25, ['Wie deutlich die Linien sind.', 'How visible the lines are.']),
    P.color('color', ['Linienfarbe', 'Line color'], '#000000', ['Farbe der Linien.', 'Color of the lines.']),
    P.bool('bar', ['Wandernder Balken', 'Moving bar'], true, ['Ein heller Balken rollt langsam nach unten.', 'A bright bar slowly rolls downwards.']),
    P.speed(1)
  ],
  run: function (el, o, H) {
    H.prep(el);
    var body = H.isBody(el), id = H.uid('sc'), d = H.div(el, id);
    H.css(d, '.' + id + '{position:' + (body ? 'fixed' : 'absolute') + ';inset:0;pointer-events:none;z-index:' + (body ? 9990 : 6) + ';background:repeating-linear-gradient(0deg,' + H.rgba(o.color, o.alpha) + ' 0 1px,transparent 1px ' + o.gap + 'px)}' +
      (o.bar ? '.' + id + '::after{content:"";position:absolute;left:0;right:0;height:120px;background:linear-gradient(transparent,rgba(255,255,255,.06),transparent);animation:' + id + ' ' + (6 / o.speed).toFixed(2) + 's linear infinite}' +
        '@keyframes ' + id + '{from{top:-120px}to{top:100%}}' : ''));
    return function () { d.remove(); };
  }
});

FX.register({
  id: 'ocrt', cat: 'overlay', group: 'screen', mount: 'overlay',
  name: ['Röhrenbildschirm', 'CRT screen'],
  desc: ['Kompletter Retro-Monitor-Look: dunkle gewölbte Ecken, Farbsäume, leichtes Flimmern.', 'Full retro monitor look: dark curved corners, color fringes, subtle flicker.'],
  params: [
    P.range('vig', ['Eckenabdunklung', 'Corner darkening'], 0, 1, 0.01, 0.6, ['Wie dunkel die Ecken werden.', 'How dark the corners get.']),
    P.range('flicker', ['Flimmern', 'Flicker'], 0, 0.3, 0.005, 0.05, ['Stärke des Helligkeitsflimmerns.', 'Strength of the brightness flicker.']),
    P.range('rgb', ['Farbmaske', 'Color mask'], 0, 0.4, 0.01, 0.08, ['Sichtbarkeit des RGB-Pixelrasters.', 'Visibility of the RGB pixel grid.']),
    P.color('tint', ['Farbstich', 'Tint'], '#00ff9c', ['Leichter Farbton über allem.', 'Subtle color tone over everything.']),
    P.range('tintA', ['Farbstich-Stärke', 'Tint strength'], 0, 0.4, 0.01, 0.04, ['Wie stark der Farbton ist.', 'How strong the tint is.'])
  ],
  run: function (el, o, H) {
    H.prep(el);
    var body = H.isBody(el), id = H.uid('crt'), d = H.div(el, id);
    H.css(d, '.' + id + '{position:' + (body ? 'fixed' : 'absolute') + ';inset:0;pointer-events:none;z-index:' + (body ? 9991 : 7) + ';' +
      'background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,' + o.vig + ') 100%),' +
      'repeating-linear-gradient(90deg,rgba(255,0,0,' + o.rgb + ') 0 1px,rgba(0,255,0,' + o.rgb + ') 1px 2px,rgba(0,0,255,' + o.rgb + ') 2px 3px),' + H.rgba(o.tint, o.tintA) + ';' +
      'box-shadow:inset 0 0 120px rgba(0,0,0,' + o.vig + ');animation:' + id + ' .12s infinite}' +
      '@keyframes ' + id + '{0%{opacity:1}50%{opacity:' + (1 - o.flicker) + '}100%{opacity:1}}');
    return function () { d.remove(); };
  }
});

FX.register({
  id: 'oglitch', cat: 'overlay', group: 'screen', mount: 'overlay',
  name: ['Bildstörung', 'Signal glitch'],
  desc: ['Ab und zu zucken bunte Störbalken und Rauschstreifen über den Bildschirm.', 'Every now and then colorful glitch bars and noise strips twitch across the screen.'],
  params: [
    P.range('freq', ['Häufigkeit', 'Frequency'], 0.1, 10, 0.1, 1, ['Störungen pro Sekunde (ungefähr).', 'Glitches per second (roughly).']),
    P.range('power', ['Stärke', 'Strength'], 0.1, 1, 0.01, 0.5, ['Wie heftig eine Störung ist.', 'How intense a glitch is.']),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Erste Störfarbe.', 'First glitch color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Zweite Störfarbe.', 'Second glitch color.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9992 : 8 }), x = s.ctx, active = 0, bars = [];
    var stop = H.loop(function (dt) {
      s.clear(0);
      if (active <= 0 && Math.random() < o.freq * dt) { active = H.rand(0.05, 0.25); bars = []; var n = Math.ceil(H.rand(2, 10) * o.power); for (var i = 0; i < n; i++) bars.push({ y: Math.random() * s.h, h: H.rand(2, 40) * o.power, c: Math.random() < 0.5 ? o.c1 : o.c2, off: H.rand(-60, 60) * o.power }); }
      if (active > 0) {
        active -= dt;
        bars.forEach(function (b) {
          x.globalAlpha = 0.35 + o.power * 0.4; x.fillStyle = b.c; x.fillRect(b.off, b.y + H.rand(-3, 3), s.w * H.rand(0.3, 1), b.h);
          x.globalAlpha = 0.5; x.fillStyle = '#fff'; for (var k = 0; k < 30 * o.power; k++) x.fillRect(Math.random() * s.w, b.y + Math.random() * b.h, H.rand(2, 30), 1);
        });
        x.globalAlpha = 1;
      }
    });
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'ograin', cat: 'overlay', group: 'mood', mount: 'overlay',
  name: ['Filmkorn', 'Film grain'],
  desc: ['Feines, flimmerndes Rauschen wie auf analogem Film. Macht flache Farben lebendiger.', 'Fine flickering noise like on analog film. Makes flat colors feel more alive.'],
  params: [
    P.range('alpha', ['Stärke', 'Strength'], 0.01, 0.5, 0.01, 0.08, ['Wie sichtbar das Korn ist.', 'How visible the grain is.']),
    P.range('size', ['Korngröße', 'Grain size'], 1, 4, 1, 1, ['Größe der Körner.', 'Size of the grains.']),
    P.range('fps', ['Bilder pro Sekunde', 'Frames per second'], 4, 60, 1, 24, ['Wie oft sich das Rauschen ändert.', 'How often the noise changes.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9993 : 9, scale: 1 / o.size }), x = s.ctx, acc = 0, img = null;
    s.c.style.imageRendering = 'pixelated'; s.c.style.opacity = o.alpha;
    var stop = H.loop(function (dt) {
      acc += dt; if (acc < 1 / o.fps) return; acc = 0;
      var W = s.c.width, Hh = s.c.height; if (!img || img.width !== W || img.height !== Hh) img = x.createImageData(W, Hh);
      var d = img.data; for (var i = 0; i < d.length; i += 4) { var v = Math.random() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      x.putImageData(img, 0, 0);
    });
    s.c.style.mixBlendMode = 'overlay';
    return function () { stop(); s.destroy(); };
  }
});

FX.register({
  id: 'ovignette', cat: 'overlay', group: 'mood', mount: 'overlay',
  name: ['Vignette & Farbschleier', 'Vignette & color haze'],
  desc: ['Dunkle oder farbige Ränder lenken den Blick in die Mitte. Optional pulsierend.', 'Dark or colored edges draw the eye to the center. Optionally pulsing.'],
  params: [
    P.color('color', ['Randfarbe', 'Edge color'], '#000000', ['Farbe der Ränder.', 'Color of the edges.']),
    P.range('strength', ['Stärke', 'Strength'], 0, 1, 0.01, 0.7, ['Wie kräftig die Ränder sind.', 'How strong the edges are.']),
    P.range('size', ['Freier Bereich', 'Clear area'], 0, 90, 1, 45, ['Wie groß die helle Mitte ist (Prozent).', 'How big the clear center is (percent).']),
    P.bool('pulse', ['Pulsieren', 'Pulse'], false, ['Die Vignette atmet langsam.', 'The vignette breathes slowly.'])
  ],
  run: function (el, o, H) {
    H.prep(el);
    var body = H.isBody(el), id = H.uid('vg'), d = H.div(el, id);
    H.css(d, '.' + id + '{position:' + (body ? 'fixed' : 'absolute') + ';inset:0;pointer-events:none;z-index:' + (body ? 9989 : 5) + ';background:radial-gradient(ellipse at center,transparent ' + o.size + '%,' + H.rgba(o.color, o.strength) + ' 100%);' +
      (o.pulse ? 'animation:' + id + ' 4s ease-in-out infinite' : '') + '}@keyframes ' + id + '{50%{opacity:.55}}');
    return function () { d.remove(); };
  }
});

FX.register({
  id: 'ogrid', cat: 'overlay', group: 'mood', mount: 'overlay',
  name: ['HUD-Raster', 'HUD grid'],
  desc: ['Ein feines Tech-Raster mit Eckwinkeln und Koordinaten, wie in einem Science-Fiction-Interface.', 'A fine tech grid with corner brackets and coordinates, like a sci-fi interface.'],
  params: [
    P.color('color', ['Farbe', 'Color'], '#00f0ff', ['Farbe des Rasters.', 'Color of the grid.']),
    P.range('gap', ['Rastergröße', 'Grid size'], 20, 200, 5, 60, ['Abstand der Rasterlinien.', 'Spacing of the grid lines.']),
    P.range('alpha', ['Deckkraft', 'Opacity'], 0.02, 0.6, 0.01, 0.12, ['Sichtbarkeit des Rasters.', 'Visibility of the grid.']),
    P.bool('coords', ['Mauskoordinaten', 'Mouse coordinates'], true, ['Fadenkreuz und Koordinaten an der Maus.', 'Crosshair and coordinates at the mouse.'])
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, { z: H.isBody(el) ? 9988 : 4 }), m = H.mouse(el), x = s.ctx;
    var stop = H.loop(function (dt, t) {
      s.clear(0);
      x.strokeStyle = H.rgba(o.color, o.alpha); x.lineWidth = 1; x.beginPath();
      for (var gx = 0.5; gx < s.w; gx += o.gap) { x.moveTo(gx, 0); x.lineTo(gx, s.h); }
      for (var gy = 0.5; gy < s.h; gy += o.gap) { x.moveTo(0, gy); x.lineTo(s.w, gy); }
      x.stroke();
      var L = 26, p = 14; x.strokeStyle = H.rgba(o.color, Math.min(1, o.alpha * 5)); x.lineWidth = 2; x.beginPath();
      [[p, p, 1, 1], [s.w - p, p, -1, 1], [p, s.h - p, 1, -1], [s.w - p, s.h - p, -1, -1]].forEach(function (c) { x.moveTo(c[0], c[1] + L * c[3]); x.lineTo(c[0], c[1]); x.lineTo(c[0] + L * c[2], c[1]); });
      x.stroke();
      if (o.coords && m.inside) {
        x.strokeStyle = H.rgba(o.color, Math.min(1, o.alpha * 4)); x.lineWidth = 1; x.setLineDash([4, 4]); x.beginPath();
        x.moveTo(m.x, 0); x.lineTo(m.x, s.h); x.moveTo(0, m.y); x.lineTo(s.w, m.y); x.stroke(); x.setLineDash([]);
        x.fillStyle = o.color; x.font = '11px Consolas, monospace';
        x.fillText('X:' + Math.round(m.x).toString().padStart(4, '0') + '  Y:' + Math.round(m.y).toString().padStart(4, '0'), m.x + 10, m.y - 10);
      }
      x.fillStyle = H.rgba(o.color, Math.min(1, o.alpha * 5)); x.font = '10px Consolas, monospace';
      x.fillText('SYS.' + (Math.floor(t * 10) % 1000).toString().padStart(3, '0') + ' // ONLINE', p + 6, s.h - p - 6);
    });
    return function () { stop(); m.destroy(); s.destroy(); };
  }
});
