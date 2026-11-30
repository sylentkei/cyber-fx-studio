/* Buttons & Karten */

function btnParams(label, c1, c2) {
  return [
    P.text('label', ['Beschriftung', 'Label'], label, ['Text auf dem Button.', 'Text on the button.']),
    P.color('c1', ['Hauptfarbe', 'Main color'], c1, ['Leuchtfarbe des Buttons.', 'Glow color of the button.']),
    P.color('c2', ['Zweitfarbe', 'Second color'], c2, ['Akzentfarbe für Hover und Effekte.', 'Accent color for hover and effects.']),
    P.range('fs', ['Schriftgröße', 'Font size'], 10, 48, 1, 18, ['Größe der Beschriftung.', 'Size of the label.']),
    P.range('pad', ['Innenabstand', 'Padding'], 4, 60, 1, 18, ['Wie viel Platz um den Text ist.', 'How much space is around the text.']),
    P.range('radius', ['Eckenrundung', 'Corner radius'], 0, 40, 1, 4, ['0 = eckig, groß = rund.', '0 = square, large = round.']),
    P.font('Bahnschrift,Segoe UI,Arial,sans-serif'),
    P.text('href', ['Link (optional)', 'Link (optional)'], '', ['Adresse, die beim Klick geöffnet wird. Leer = kein Link.', 'Address opened on click. Empty = no link.'])
  ];
}

