/* Cyber FX Studio – Kern
 * FXH(): Hilfsfunktionen, die jeder Effekt bekommt. Diese Funktion wird beim
 * Export unverändert mit in den Code geschrieben, deshalb darf sie nichts von
 * außerhalb benutzen.
 */
function FXH() {
  var H = {};
  H.rand = function (a, b) { return a + Math.random() * (b - a); };
  H.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  H.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  H.lerp = function (a, b, t) { return a + (b - a) * t; };
  H.rgb = function (hex) {
    hex = String(hex || '#000').replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(hex.slice(0, 6), 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  H.rgba = function (hex, a) { var c = H.rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
  H.mix = function (h1, h2, t) {
    var a = H.rgb(h1), b = H.rgb(h2);
    return 'rgb(' + Math.round(H.lerp(a[0], b[0], t)) + ',' + Math.round(H.lerp(a[1], b[1], t)) + ',' + Math.round(H.lerp(a[2], b[2], t)) + ')';
  };
  H.list = function (s) { return String(s || '').split(/[,|]/).map(function (x) { return x.trim(); }).filter(Boolean); };
  H.uid = function (p) { return (p || 'fx') + Math.random().toString(36).slice(2, 8); };
  H.isBody = function (el) { return el === document.body || el === document.documentElement; };
  H.prep = function (el) {
    if (!H.isBody(el) && getComputedStyle(el).position === 'static') el.style.position = 'relative';
  };
  H.size = function (el) {
    if (H.isBody(el)) return { left: 0, top: 0, width: innerWidth, height: innerHeight };
    return el.getBoundingClientRect();
  };
  H.bag = function () {
    var a = [];
    return {
      add: function (f) { a.push(f); return f; },
      done: function () { a.reverse().forEach(function (f) { try { f(); } catch (e) {} }); a = []; }
    };
  };
  /* Canvas, das sich an die Größe des Containers anpasst */
  H.canvas = function (el, opt) {
    opt = opt || {};
    var body = H.isBody(el);
    var c = document.createElement('canvas');
    c.style.cssText = 'position:' + (body ? 'fixed' : 'absolute') + ';left:0;top:0;width:100%;height:100%;pointer-events:none;display:block;z-index:' + (opt.z != null ? opt.z : (body ? -1 : 0));
    if (opt.bg) c.style.background = H.rgba(opt.bg, opt.ba == null ? 1 : opt.ba);
    if (opt.blend) c.style.mixBlendMode = opt.blend;
    H.prep(el);
    el.appendChild(c);
    var ctx = c.getContext('2d');
    var s = { c: c, ctx: ctx, w: 1, h: 1, dpr: 1, onresize: null };
    var scale = opt.scale || 1;
    function rs() {
      var r = H.size(el);
      var d = Math.min(window.devicePixelRatio || 1, 2) * scale;
      s.dpr = d; s.w = Math.max(1, r.width); s.h = Math.max(1, r.height);
      c.width = Math.max(1, Math.round(s.w * d)); c.height = Math.max(1, Math.round(s.h * d));
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (s.onresize) s.onresize(s.w, s.h);
    }
    rs();
    var ro = null;
    if (body) addEventListener('resize', rs);
    else { ro = new ResizeObserver(rs); ro.observe(el); }
    /* trail: 0 = jedes Bild löschen, 0.9 = lange Spuren */
    s.clear = function (trail) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (trail > 0) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0,0,0,' + (1 - trail) + ')';
        ctx.fillRect(0, 0, c.width, c.height);
      } else ctx.clearRect(0, 0, c.width, c.height);
      ctx.restore();
    };
    s.destroy = function () { if (ro) ro.disconnect(); else removeEventListener('resize', rs); c.remove(); };
    return s;
  };
  /* Animationsschleife: fn(dt in Sekunden, Zeit in Sekunden) */
  H.loop = function (fn) {
    var id, last = performance.now(), t0 = last, stop = false;
    function f(now) {
      if (stop) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      fn(dt, (now - t0) / 1000);
      id = requestAnimationFrame(f);
    }
    id = requestAnimationFrame(f);
    return function () { stop = true; cancelAnimationFrame(id); };
  };
  /* Mausposition relativ zum Container */
  H.mouse = function (el) {
    var m = { x: -9999, y: -9999, px: -9999, py: -9999, vx: 0, vy: 0, inside: false, down: false, cb: { move: [], click: [] } };
    function pos(e) { var r = H.size(el); return [e.clientX - r.left, e.clientY - r.top, r]; }
    function inside(p) { return p[0] >= 0 && p[1] >= 0 && p[0] <= p[2].width && p[1] <= p[2].height; }
    function mv(e) {
      var p = pos(e);
      m.px = m.x; m.py = m.y; m.x = p[0]; m.y = p[1];
      m.vx = m.px > -9000 ? m.x - m.px : 0; m.vy = m.py > -9000 ? m.y - m.py : 0;
      m.inside = inside(p);
      m.cb.move.forEach(function (f) { f(m); });
    }
    function dn(e) { var p = pos(e); m.down = true; if (inside(p)) m.cb.click.forEach(function (f) { f(p[0], p[1], e); }); }
    function up() { m.down = false; }
    function lv() { m.inside = false; m.x = m.y = -9999; }
    addEventListener('pointermove', mv);
    addEventListener('pointerdown', dn);
    addEventListener('pointerup', up);
    document.documentElement.addEventListener('mouseleave', lv);
    m.on = function (t, f) { m.cb[t].push(f); };
    m.destroy = function () {
      removeEventListener('pointermove', mv); removeEventListener('pointerdown', dn); removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('mouseleave', lv);
    };
    return m;
  };
  H.css = function (el, txt) { var s = document.createElement('style'); s.textContent = txt; el.appendChild(s); return s; };
  H.div = function (el, cls, html) {
    var d = document.createElement('div'); if (cls) d.className = cls; if (html != null) d.innerHTML = html; el.appendChild(d); return d;
  };
  H.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* Schrift-CSS aus den Standard-Textparametern */
  H.font = function (o) {
    return 'font-family:' + (o.font || 'Segoe UI,sans-serif') + ';font-size:' + (o.size || 64) + 'px;font-weight:' + (o.weight || 800) +
      ';letter-spacing:' + (o.spacing || 0) + 'px;color:' + (o.color || '#fff') + ';line-height:1.1;';
  };
  /* Container für Text und Buttons: zentriert */
  H.center = function (el) {
    H.prep(el);
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none;';
    el.appendChild(d);
    return d;
  };
  /* Perlin-Rauschen 3D, Wertebereich ungefähr -1 bis 1 */
  H.noise = (function () {
    var p = new Uint8Array(512), i, j, t;
    for (i = 0; i < 256; i++) p[i] = i;
    for (i = 255; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = p[i]; p[i] = p[j]; p[j] = t; }
    for (i = 0; i < 256; i++) p[i + 256] = p[i];
    function fd(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
    function lp(a, b, t) { return a + (b - a) * t; }
    function gr(h, x, y, z) { h &= 15; var u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
    return function (x, y, z) {
      z = z || 0;
      var X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
      x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
      var u = fd(x), v = fd(y), w = fd(z);
      var A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
      return lp(lp(lp(gr(p[AA], x, y, z), gr(p[BA], x - 1, y, z), u), lp(gr(p[AB], x, y - 1, z), gr(p[BB], x - 1, y - 1, z), u), v),
        lp(lp(gr(p[AA + 1], x, y, z - 1), gr(p[BA + 1], x - 1, y, z - 1), u), lp(gr(p[AB + 1], x, y - 1, z - 1), gr(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
    };
  })();
  return H;
}

/* ---------- Effekt-Register ---------- */
var FX = { list: [], byId: {} };

/* Bereiche (links in der Seitenleiste) und ihre Untergruppen */
FX.cats = [
  { id: 'bg', icon: '▦', name: ['Hintergründe', 'Backgrounds'], desc: ['Animierte Flächen hinter dem Inhalt einer Seite.', 'Animated surfaces behind the content of a page.'],
    groups: [
      ['particles', 'Partikel', 'Particles'], ['space', 'Weltraum', 'Space'], ['nature', 'Natur & Wetter', 'Nature & weather'],
      ['cyber', 'Retro & Cyber', 'Retro & cyber'], ['abstract', 'Abstrakt & Farbe', 'Abstract & color'], ['party', 'Feier & Events', 'Party & events']
    ] },
  { id: 'text', icon: 'Aa', name: ['Text-Effekte', 'Text effects'], desc: ['Überschriften und Schriftzüge, die sich bewegen oder leuchten.', 'Headlines and lettering that move or glow.'],
    groups: [
      ['tcyber', 'Glitch & Cyber', 'Glitch & cyber'], ['tlight', 'Licht & Farbe', 'Light & color'], ['treveal', 'Erscheinen & Tippen', 'Reveal & typing'],
      ['tmove', 'Bewegung & Interaktion', 'Motion & interaction']
    ] },
  { id: 'cursor', icon: '➤', name: ['Maus & Cursor', 'Mouse & cursor'], desc: ['Effekte, die der Maus folgen oder auf Klicks reagieren.', 'Effects that follow the mouse or react to clicks.'],
    groups: [['trail', 'Spuren', 'Trails'], ['click', 'Klick-Effekte', 'Click effects'], ['follow', 'Zeiger & Licht', 'Pointer & light']] },
  { id: 'ui', icon: '◫', name: ['Buttons & Karten', 'Buttons & cards'], desc: ['Bedienelemente mit Hover- und Klick-Animation.', 'Controls with hover and click animation.'],
    groups: [['buttons', 'Buttons', 'Buttons'], ['cards', 'Karten', 'Cards']] },
  { id: 'overlay', icon: '▤', name: ['Overlays & Filter', 'Overlays & filters'], desc: ['Ebenen über der ganzen Seite, z. B. Röhrenbildschirm-Look.', 'Layers over the whole page, e.g. a CRT screen look.'],
    groups: [['screen', 'Bildschirm-Look', 'Screen look'], ['mood', 'Stimmung', 'Mood']] }
];

FX.register = function (def) {
  def.params = def.params || [];
  FX.list.push(def);
  FX.byId[def.id] = def;
};

FX.defaults = function (def) {
  var o = {};
  def.params.forEach(function (p) { o[p.k] = p.def; });
  return o;
};

/* Kurzschreibweisen für Parameter: l = [Deutsch, Englisch], h = Hover-Hilfe [Deutsch, Englisch] */
var P = {
  range: function (k, l, min, max, step, def, h) { return { k: k, type: 'range', l: l, min: min, max: max, step: step, def: def, h: h }; },
  color: function (k, l, def, h) { return { k: k, type: 'color', l: l, def: def, h: h }; },
  bool: function (k, l, def, h) { return { k: k, type: 'bool', l: l, def: def, h: h }; },
  text: function (k, l, def, h) { return { k: k, type: 'text', l: l, def: def, h: h }; },
  select: function (k, l, opts, def, h) { return { k: k, type: 'select', l: l, opts: opts, def: def, h: h }; },
  /* oft gebrauchte Parameter */
  bg: function (def, ba) {
    return [
      P.color('bg', ['Hintergrundfarbe', 'Background color'], def || '#05050c', ['Farbe hinter dem Effekt.', 'Color behind the effect.']),
      P.range('ba', ['Hintergrund-Deckkraft', 'Background opacity'], 0, 1, 0.01, ba == null ? 1 : ba,
        ['0 = durchsichtig, dann sieht man die Seite dahinter.', '0 = transparent, the page behind shows through.'])
    ];
  },
  speed: function (def) {
    return P.range('speed', ['Geschwindigkeit', 'Speed'], 0.05, 4, 0.05, def || 1, ['Wie schnell sich alles bewegt. 1 = normal.', 'How fast everything moves. 1 = normal.']);
  },
  count: function (def, max, min) {
    return P.range('count', ['Anzahl', 'Count'], min || 5, max || 400, 1, def,
      ['Wie viele Teilchen gleichzeitig zu sehen sind. Viele Teilchen brauchen mehr Rechenleistung.', 'How many particles are visible at once. More particles need more computing power.']);
  },
  trail: function (def) {
    return P.range('trail', ['Nachleuchten', 'Afterglow'], 0, 0.97, 0.01, def || 0,
      ['Wie lange Bewegungen eine Spur hinterlassen. 0 = keine Spur.', 'How long movement leaves a trail. 0 = no trail.']);
  },
  font: function (def) {
    return P.select('font', ['Schriftart', 'Font'], [
      ['Bahnschrift,Segoe UI,Arial,sans-serif', ['Bahnschrift (technisch)', 'Bahnschrift (technical)']],
      ['Segoe UI,Roboto,Helvetica,Arial,sans-serif', ['Segoe UI (modern)', 'Segoe UI (modern)']],
      ['Consolas,Cascadia Code,Menlo,monospace', ['Consolas (Code)', 'Consolas (code)']],
      ['Courier New,Courier,monospace', ['Courier (Schreibmaschine)', 'Courier (typewriter)']],
      ['Impact,Haettenschweiler,Arial Narrow Bold,sans-serif', ['Impact (fett)', 'Impact (bold)']],
      ['Arial Black,Arial,sans-serif', ['Arial Black', 'Arial Black']],
      ['Georgia,Times New Roman,serif', ['Georgia (Serifen)', 'Georgia (serif)']],
      ['Segoe Script,Brush Script MT,cursive', ['Schreibschrift', 'Script']]
    ], def || 'Bahnschrift,Segoe UI,Arial,sans-serif', ['Schriften sind Systemschriften. Auf Webseiten wird die nächste vorhandene genommen.', 'These are system fonts. On websites the next available one is used.']);
  },
  textBasics: function (text, size, color) {
    return [
      P.text('text', ['Text', 'Text'], text, ['Der angezeigte Text.', 'The text that is shown.']),
      P.range('size', ['Schriftgröße', 'Font size'], 12, 220, 1, size || 72, ['Größe in Pixeln.', 'Size in pixels.']),
      P.color('color', ['Textfarbe', 'Text color'], color || '#ffffff', ['Grundfarbe der Schrift.', 'Base color of the lettering.']),
      P.font(),
      P.select('weight', ['Schriftstärke', 'Font weight'], [['300', ['Dünn', 'Light']], ['500', ['Normal', 'Regular']], ['700', ['Fett', 'Bold']], ['900', ['Extra fett', 'Black']]], '700',
        ['Wie dick die Buchstaben sind.', 'How thick the letters are.']),
      P.range('spacing', ['Buchstabenabstand', 'Letter spacing'], -5, 40, 1, 2, ['Zusätzlicher Abstand zwischen den Buchstaben.', 'Extra space between letters.'])
    ];
  }
};
