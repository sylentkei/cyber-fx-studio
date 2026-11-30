/* Text-Effekte */

/* ===== Glitch & Cyber ===== */
FX.register({
  id: 'tglitch', cat: 'text', group: 'tcyber', mount: 'text',
  name: ['Glitch-Text', 'Glitch text'],
  desc: ['Der Text zuckt, verschiebt sich in Farbkanäle und wird zerschnitten, wie ein kaputtes Signal.', 'The text twitches, splits into color channels and gets sliced, like a broken signal.'],
  params: P.textBasics('CYBERPUNK', 90, '#ffffff').concat([
    P.color('c1', ['Glitch-Farbe 1', 'Glitch color 1'], '#00f0ff', ['Farbe des ersten verschobenen Kanals.', 'Color of the first shifted channel.']),
    P.color('c2', ['Glitch-Farbe 2', 'Glitch color 2'], '#ff2a6d', ['Farbe des zweiten verschobenen Kanals.', 'Color of the second shifted channel.']),
    P.range('amount', ['Stärke', 'Strength'], 1, 20, 1, 5, ['Wie weit die Kanäle verrutschen.', 'How far the channels shift.']),
    P.speed(1),
    P.bool('hover', ['Nur bei Hover', 'Only on hover'], false, ['Glitch nur, wenn die Maus über dem Text ist.', 'Glitch only while the mouse is over the text.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('gl'), a = o.amount, d = (2 / o.speed).toFixed(2);
    var sel = o.hover ? '.' + id + ':hover' : '.' + id;
    H.css(c, '.' + id + '{position:relative;display:inline-block;pointer-events:auto;' + H.font(o) + '}' +
      '.' + id + '::before,.' + id + '::after{content:attr(data-t);position:absolute;inset:0;opacity:' + (o.hover ? 0 : 0.85) + '}' +
      sel + '::before,' + sel + '::after{opacity:.85}' +
      '.' + id + '::before{color:' + o.c1 + ';z-index:-1}.' + id + '::after{color:' + o.c2 + ';z-index:-2}' +
      sel + '::before{animation:' + id + 'a ' + d + 's infinite steps(1)}' + sel + '::after{animation:' + id + 'b ' + (d * 0.8).toFixed(2) + 's infinite steps(1)}' +
      sel + '{animation:' + id + 'c ' + (d * 1.5).toFixed(2) + 's infinite steps(1)}' +
      '@keyframes ' + id + 'a{0%{clip-path:inset(20% 0 60% 0);transform:translate(-' + a + 'px,0)}20%{clip-path:inset(70% 0 5% 0);transform:translate(' + a + 'px,0)}40%{clip-path:inset(40% 0 40% 0);transform:translate(-' + a / 2 + 'px,0)}60%{clip-path:inset(5% 0 85% 0);transform:translate(' + a + 'px,0)}80%{clip-path:inset(55% 0 20% 0);transform:translate(-' + a + 'px,0)}100%{clip-path:inset(0 0 100% 0)}}' +
      '@keyframes ' + id + 'b{0%{clip-path:inset(60% 0 10% 0);transform:translate(' + a + 'px,0)}25%{clip-path:inset(10% 0 70% 0);transform:translate(-' + a + 'px,0)}50%{clip-path:inset(80% 0 2% 0);transform:translate(' + a / 2 + 'px,0)}75%{clip-path:inset(30% 0 50% 0);transform:translate(-' + a + 'px,0)}100%{clip-path:inset(0 0 100% 0)}}' +
      '@keyframes ' + id + 'c{0%,92%,100%{transform:none}93%{transform:skewX(' + a * 2 + 'deg)}95%{transform:skewX(-' + a + 'deg) translateX(' + a + 'px)}97%{transform:none}}');
    var t = H.div(c, id); t.textContent = o.text; t.setAttribute('data-t', o.text);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'tdecode', cat: 'text', group: 'tcyber', mount: 'text',
  name: ['Entschlüsseln', 'Decode / scramble'],
  desc: ['Zufällige Zeichen wirbeln durcheinander, bis sich Buchstabe für Buchstabe der echte Text zeigt.', 'Random characters spin around until the real text is revealed letter by letter.'],
  params: P.textBasics('ZUGRIFF GEWÄHRT|SYSTEM ONLINE|WILLKOMMEN', 64, '#00ff9c').concat([
    P.text('chars', ['Zufallszeichen', 'Random characters'], '!<>-_\\/[]{}=+*^?#01', ['Zeichen, die beim Entschlüsseln durchlaufen.', 'Characters that cycle during decoding.']),
    P.range('pause', ['Pause (Sek.)', 'Pause (sec.)'], 0.5, 8, 0.1, 2.5, ['Wie lange ein fertiger Text stehen bleibt. Mehrere Texte mit | trennen.', 'How long a finished text stays. Separate multiple texts with |.']),
    P.speed(1),
    P.color('scramble', ['Farbe beim Mischen', 'Scramble color'], '#ff2a6d', ['Farbe der noch nicht fertigen Zeichen.', 'Color of the characters not yet resolved.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), t = H.div(c); t.style.cssText = H.font(o) + 'white-space:pre;pointer-events:auto';
    var texts = o.text.split('|'), idx = 0, ch = o.chars || '#', q = [], frame = 0, raf, timer, stopped = false;
    function setText(nt) {
      var old = t.textContent, len = Math.max(old.length, nt.length); q = [];
      for (var i = 0; i < len; i++) { var st = Math.floor(Math.random() * 30 / o.speed); q.push({ from: old[i] || '', to: nt[i] || '', start: st, end: st + Math.floor(Math.random() * 30 / o.speed) + 5 }); }
      frame = 0; tick();
    }
    function tick() {
      if (stopped) return;
      var out = '', done = 0;
      q.forEach(function (it) {
        if (frame >= it.end) { done++; out += H.esc(it.to); }
        else if (frame >= it.start) { if (!it.ch || Math.random() < 0.28) it.ch = ch[Math.floor(Math.random() * ch.length)]; out += '<span style="color:' + o.scramble + ';opacity:.8">' + H.esc(it.ch) + '</span>'; }
        else out += H.esc(it.from);
      });
      t.innerHTML = out;
      if (done === q.length) { timer = setTimeout(function () { idx = (idx + 1) % texts.length; if (texts.length === 1) t.textContent = ''; setText(texts[idx]); }, o.pause * 1000); }
      else { frame++; raf = requestAnimationFrame(tick); }
    }
    setText(texts[0]);
    return function () { stopped = true; cancelAnimationFrame(raf); clearTimeout(timer); c.remove(); };
  }
});

FX.register({
  id: 'tholo', cat: 'text', group: 'tcyber', mount: 'text',
  name: ['Hologramm', 'Hologram'],
  desc: ['Durchscheinender Text mit Scanlinien, Flackern und leichtem Zittern, wie eine Projektion.', 'See-through text with scanlines, flicker and slight jitter, like a projection.'],
  params: P.textBasics('HOLOGRAM', 96, '#5ef3ff').concat([
    P.range('lines', ['Linienabstand', 'Line spacing'], 2, 10, 1, 4, ['Abstand der Scanlinien in Pixeln.', 'Spacing of the scanlines in pixels.']),
    P.range('flicker', ['Flackern', 'Flicker'], 0, 1, 0.01, 0.4, ['Wie stark der Text flackert.', 'How much the text flickers.']),
    P.speed(1)
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('ho'), d = (3 / o.speed).toFixed(2);
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;position:relative;color:transparent;background:repeating-linear-gradient(0deg,' + H.rgba(o.color, 0.95) + ' 0 ' + (o.lines / 2) + 'px,' + H.rgba(o.color, 0.35) + ' ' + (o.lines / 2) + 'px ' + o.lines + 'px);' +
      '-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 10px ' + H.rgba(o.color, 0.6) + ');animation:' + id + 'f ' + d + 's infinite,' + id + 's ' + (d / 3).toFixed(2) + 's linear infinite}' +
      '@keyframes ' + id + 'f{0%,100%{opacity:1;transform:none}10%{opacity:' + (1 - o.flicker * 0.6) + '}11%{opacity:1}45%{transform:translateX(' + (o.flicker * 3) + 'px)}46%{transform:none}70%{opacity:' + (1 - o.flicker) + '}72%{opacity:1}}' +
      '@keyframes ' + id + 's{from{background-position:0 0}to{background-position:0 ' + o.lines * 4 + 'px}}');
    var t = H.div(c, id); t.textContent = o.text;
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'trgb', cat: 'text', group: 'tcyber', mount: 'text',
  name: ['RGB-Verschiebung', 'RGB split'],
  desc: ['Rot, Grün und Blau des Textes laufen auseinander, je nachdem wo die Maus ist.', 'The red, green and blue parts of the text drift apart depending on where the mouse is.'],
  params: P.textBasics('RGB SPLIT', 96, '#ffffff').concat([
    P.range('amount', ['Stärke', 'Strength'], 1, 40, 1, 12, ['Maximale Verschiebung in Pixeln.', 'Maximum shift in pixels.']),
    P.bool('auto', ['Auch ohne Maus', 'Without mouse too'], true, ['Bewegt sich auch, wenn die Maus nicht da ist.', 'Also moves when the mouse is not there.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), m = H.mouse(el), t = H.div(c); t.textContent = o.text;
    t.style.cssText = H.font(o) + 'pointer-events:auto;mix-blend-mode:normal';
    var stop = H.loop(function (dt, tm) {
      var r = H.size(el), dx, dy;
      if (m.inside) { dx = (m.x / r.width - 0.5) * 2; dy = (m.y / r.height - 0.5) * 2; }
      else if (o.auto) { dx = Math.sin(tm * 1.3); dy = Math.cos(tm * 0.9) * 0.5; } else { dx = dy = 0; }
      var a = o.amount;
      t.style.textShadow = (dx * a) + 'px ' + (dy * a) + 'px 0 rgba(255,0,60,.85),' + (-dx * a) + 'px ' + (-dy * a) + 'px 0 rgba(0,240,255,.85),' + (dy * a * 0.5) + 'px ' + (dx * a * 0.5) + 'px 0 rgba(80,255,80,.5)';
    });
    return function () { stop(); m.destroy(); c.remove(); };
  }
});

/* ===== Licht & Farbe ===== */
FX.register({
  id: 'tneon', cat: 'text', group: 'tlight', mount: 'text',
  name: ['Neon-Schild', 'Neon sign'],
  desc: ['Leuchtender Neonschriftzug mit Glühen und gelegentlichem Flackern wie eine echte Röhre.', 'Glowing neon lettering with a halo and occasional flicker like a real tube.'],
  params: P.textBasics('OPEN 24/7', 96, '#ffffff').concat([
    P.color('glow', ['Leuchtfarbe', 'Glow color'], '#ff2a6d', ['Farbe des Neonlichts.', 'Color of the neon light.']),
    P.range('intensity', ['Leuchtstärke', 'Glow strength'], 0.2, 3, 0.05, 1, ['Wie stark der Schein ist.', 'How strong the halo is.']),
    P.bool('flicker', ['Flackern', 'Flicker'], true, ['Kaputte-Röhre-Flackern ab und zu.', 'Broken-tube flicker from time to time.']),
    P.bool('outline', ['Nur Kontur', 'Outline only'], false, ['Nur die Umrisse der Buchstaben leuchten.', 'Only the outlines of the letters glow.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('ne'), i = o.intensity, g = o.glow;
    var sh = '0 0 ' + 4 * i + 'px #fff,0 0 ' + 10 * i + 'px #fff,0 0 ' + 20 * i + 'px ' + g + ',0 0 ' + 40 * i + 'px ' + g + ',0 0 ' + 80 * i + 'px ' + g + ',0 0 ' + 120 * i + 'px ' + g;
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;text-shadow:' + sh + ';' + (o.outline ? 'color:transparent;-webkit-text-stroke:2px ' + o.color + ';' : '') +
      (o.flicker ? 'animation:' + id + ' 5s infinite' : '') + '}' +
      '@keyframes ' + id + '{0%,19%,21%,23%,25%,54%,56%,100%{opacity:1;text-shadow:' + sh + '}20%,24%,55%{opacity:.55;text-shadow:none}}');
    var t = H.div(c, id); t.textContent = o.text;
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'tgradient', cat: 'text', group: 'tlight', mount: 'text',
  name: ['Farbverlauf-Text', 'Gradient text'],
  desc: ['Ein bunter Farbverlauf fließt durch die Buchstaben.', 'A colorful gradient flows through the letters.'],
  params: P.textBasics('NEON DREAMS', 96, '#ffffff').concat([
    P.text('colors', ['Farben', 'Colors'], '#ff2a6d, #f9f002, #00f0ff, #b026ff, #ff2a6d', ['Farben des Verlaufs, durch Kommas getrennt.', 'Gradient colors, separated by commas.']),
    P.range('angle', ['Winkel', 'Angle'], 0, 360, 1, 90, ['Richtung des Verlaufs in Grad.', 'Direction of the gradient in degrees.']),
    P.speed(1)
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('gr'), cols = H.list(o.colors).join(',');
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;background:linear-gradient(' + o.angle + 'deg,' + cols + ');background-size:300% 300%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:' + id + ' ' + (6 / o.speed).toFixed(2) + 's linear infinite}' +
      '@keyframes ' + id + '{0%{background-position:0% 50%}100%{background-position:300% 50%}}');
    var t = H.div(c, id); t.textContent = o.text;
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'tshine', cat: 'text', group: 'tlight', mount: 'text',
  name: ['Glanz-Streifen', 'Shine sweep'],
  desc: ['Ein heller Lichtstreifen wischt immer wieder über den Text, wie Licht auf Metall.', 'A bright streak of light sweeps over the text again and again, like light on metal.'],
  params: P.textBasics('PREMIUM', 96, '#8a8fa3').concat([
    P.color('shine', ['Glanzfarbe', 'Shine color'], '#ffffff', ['Farbe des Lichtstreifens.', 'Color of the light streak.']),
    P.range('width', ['Streifenbreite', 'Streak width'], 5, 50, 1, 18, ['Breite des Glanzes in Prozent.', 'Width of the shine in percent.']),
    P.speed(1)
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('sh'), w = o.width;
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;background:linear-gradient(110deg,' + o.color + ' ' + (50 - w) + '%,' + o.shine + ' 50%,' + o.color + ' ' + (50 + w) + '%);background-size:250% 100%;' +
      '-webkit-background-clip:text;background-clip:text;color:transparent;animation:' + id + ' ' + (3 / o.speed).toFixed(2) + 's ease-in-out infinite}' +
      '@keyframes ' + id + '{0%{background-position:130% 0}60%,100%{background-position:-30% 0}}');
    var t = H.div(c, id); t.textContent = o.text;
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'textrude', cat: 'text', group: 'tlight', mount: 'text',
  name: ['3D-Schrift', '3D lettering'],
  desc: ['Der Text bekommt eine echte Tiefe und kippt mit der Maus mit.', 'The text gets real depth and tilts along with the mouse.'],
  params: P.textBasics('3D TEXT', 110, '#f9f002').concat([
    P.color('side', ['Seitenfarbe', 'Side color'], '#ff2a6d', ['Farbe der Tiefe.', 'Color of the depth.']),
    P.range('depth', ['Tiefe', 'Depth'], 1, 30, 1, 12, ['Wie tief die Buchstaben sind.', 'How deep the letters are.']),
    P.bool('tilt', ['Mit Maus kippen', 'Tilt with mouse'], true, ['Die Schrift dreht sich zur Maus.', 'The lettering turns towards the mouse.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), m = H.mouse(el), t = H.div(c); t.textContent = o.text;
    c.style.perspective = '800px';
    t.style.cssText = H.font(o) + 'pointer-events:auto;transition:transform .15s ease-out';
    var stop = H.loop(function (dt, tm) {
      var r = H.size(el), dx = 0.4, dy = 0.4;
      if (o.tilt && m.inside) { dx = (m.x / r.width - 0.5) * 2; dy = (m.y / r.height - 0.5) * 2; }
      else if (o.tilt) { dx = Math.sin(tm * 0.8) * 0.6; dy = 0.3; }
      var sh = [];
      for (var i = 1; i <= o.depth; i++) sh.push((-dx * i) + 'px ' + (-dy * i) + 'px 0 ' + H.mix(o.side, '#000000', i / o.depth * 0.6));
      sh.push((-dx * o.depth * 1.5) + 'px ' + (-dy * o.depth * 1.5) + 'px ' + o.depth * 2 + 'px rgba(0,0,0,.6)');
      t.style.textShadow = sh.join(',');
      t.style.transform = 'rotateX(' + (-dy * 15) + 'deg) rotateY(' + (dx * 15) + 'deg)';
    });
    return function () { stop(); m.destroy(); c.remove(); };
  }
});

/* ===== Erscheinen & Tippen ===== */
FX.register({
  id: 'ttype', cat: 'text', group: 'treveal', mount: 'text',
  name: ['Schreibmaschine', 'Typewriter'],
  desc: ['Der Text wird Buchstabe für Buchstabe getippt, gelöscht und durch den nächsten ersetzt.', 'The text is typed letter by letter, deleted and replaced by the next one.'],
  params: P.textBasics('Hallo Welt.|Ich baue Websites.|Willkommen!', 56, '#e6f7ff').concat([
    P.range('tspeed', ['Tippgeschwindigkeit', 'Typing speed'], 2, 40, 1, 14, ['Buchstaben pro Sekunde.', 'Letters per second.']),
    P.range('pause', ['Pause (Sek.)', 'Pause (sec.)'], 0.3, 6, 0.1, 1.6, ['Wie lange der fertige Text stehen bleibt.', 'How long the finished text stays.']),
    P.text('cursor', ['Cursor-Zeichen', 'Cursor character'], '▋', ['Zeichen für den blinkenden Cursor. Leer = kein Cursor.', 'Character for the blinking cursor. Empty = no cursor.']),
    P.color('ccolor', ['Cursor-Farbe', 'Cursor color'], '#00f0ff', ['Farbe des Cursors.', 'Color of the cursor.']),
    P.bool('loop', ['Wiederholen', 'Loop'], true, ['Nach dem letzten Text wieder von vorn.', 'Start over after the last text.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('ty'), texts = o.text.split('|');
    H.css(c, '.' + id + '{' + H.font(o) + 'white-space:pre;pointer-events:auto}.' + id + ' b{color:' + o.ccolor + ';font-weight:inherit;animation:' + id + ' 1s steps(1) infinite;margin-left:2px}@keyframes ' + id + '{50%{opacity:0}}');
    var t = H.div(c, id), sp = document.createElement('span'), cur = document.createElement('b');
    cur.textContent = o.cursor; t.appendChild(sp); t.appendChild(cur);
    var i = 0, n = 0, del = false, timer;
    function step() {
      var full = texts[i], delay = 1000 / o.tspeed;
      if (!del) { n++; sp.textContent = full.slice(0, n); if (n >= full.length) { if (!o.loop && i === texts.length - 1) return; del = true; delay = o.pause * 1000; } }
      else { n--; sp.textContent = full.slice(0, n); delay /= 2; if (n <= 0) { del = false; i = (i + 1) % texts.length; delay = 300; } }
      timer = setTimeout(step, delay * (del ? 1 : H.rand(0.6, 1.4)));
    }
    step();
    return function () { clearTimeout(timer); c.remove(); };
  }
});

FX.register({
  id: 'tletters', cat: 'text', group: 'treveal', mount: 'text',
  name: ['Buchstaben-Auftritt', 'Letter entrance'],
  desc: ['Die Buchstaben erscheinen nacheinander mit einer Animation, zum Beispiel einfliegend oder aus der Unschärfe.', 'The letters appear one after another with an animation, for example flying in or out of a blur.'],
  params: P.textBasics('Hello Future', 88, '#ffffff').concat([
    P.select('mode', ['Art', 'Style'], [['up', ['Von unten', 'From below']], ['down', ['Von oben', 'From above']], ['blur', ['Aus Unschärfe', 'From blur']], ['scale', ['Wachsen', 'Grow']], ['rotate', ['Drehen', 'Rotate']], ['flip', ['Umklappen (3D)', 'Flip (3D)']]], 'up',
      ['Wie die Buchstaben auftauchen.', 'How the letters appear.']),
    P.range('stagger', ['Verzögerung', 'Stagger'], 0.01, 0.3, 0.01, 0.06, ['Zeitabstand zwischen den Buchstaben in Sekunden.', 'Time between letters in seconds.']),
    P.range('dur', ['Dauer', 'Duration'], 0.2, 3, 0.05, 0.8, ['Dauer der Animation eines Buchstabens.', 'Duration of one letter\'s animation.']),
    P.range('repeat', ['Wiederholen nach (Sek.)', 'Repeat after (sec.)'], 0, 15, 0.5, 4, ['0 = nur einmal abspielen.', '0 = play only once.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('le');
    var from = { up: 'transform:translateY(60%);opacity:0', down: 'transform:translateY(-60%);opacity:0', blur: 'filter:blur(14px);opacity:0;transform:scale(1.4)', scale: 'transform:scale(0);opacity:0', rotate: 'transform:rotate(-90deg) translateY(40%);opacity:0', flip: 'transform:rotateX(90deg);opacity:0' }[o.mode];
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;perspective:600px;white-space:pre}.' + id + ' span{display:inline-block;animation:' + id + ' ' + o.dur + 's cubic-bezier(.2,.8,.2,1.2) both}@keyframes ' + id + '{from{' + from + '}to{transform:none;opacity:1;filter:none}}');
    var t = H.div(c, id), timer;
    function build() {
      t.innerHTML = '';
      o.text.split('').forEach(function (ch, i) { var s = document.createElement('span'); s.textContent = ch === ' ' ? ' ' : ch; s.style.animationDelay = (i * o.stagger) + 's'; t.appendChild(s); });
      if (o.repeat > 0) timer = setTimeout(build, (o.text.length * o.stagger + o.dur + o.repeat) * 1000);
    }
    build();
    return function () { clearTimeout(timer); c.remove(); };
  }
});

FX.register({
  id: 'tdraw', cat: 'text', group: 'treveal', mount: 'text',
  name: ['Kontur zeichnen', 'Draw outline'],
  desc: ['Die Umrisse der Buchstaben werden wie mit einem Stift gezeichnet und danach gefüllt.', 'The outlines of the letters are drawn as if with a pen and then filled.'],
  params: P.textBasics('SIGNATURE', 110, '#ffffff').concat([
    P.color('stroke', ['Linienfarbe', 'Stroke color'], '#00f0ff', ['Farbe der gezeichneten Linie.', 'Color of the drawn line.']),
    P.range('sw', ['Linienstärke', 'Stroke width'], 0.5, 6, 0.1, 1.5, ['Dicke der Kontur.', 'Thickness of the outline.']),
    P.range('dur', ['Zeichendauer', 'Drawing time'], 0.5, 10, 0.1, 3, ['Sekunden, bis alles gezeichnet ist.', 'Seconds until everything is drawn.']),
    P.bool('fill', ['Danach füllen', 'Fill afterwards'], true, ['Buchstaben am Ende mit der Textfarbe füllen.', 'Fill the letters with the text color at the end.']),
    P.bool('loop', ['Wiederholen', 'Loop'], true, ['Animation endlos wiederholen.', 'Repeat the animation endlessly.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('dr'), d = o.dur;
    var it = o.loop ? 'infinite' : '1 forwards';
    H.css(c, '.' + id + '{pointer-events:auto;overflow:visible}.' + id + ' text{' + H.font(o) + 'fill:' + o.color + ';fill-opacity:0;stroke:' + o.stroke + ';stroke-width:' + o.sw + ';stroke-dasharray:1000;stroke-dashoffset:1000;' +
      'animation:' + id + ' ' + (d * (o.loop ? 1.6 : 1.2)).toFixed(2) + 's ease-in-out ' + it + ';filter:drop-shadow(0 0 6px ' + H.rgba(o.stroke, 0.6) + ')}' +
      '@keyframes ' + id + '{0%{stroke-dashoffset:1000;fill-opacity:0}' + (o.loop ? '60%' : '80%') + '{stroke-dashoffset:0;fill-opacity:0}' + (o.loop ? '75%,90%' : '100%') + '{stroke-dashoffset:0;fill-opacity:' + (o.fill ? 1 : 0) + '}' + (o.loop ? '100%{stroke-dashoffset:0;fill-opacity:0;stroke-opacity:0}' : '') + '}');
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), tx = document.createElementNS(ns, 'text');
    svg.setAttribute('class', id); tx.setAttribute('x', '50%'); tx.setAttribute('y', '50%'); tx.setAttribute('text-anchor', 'middle'); tx.setAttribute('dominant-baseline', 'central');
    tx.textContent = o.text; svg.appendChild(tx); c.appendChild(svg);
    function fit() { try { var b = tx.getBBox(); svg.setAttribute('width', b.width + 40); svg.setAttribute('height', b.height + 40); tx.setAttribute('x', (b.width + 40) / 2); tx.setAttribute('y', (b.height + 40) / 2); } catch (e) {} }
    svg.setAttribute('width', 2000); svg.setAttribute('height', o.size * 2); requestAnimationFrame(fit);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'tcounter', cat: 'text', group: 'treveal', mount: 'text',
  name: ['Zahlen-Zähler', 'Number counter'],
  desc: ['Eine Zahl zählt schnell hoch bis zum Zielwert, z. B. „1.500 zufriedene Kunden“.', 'A number counts up quickly to a target value, e.g. "1,500 happy customers".'],
  params: [
    P.range('from', ['Startwert', 'Start value'], 0, 100000, 1, 0, ['Ab dieser Zahl wird gezählt.', 'Counting starts at this number.']),
    P.range('to', ['Zielwert', 'Target value'], 0, 100000, 1, 1500, ['Bei dieser Zahl hört es auf.', 'Counting stops at this number.']),
    P.text('prefix', ['Davor', 'Prefix'], '', ['Text vor der Zahl, z. B. „€ “.', 'Text before the number, e.g. "$ ".']),
    P.text('suffix', ['Danach', 'Suffix'], '+', ['Text nach der Zahl, z. B. „ Kunden“.', 'Text after the number, e.g. " customers".']),
    P.range('dur', ['Dauer (Sek.)', 'Duration (sec.)'], 0.3, 10, 0.1, 2.5, ['Wie lange das Hochzählen dauert.', 'How long counting takes.']),
    P.select('sep', ['Tausendertrennung', 'Thousands separator'], [['.', ['Punkt (1.500)', 'Dot (1.500)']], [',', ['Komma (1,500)', 'Comma (1,500)']], [' ', ['Leerzeichen', 'Space']], ['', ['Keine', 'None']]], '.',
      ['Wie große Zahlen gegliedert werden.', 'How large numbers are grouped.']),
    P.range('repeat', ['Wiederholen nach (Sek.)', 'Repeat after (sec.)'], 0, 15, 0.5, 3, ['0 = nur einmal.', '0 = only once.'])
  ].concat(P.textBasics('', 110, '#00f0ff').slice(1)),
  run: function (el, o, H) {
    var c = H.center(el), t = H.div(c), raf, timer, stopped = false;
    t.style.cssText = H.font(o) + 'pointer-events:auto;font-variant-numeric:tabular-nums;text-shadow:0 0 20px ' + H.rgba(o.color, 0.5);
    function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, o.sep); }
    function run() {
      var t0 = performance.now();
      (function f(now) {
        if (stopped) return;
        var k = Math.min(1, (now - t0) / (o.dur * 1000)), e = 1 - Math.pow(1 - k, 3);
        t.textContent = o.prefix + fmt(o.from + (o.to - o.from) * e) + o.suffix;
        if (k < 1) raf = requestAnimationFrame(f); else if (o.repeat > 0) timer = setTimeout(run, o.repeat * 1000);
      })(t0);
    }
    run();
    return function () { stopped = true; cancelAnimationFrame(raf); clearTimeout(timer); c.remove(); };
  }
});

FX.register({
  id: 'trotate', cat: 'text', group: 'treveal', mount: 'text',
  name: ['Wechselnde Wörter', 'Rotating words'],
  desc: ['Ein fester Satzanfang, dahinter wechselt ein Wort nach dem anderen mit einer Klapp-Animation.', 'A fixed sentence start, followed by a word that changes one after another with a flip animation.'],
  params: [
    P.text('prefix', ['Fester Text', 'Fixed text'], 'Wir bauen', ['Der Teil, der stehen bleibt.', 'The part that stays.']),
    P.text('words', ['Wechselnde Wörter', 'Rotating words'], 'Websites|Apps|Shops|Träume', ['Wörter, die nacheinander erscheinen. Mit | trennen.', 'Words that appear one after another. Separate with |.']),
    P.color('wcolor', ['Wortfarbe', 'Word color'], '#ff2a6d', ['Farbe der wechselnden Wörter.', 'Color of the rotating words.']),
    P.range('pause', ['Anzeigedauer (Sek.)', 'Display time (sec.)'], 0.5, 6, 0.1, 2, ['Wie lange jedes Wort stehen bleibt.', 'How long each word stays.'])
  ].concat(P.textBasics('', 64, '#ffffff').slice(1)),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('ro'), words = o.words.split('|'), i = 0, timer;
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;white-space:pre}.' + id + ' span{display:inline-block;color:' + o.wcolor + ';text-shadow:0 0 18px ' + H.rgba(o.wcolor, 0.5) + ';perspective:400px}' +
      '.' + id + ' em{display:inline-block;font-style:normal;animation:' + id + 'i .5s cubic-bezier(.2,.8,.2,1) both}.' + id + ' em.out{animation:' + id + 'o .35s ease-in both}' +
      '@keyframes ' + id + 'i{from{transform:rotateX(-90deg) translateY(30%);opacity:0}to{transform:none;opacity:1}}@keyframes ' + id + 'o{to{transform:rotateX(90deg) translateY(-30%);opacity:0}}');
    var t = H.div(c, id); t.appendChild(document.createTextNode(o.prefix + ' '));
    var sp = document.createElement('span'), em = document.createElement('em'); sp.appendChild(em); t.appendChild(sp);
    em.textContent = words[0];
    function next() {
      em.className = 'out';
      timer = setTimeout(function () { i = (i + 1) % words.length; em.className = ''; void em.offsetWidth; em.textContent = words[i]; timer = setTimeout(next, o.pause * 1000); }, 350);
    }
    timer = setTimeout(next, o.pause * 1000);
    return function () { clearTimeout(timer); c.remove(); };
  }
});

/* ===== Bewegung & Interaktion ===== */
FX.register({
  id: 'twave', cat: 'text', group: 'tmove', mount: 'text',
  name: ['Wellen-Text', 'Wavy text'],
  desc: ['Die Buchstaben hüpfen nacheinander auf und ab, wie eine La-Ola-Welle.', 'The letters bounce up and down one after another, like a stadium wave.'],
  params: P.textBasics('Wellenreiter', 88, '#00f0ff').concat([
    P.range('amp', ['Höhe', 'Height'], 2, 80, 1, 18, ['Wie hoch die Buchstaben springen.', 'How high the letters jump.']),
    P.select('mode', ['Art', 'Style'], [['wave', ['Welle', 'Wave']], ['bounce', ['Hüpfen', 'Bounce']], ['jelly', ['Wackelpudding', 'Jelly']], ['rainbow', ['Welle + Regenbogen', 'Wave + rainbow']]], 'wave',
      ['Bewegungsart der Buchstaben.', 'Motion style of the letters.']),
    P.speed(1)
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('wv'), d = (1.6 / o.speed).toFixed(2), kf;
    if (o.mode === 'bounce') kf = '0%,100%{transform:translateY(0)}30%{transform:translateY(-' + o.amp + 'px)}50%{transform:translateY(0)}60%{transform:translateY(-' + o.amp * 0.3 + 'px)}';
    else if (o.mode === 'jelly') kf = '0%,100%{transform:scale(1,1)}25%{transform:scale(1.25,.75)}50%{transform:scale(.8,1.2) translateY(-' + o.amp * 0.5 + 'px)}75%{transform:scale(1.1,.9)}';
    else kf = '0%,100%{transform:translateY(0)}50%{transform:translateY(-' + o.amp + 'px)}';
    H.css(c, '.' + id + '{' + H.font(o) + 'pointer-events:auto;white-space:pre}.' + id + ' span{display:inline-block;animation:' + id + ' ' + d + 's ease-in-out infinite' + (o.mode === 'rainbow' ? ',' + id + 'h ' + (d * 2) + 's linear infinite' : '') + '}' +
      '@keyframes ' + id + '{' + kf + '}@keyframes ' + id + 'h{from{filter:hue-rotate(0deg)}to{filter:hue-rotate(360deg)}}');
    var t = H.div(c, id);
    o.text.split('').forEach(function (ch, i) { var s = document.createElement('span'); s.textContent = ch === ' ' ? ' ' : ch; s.style.animationDelay = (i * 0.08 / o.speed).toFixed(3) + 's'; t.appendChild(s); });
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'tmagnet', cat: 'text', group: 'tmove', mount: 'text',
  name: ['Magnet-Buchstaben', 'Magnetic letters'],
  desc: ['Die Buchstaben weichen der Maus aus oder werden von ihr angezogen und federn zurück.', 'The letters dodge the mouse or are pulled towards it, then spring back.'],
  params: P.textBasics('Fass mich an', 88, '#ffffff').concat([
    P.select('mode', ['Verhalten', 'Behavior'], [['repel', ['Ausweichen', 'Dodge']], ['attract', ['Anziehen', 'Attract']]], 'repel', ['Ob die Buchstaben fliehen oder kommen.', 'Whether the letters flee or come closer.']),
    P.range('radius', ['Reichweite', 'Range'], 30, 400, 1, 140, ['Ab welchem Abstand die Maus wirkt.', 'Distance at which the mouse has an effect.']),
    P.range('force', ['Stärke', 'Strength'], 5, 150, 1, 50, ['Wie weit die Buchstaben sich bewegen.', 'How far the letters move.']),
    P.color('hot', ['Farbe nah an der Maus', 'Color near mouse'], '#ff2a6d', ['Buchstaben färben sich so, wenn die Maus nah ist.', 'Letters take this color when the mouse is close.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), m = H.mouse(el), t = H.div(c), sp = [];
    t.style.cssText = H.font(o) + 'pointer-events:auto;white-space:pre';
    o.text.split('').forEach(function (ch) { var s = document.createElement('span'); s.textContent = ch === ' ' ? ' ' : ch; s.style.display = 'inline-block'; t.appendChild(s); sp.push({ el: s, x: 0, y: 0, vx: 0, vy: 0 }); });
    var stop = H.loop(function () {
      var r = H.size(el);
      sp.forEach(function (q) {
        var b = q.el.getBoundingClientRect(), cx = b.left + b.width / 2 - r.left - q.x, cy = b.top + b.height / 2 - r.top - q.y;
        var tx = 0, ty = 0, k = 0;
        if (m.inside) {
          var dx = cx - m.x, dy = cy - m.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (d < o.radius) { k = 1 - d / o.radius; var s = (o.mode === 'repel' ? 1 : -0.6) * k * o.force; tx = dx / d * s; ty = dy / d * s; }
        }
        q.vx += (tx - q.x) * 0.15; q.vy += (ty - q.y) * 0.15; q.vx *= 0.7; q.vy *= 0.7; q.x += q.vx; q.y += q.vy;
        q.el.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) rotate(' + (q.x * 0.3).toFixed(1) + 'deg)';
        q.el.style.color = k > 0 ? H.mix(o.color, o.hot, k) : '';
      });
    });
    return function () { stop(); m.destroy(); c.remove(); };
  }
});

FX.register({
  id: 'tparticles', cat: 'text', group: 'tmove', mount: 'text',
  name: ['Partikel-Schrift', 'Particle text'],
  desc: ['Der Text besteht aus vielen kleinen Partikeln, die vor der Maus fliehen und wechselnde Wörter bilden.', 'The text is made of many small particles that flee from the mouse and form changing words.'],
  params: [
    P.text('text', ['Wörter', 'Words'], 'CYBER|FX|STUDIO', ['Ein oder mehrere Wörter, mit | getrennt. Die Partikel formen sie nacheinander.', 'One or more words, separated by |. The particles form them one after another.']),
    P.range('size', ['Schriftgröße', 'Font size'], 40, 300, 1, 160, ['Größe der Schrift, aus der die Partikel entstehen.', 'Size of the lettering the particles are made from.']),
    P.range('gap', ['Partikelabstand', 'Particle spacing'], 2, 10, 1, 4, ['Kleiner = mehr Partikel, feiner, aber langsamer.', 'Smaller = more particles, finer but slower.']),
    P.color('c1', ['Farbe 1', 'Color 1'], '#00f0ff', ['Erste Partikelfarbe.', 'First particle color.']),
    P.color('c2', ['Farbe 2', 'Color 2'], '#ff2a6d', ['Zweite Partikelfarbe.', 'Second particle color.']),
    P.range('radius', ['Maus-Reichweite', 'Mouse range'], 20, 250, 1, 90, ['Wie weit die Maus Partikel wegschiebt.', 'How far the mouse pushes particles away.']),
    P.range('pause', ['Wortwechsel (Sek.)', 'Word change (sec.)'], 1, 10, 0.5, 3.5, ['Zeit bis zum nächsten Wort.', 'Time until the next word.']),
    P.font('Arial Black,Arial,sans-serif')
  ],
  run: function (el, o, H) {
    var s = H.canvas(el, {}), m = H.mouse(el), x = s.ctx, pts = [], words = o.text.split('|'), wi = 0, timer;
    function targets(word) {
      var oc = document.createElement('canvas'), W = Math.floor(s.w), Hh = Math.floor(s.h); oc.width = W; oc.height = Hh;
      var ox = oc.getContext('2d'), fs = o.size;
      ox.font = '900 ' + fs + 'px ' + o.font; var mw = ox.measureText(word).width;
      if (mw > W * 0.9) fs = fs * W * 0.9 / mw;
      ox.font = '900 ' + fs + 'px ' + o.font; ox.textAlign = 'center'; ox.textBaseline = 'middle'; ox.fillStyle = '#fff'; ox.fillText(word, W / 2, Hh / 2);
      var d = ox.getImageData(0, 0, W, Hh).data, out = [];
      for (var y = 0; y < Hh; y += o.gap) for (var xx = 0; xx < W; xx += o.gap) if (d[(y * W + xx) * 4 + 3] > 128) out.push([xx, y]);
      return out;
    }
    function morph() {
      var tg = targets(words[wi]);
      for (var i = 0; i < Math.max(tg.length, pts.length); i++) {
        if (!pts[i]) pts[i] = { x: Math.random() * s.w, y: Math.random() * s.h, vx: 0, vy: 0, c: H.mix(o.c1, o.c2, Math.random()) };
        var t = tg[i % Math.max(1, tg.length)] || [s.w / 2, s.h / 2];
        pts[i].tx = t[0] + (i >= tg.length ? H.rand(-2, 2) : 0); pts[i].ty = t[1];
        pts[i].dead = i >= tg.length;
      }
      pts = pts.filter(function (p, i) { return !p.dead || i < tg.length * 1.0; });
      if (words.length > 1) timer = setTimeout(function () { wi = (wi + 1) % words.length; morph(); }, o.pause * 1000);
    }
    morph(); s.onresize = function () { clearTimeout(timer); morph(); };
    var stop = H.loop(function () {
      s.clear(0);
      pts.forEach(function (p) {
        var ax = (p.tx - p.x) * 0.02, ay = (p.ty - p.y) * 0.02;
        if (m.inside) { var dx = p.x - m.x, dy = p.y - m.y, d = Math.sqrt(dx * dx + dy * dy) || 1; if (d < o.radius) { var f = (1 - d / o.radius) * 6; ax += dx / d * f; ay += dy / d * f; } }
        p.vx = (p.vx + ax) * 0.86; p.vy = (p.vy + ay) * 0.86; p.x += p.vx; p.y += p.vy;
        x.fillStyle = p.c; x.fillRect(p.x, p.y, o.gap * 0.7, o.gap * 0.7);
      });
    });
    return function () { stop(); clearTimeout(timer); m.destroy(); s.destroy(); };
  }
});