FX.register({
  id: 'bneon', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Neon-Button', 'Neon button'],
  desc: ['Ein leuchtender Rahmen, der beim Hovern komplett aufleuchtet und sich füllt.', 'A glowing outline that lights up fully and fills on hover.'],
  params: btnParams('JETZT STARTEN', '#00f0ff', '#05050c'),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bn');
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;display:inline-block;text-decoration:none;font:700 ' + o.fs + 'px ' + o.font + ';letter-spacing:3px;padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;border-radius:' + o.radius + 'px;' +
      'color:' + o.c1 + ';background:transparent;border:2px solid ' + o.c1 + ';box-shadow:0 0 8px ' + H.rgba(o.c1, 0.5) + ',inset 0 0 8px ' + H.rgba(o.c1, 0.3) + ';text-shadow:0 0 6px ' + H.rgba(o.c1, 0.8) + ';transition:all .25s}' +
      '.' + id + ':hover{background:' + o.c1 + ';color:' + o.c2 + ';text-shadow:none;box-shadow:0 0 20px ' + o.c1 + ',0 0 60px ' + H.rgba(o.c1, 0.6) + ',0 0 120px ' + H.rgba(o.c1, 0.4) + '}' +
      '.' + id + ':active{transform:scale(.96)}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; if (o.href) b.href = o.href; c.appendChild(b);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'bglitch', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Glitch-Button', 'Glitch button'],
  desc: ['Ein abgeschrägter Cyber-Button, der beim Hovern glitcht und zerspringt.', 'A clipped-corner cyber button that glitches and breaks up on hover.'],
  params: btnParams('ENTER_', '#f9f002', '#ff2a6d'),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bg'), cut = Math.max(8, o.pad);
    var shape = 'polygon(0 0,calc(100% - ' + cut + 'px) 0,100% ' + cut + 'px,100% 100%,' + cut + 'px 100%,0 calc(100% - ' + cut + 'px))';
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;position:relative;display:inline-block;text-decoration:none;border:0;font:800 ' + o.fs + 'px ' + o.font + ';letter-spacing:2px;padding:' + o.pad + 'px ' + o.pad * 2.5 + 'px;' +
      'color:#000;background:' + o.c1 + ';clip-path:' + shape + ';transition:background .2s}' +
      '.' + id + '::after{content:attr(data-t);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:' + o.c2 + ';color:#fff;clip-path:inset(50% 0 50% 0);text-shadow:-2px 0 #00f0ff,2px 0 #000}' +
      '.' + id + ':hover::after{animation:' + id + ' .9s steps(1) infinite}' +
      '@keyframes ' + id + '{0%{clip-path:inset(10% 0 70% 0);transform:translate(-6px,0)}15%{clip-path:inset(60% 0 15% 0);transform:translate(5px,0)}30%{clip-path:inset(35% 0 40% 0);transform:translate(-3px,0)}45%{clip-path:inset(85% 0 2% 0);transform:translate(6px,0)}60%{clip-path:inset(5% 0 80% 0);transform:translate(-5px,0)}75%{clip-path:inset(45% 0 30% 0);transform:translate(3px,0)}90%,100%{clip-path:inset(50% 0 50% 0);transform:none}}' +
      '.' + id + ':active{transform:translate(2px,2px)}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; b.setAttribute('data-t', o.label); if (o.href) b.href = o.href; c.appendChild(b);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'bshine', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Glanz-Button', 'Shine button'],
  desc: ['Ein Button mit Farbverlauf, über den beim Hovern ein Lichtreflex huscht.', 'A gradient button that a light reflection sweeps across on hover.'],
  params: btnParams('Mehr erfahren', '#b026ff', '#ff2a6d'),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bs');
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;position:relative;overflow:hidden;display:inline-block;text-decoration:none;border:0;font:700 ' + o.fs + 'px ' + o.font + ';padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;border-radius:' + o.radius + 'px;' +
      'color:#fff;background:linear-gradient(135deg,' + o.c1 + ',' + o.c2 + ');box-shadow:0 8px 30px ' + H.rgba(o.c1, 0.45) + ';transition:transform .2s,box-shadow .2s}' +
      '.' + id + '::before{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg)}' +
      '.' + id + ':hover{transform:translateY(-2px);box-shadow:0 14px 40px ' + H.rgba(o.c2, 0.55) + '}.' + id + ':hover::before{animation:' + id + ' .8s ease}' +
      '@keyframes ' + id + '{to{left:125%}}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; if (o.href) b.href = o.href; c.appendChild(b);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'bripple', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Wellen-Button', 'Ripple button'],
  desc: ['Beim Klick breitet sich vom Klickpunkt eine Welle über den Button aus.', 'On click, a ripple spreads across the button from the click point.'],
  params: btnParams('Klick mich', '#00f0ff', '#ffffff'),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('br');
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;position:relative;overflow:hidden;display:inline-block;text-decoration:none;border:0;font:700 ' + o.fs + 'px ' + o.font + ';padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;border-radius:' + o.radius + 'px;' +
      'color:#05050c;background:' + o.c1 + ';box-shadow:0 0 20px ' + H.rgba(o.c1, 0.4) + '}' +
      '.' + id + ' i{position:absolute;border-radius:50%;background:' + H.rgba(o.c2, 0.6) + ';transform:scale(0);animation:' + id + ' .6s linear;pointer-events:none}' +
      '@keyframes ' + id + '{to{transform:scale(4);opacity:0}}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; if (o.href) b.href = o.href; c.appendChild(b);
    b.addEventListener('pointerdown', function (e) {
      var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), i = document.createElement('i');
      i.style.width = i.style.height = d + 'px'; i.style.left = (e.clientX - r.left - d / 2) + 'px'; i.style.top = (e.clientY - r.top - d / 2) + 'px';
      b.appendChild(i); setTimeout(function () { i.remove(); }, 650);
    });
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'bmagnet', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Magnet-Button', 'Magnetic button'],
  desc: ['Der Button wird von der Maus angezogen, wenn sie in die Nähe kommt.', 'The button is pulled towards the mouse when it comes close.'],
  params: btnParams('Hol mich', '#ff2a6d', '#ffffff').concat([
    P.range('strength', ['Anziehung', 'Pull'], 0.1, 1, 0.01, 0.4, ['Wie stark der Button der Maus folgt.', 'How strongly the button follows the mouse.']),
    P.range('reach', ['Reichweite', 'Reach'], 20, 300, 5, 120, ['Ab welchem Abstand er reagiert.', 'Distance at which it reacts.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bm'), m = H.mouse(el), tx = 0, ty = 0;
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;display:inline-block;text-decoration:none;border:0;font:700 ' + o.fs + 'px ' + o.font + ';padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;border-radius:' + Math.max(o.radius, 30) + 'px;' +
      'color:' + o.c2 + ';background:' + o.c1 + ';box-shadow:0 0 30px ' + H.rgba(o.c1, 0.5) + '}.' + id + ' span{display:inline-block}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; if (o.href) b.href = o.href;
    var sp = document.createElement('span'); sp.textContent = o.label; b.appendChild(sp); c.appendChild(b);
    var stop = H.loop(function () {
      var r = b.getBoundingClientRect(), er = H.size(el);
      var cx = r.left + r.width / 2 - er.left - tx, cy = r.top + r.height / 2 - er.top - ty, gx = 0, gy = 0;
      if (m.inside) { var dx = m.x - cx, dy = m.y - cy, d = Math.hypot(dx, dy), lim = Math.max(r.width, r.height) / 2 + o.reach; if (d < lim) { gx = dx * o.strength; gy = dy * o.strength; } }
      tx += (gx - tx) * 0.15; ty += (gy - ty) * 0.15;
      b.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px)';
      sp.style.transform = 'translate(' + (tx * 0.3).toFixed(1) + 'px,' + (ty * 0.3).toFixed(1) + 'px)';
    });
    return function () { stop(); m.destroy(); c.remove(); };
  }
});

FX.register({
  id: 'bborder', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Laufender Rahmen', 'Running border'],
  desc: ['Ein leuchtender Lichtstreifen läuft ununterbrochen um den Rand des Buttons.', 'A glowing streak of light runs continuously around the edge of the button.'],
  params: btnParams('Download', '#00f0ff', '#ff2a6d').concat([
    P.color('fill', ['Füllfarbe', 'Fill color'], '#0b0b16', ['Hintergrund im Button.', 'Background inside the button.']),
    P.range('bw', ['Rahmenbreite', 'Border width'], 1, 8, 0.5, 2, ['Dicke des Rahmens.', 'Thickness of the border.']),
    P.speed(1)
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bb');
    H.css(c, '@property --' + id + '{syntax:"<angle>";inherits:false;initial-value:0deg}' +
      '.' + id + '{pointer-events:auto;cursor:pointer;display:inline-block;text-decoration:none;font:700 ' + o.fs + 'px ' + o.font + ';letter-spacing:1px;padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;border-radius:' + o.radius + 'px;color:#fff;' +
      'border:' + o.bw + 'px solid transparent;background:linear-gradient(' + o.fill + ',' + o.fill + ') padding-box,conic-gradient(from var(--' + id + '),transparent 0 60%,' + o.c1 + ' 75%,' + o.c2 + ' 90%,transparent) border-box;' +
      'animation:' + id + ' ' + (3 / o.speed).toFixed(2) + 's linear infinite;transition:box-shadow .2s}' +
      '.' + id + ':hover{box-shadow:0 0 25px ' + H.rgba(o.c1, 0.5) + '}' +
      '@keyframes ' + id + '{to{--' + id + ':360deg}}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; if (o.href) b.href = o.href; c.appendChild(b);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'bconfetti', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Konfetti-Button', 'Confetti button'],
  desc: ['Ein Klick auf den Button lässt Konfetti in alle Richtungen fliegen. Toll für „Absenden“ oder „Kaufen“.', 'Clicking the button sends confetti flying in all directions. Great for "Submit" or "Buy".'],
  params: btnParams('Feiern!', '#ff2a6d', '#ffffff').concat([
    P.text('colors', ['Konfetti-Farben', 'Confetti colors'], '#ff2a6d, #00f0ff, #f9f002, #b026ff, #3dff8b', ['Farben, durch Kommas getrennt.', 'Colors, separated by commas.']),
    P.range('count', ['Konfetti-Menge', 'Confetti amount'], 10, 300, 1, 80, ['Schnipsel pro Klick.', 'Pieces per click.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bc'), s = H.canvas(el, { z: 3 }), x = s.ctx, p = [], cols = H.list(o.colors);
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;display:inline-block;text-decoration:none;border:0;font:800 ' + o.fs + 'px ' + o.font + ';padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;border-radius:' + o.radius + 'px;' +
      'color:' + o.c2 + ';background:' + o.c1 + ';box-shadow:0 6px 0 ' + H.mix(o.c1, '#000000', 0.4) + ';transition:transform .1s,box-shadow .1s}' +
      '.' + id + ':active{transform:translateY(4px);box-shadow:0 2px 0 ' + H.mix(o.c1, '#000000', 0.4) + '}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; if (o.href) b.href = o.href; c.appendChild(b);
    b.addEventListener('click', function () {
      var r = b.getBoundingClientRect(), er = H.size(el), cx = r.left + r.width / 2 - er.left, cy = r.top + r.height / 2 - er.top;
      for (var i = 0; i < o.count; i++) { var a = -Math.PI / 2 + H.rand(-1.3, 1.3), v = H.rand(250, 650); p.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: H.rand(-10, 10), c: H.pick(cols), w: H.rand(5, 10), l: 2.5 }); }
    });
    var stop = H.loop(function (dt) {
      s.clear(0);
      p = p.filter(function (q) {
        q.vx *= 0.98; q.vy = q.vy * 0.98 + 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; q.l -= dt;
        x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.scale(1, Math.cos(q.r * 2)); x.globalAlpha = Math.min(1, q.l); x.fillStyle = q.c; x.fillRect(-q.w / 2, -q.w / 4, q.w, q.w / 2); x.restore();
        return q.l > 0 && q.y < s.h + 20;
      });
    });
    return function () { stop(); s.destroy(); c.remove(); };
  }
});

FX.register({
  id: 'bcyber', cat: 'ui', group: 'buttons', mount: 'button',
  name: ['Cyber-Scan-Button', 'Cyber scan button'],
  desc: ['Ein technischer Button mit Eckmarkierungen. Beim Hovern läuft ein Scan-Balken durch.', 'A technical button with corner brackets. On hover a scan bar runs through it.'],
  params: btnParams('INITIALISIEREN', '#3dff8b', '#00f0ff'),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('bx'), k = Math.max(8, o.pad * 0.7);
    H.css(c, '.' + id + '{pointer-events:auto;cursor:pointer;position:relative;overflow:hidden;display:inline-block;text-decoration:none;border:1px solid ' + H.rgba(o.c1, 0.35) + ';font:600 ' + o.fs + 'px Consolas,monospace;letter-spacing:3px;padding:' + o.pad + 'px ' + o.pad * 2.2 + 'px;' +
      'color:' + o.c1 + ';background:' + H.rgba(o.c1, 0.06) + ';transition:color .2s,background .2s;border-radius:' + o.radius + 'px;' +
      'background-image:linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + '),linear-gradient(' + o.c1 + ',' + o.c1 + ');' +
      'background-repeat:no-repeat;background-size:' + k + 'px 2px,2px ' + k + 'px,' + k + 'px 2px,2px ' + k + 'px,' + k + 'px 2px,2px ' + k + 'px,' + k + 'px 2px,2px ' + k + 'px;' +
      'background-position:0 0,0 0,100% 0,100% 0,0 100%,0 100%,100% 100%,100% 100%}' +
      '.' + id + '::after{content:"";position:absolute;top:0;bottom:0;left:-30%;width:20%;background:linear-gradient(90deg,transparent,' + H.rgba(o.c2, 0.5) + ',transparent);opacity:0}' +
      '.' + id + ':hover{color:#fff;text-shadow:0 0 8px ' + o.c2 + ';background-color:' + H.rgba(o.c1, 0.15) + '}.' + id + ':hover::after{opacity:1;animation:' + id + ' 1.2s linear infinite}' +
      '@keyframes ' + id + '{to{left:120%}}');
    var b = document.createElement(o.href ? 'a' : 'button'); b.className = id; b.textContent = o.label; if (o.href) b.href = o.href; c.appendChild(b);
    return function () { c.remove(); };
  }
});

/* ===== Karten ===== */
function cardParams(title, text) {
  return [
    P.text('title', ['Titel', 'Title'], title, ['Überschrift der Karte.', 'Heading of the card.']),
    P.text('body', ['Text', 'Text'], text, ['Beschreibungstext der Karte.', 'Description text of the card.']),
    P.color('c1', ['Akzentfarbe', 'Accent color'], '#00f0ff', ['Leuchtfarbe der Karte.', 'Glow color of the card.']),
    P.color('c2', ['Zweitfarbe', 'Second color'], '#ff2a6d', ['Zweite Akzentfarbe.', 'Second accent color.']),
    P.color('card', ['Kartenfarbe', 'Card color'], '#0e0e1c', ['Hintergrund der Karte.', 'Background of the card.']),
    P.range('w', ['Breite', 'Width'], 180, 600, 5, 320, ['Breite der Karte in Pixeln.', 'Width of the card in pixels.']),
    P.range('radius', ['Eckenrundung', 'Corner radius'], 0, 40, 1, 14, ['Wie rund die Ecken sind.', 'How round the corners are.'])
  ];
}

FX.register({
  id: 'ktilt', cat: 'ui', group: 'cards', mount: 'button',
  name: ['3D-Kippkarte', '3D tilt card'],
  desc: ['Eine Karte, die sich mit der Maus räumlich neigt und dabei einen Lichtreflex zeigt.', 'A card that tilts in 3D with the mouse and shows a light reflection.'],
  params: cardParams('NEON CORE', 'Bewege die Maus über die Karte.').concat([
    P.range('max', ['Max. Neigung', 'Max tilt'], 2, 40, 1, 15, ['Maximaler Kippwinkel in Grad.', 'Maximum tilt angle in degrees.']),
    P.bool('glare', ['Lichtreflex', 'Glare'], true, ['Glänzender Reflex, der mitwandert.', 'Shiny reflection that moves along.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('kt');
    c.style.perspective = '900px';
    H.css(c, '.' + id + '{pointer-events:auto;position:relative;width:' + o.w + 'px;aspect-ratio:3/4;border-radius:' + o.radius + 'px;overflow:hidden;background:linear-gradient(160deg,' + H.mix(o.card, o.c1, 0.15) + ',' + o.card + ' 50%,' + H.mix(o.card, o.c2, 0.2) + ');' +
      'border:1px solid ' + H.rgba(o.c1, 0.4) + ';box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 30px ' + H.rgba(o.c1, 0.2) + ';transform-style:preserve-3d;transition:transform .1s ease-out;display:flex;flex-direction:column;justify-content:flex-end;padding:24px;box-sizing:border-box;text-align:left;font-family:Bahnschrift,Segoe UI,sans-serif}' +
      '.' + id + ' h3{margin:0 0 8px;color:' + o.c1 + ';font-size:' + o.w * 0.09 + 'px;letter-spacing:2px;transform:translateZ(40px);text-shadow:0 0 12px ' + H.rgba(o.c1, 0.6) + '}' +
      '.' + id + ' p{margin:0;color:#c8cbe0;font-size:' + Math.max(12, o.w * 0.045) + 'px;transform:translateZ(25px)}' +
      '.' + id + ' .g{position:absolute;inset:0;pointer-events:none;mix-blend-mode:overlay;opacity:0;transition:opacity .2s}' +
      '.' + id + ':hover .g{opacity:1}' +
      '.' + id + ' .o{position:absolute;top:24px;left:24px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle at 30% 30%,' + o.c2 + ',' + H.rgba(o.c2, 0) + ' 70%);transform:translateZ(60px)}');
    var k = H.div(c, id); k.innerHTML = '<div class="o"></div><h3>' + H.esc(o.title) + '</h3><p>' + H.esc(o.body) + '</p>' + (o.glare ? '<div class="g"></div>' : '');
    var g = k.querySelector('.g');
    function mv(e) {
      var r = k.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      k.style.transform = 'rotateY(' + ((px - 0.5) * 2 * o.max) + 'deg) rotateX(' + (-(py - 0.5) * 2 * o.max) + 'deg)';
      if (g) g.style.background = 'radial-gradient(circle at ' + px * 100 + '% ' + py * 100 + '%,rgba(255,255,255,.55),transparent 55%)';
    }
    function lv() { k.style.transition = 'transform .5s ease'; k.style.transform = ''; setTimeout(function () { k.style.transition = ''; }, 500); }
    k.addEventListener('pointermove', mv); k.addEventListener('pointerleave', lv);
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'kspot', cat: 'ui', group: 'cards', mount: 'button',
  name: ['Spotlight-Karte', 'Spotlight card'],
  desc: ['Ein Lichtkegel folgt der Maus über die Karte und lässt den Rand aufleuchten.', 'A spotlight follows the mouse across the card and makes the border light up.'],
  params: cardParams('Feature', 'Fahr mit der Maus über mich, der Rand leuchtet dort, wo du bist.'),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('ks');
    H.css(c, '.' + id + '{pointer-events:auto;position:relative;width:' + o.w + 'px;padding:28px;box-sizing:border-box;border-radius:' + o.radius + 'px;background:' + o.card + ';text-align:left;font-family:Bahnschrift,Segoe UI,sans-serif;overflow:hidden;--x:50%;--y:50%}' +
      '.' + id + '::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:radial-gradient(260px circle at var(--x) var(--y),' + o.c1 + ',' + H.rgba(o.c2, 0.6) + ' 40%,rgba(255,255,255,.08) 70%);' +
      '-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}' +
      '.' + id + '::after{content:"";position:absolute;inset:0;background:radial-gradient(300px circle at var(--x) var(--y),' + H.rgba(o.c1, 0.12) + ',transparent 60%);pointer-events:none}' +
      '.' + id + ' h3{margin:0 0 10px;color:#fff;font-size:22px}.' + id + ' p{margin:0;color:#a9adc6;font-size:15px;line-height:1.5}');
    var k = H.div(c, id); k.innerHTML = '<h3>' + H.esc(o.title) + '</h3><p>' + H.esc(o.body) + '</p>';
    k.addEventListener('pointermove', function (e) { var r = k.getBoundingClientRect(); k.style.setProperty('--x', (e.clientX - r.left) + 'px'); k.style.setProperty('--y', (e.clientY - r.top) + 'px'); });
    return function () { c.remove(); };
  }
});

FX.register({
  id: 'kflip', cat: 'ui', group: 'cards', mount: 'button',
  name: ['Wendekarte', 'Flip card'],
  desc: ['Beim Hovern dreht sich die Karte um und zeigt ihre Rückseite.', 'On hover the card flips over and shows its back side.'],
  params: cardParams('Vorderseite', 'Hier steht die Rückseite mit mehr Infos.').concat([
    P.text('back', ['Rückseiten-Titel', 'Back title'], 'Rückseite', ['Überschrift auf der Rückseite.', 'Heading on the back.'])
  ]),
  run: function (el, o, H) {
    var c = H.center(el), id = H.uid('kf');
    H.css(c, '.' + id + '{pointer-events:auto;width:' + o.w + 'px;aspect-ratio:4/3;perspective:1000px;font-family:Bahnschrift,Segoe UI,sans-serif}' +
      '.' + id + ' .in{position:relative;width:100%;height:100%;transition:transform .7s cubic-bezier(.3,1.4,.5,1);transform-style:preserve-3d}' +
      '.' + id + ':hover .in{transform:rotateY(180deg)}' +
      '.' + id + ' .f,.' + id + ' .b{position:absolute;inset:0;backface-visibility:hidden;border-radius:' + o.radius + 'px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-sizing:border-box}' +
      '.' + id + ' .f{background:linear-gradient(135deg,' + o.c1 + ',' + o.c2 + ');color:#05050c;font-size:' + o.w * 0.08 + 'px;font-weight:800}' +
      '.' + id + ' .b{background:' + o.card + ';border:1px solid ' + o.c1 + ';color:#ddd;transform:rotateY(180deg);box-shadow:0 0 30px ' + H.rgba(o.c1, 0.3) + '}' +
      '.' + id + ' .b h3{margin:0 0 8px;color:' + o.c1 + '}.' + id + ' .b p{margin:0;text-align:center}');
    var k = H.div(c, id);
    k.innerHTML = '<div class="in"><div class="f">' + H.esc(o.title) + '</div><div class="b"><h3>' + H.esc(o.back) + '</h3><p>' + H.esc(o.body) + '</p></div></div>';
    return function () { c.remove(); };
  }
});
