/* Cyber FX Studio – Oberfläche */
(function () {
  'use strict';
  var H = FXH();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'cyberfx.state.v1';
  var ORDER = { bg: 0, text: 1, button: 1, cursor: 2, overlay: 3 };
  var KIND_COLOR = { bg: 'cyan', text: 'pink', button: 'yellow', cursor: 'green', overlay: 'violet' };

  var S = { lang: 'de', layers: [], sel: null, favs: [], device: 'full', stagebg: 'dark', sample: false, collapsed: {}, search: '' };
  var uidN = 1;

  /* ---------- Hilfen ---------- */
  function L(arr) { return arr ? (arr[S.lang === 'en' ? 1 : 0] || arr[0]) : ''; }
  function tip(el, arr) { el._tip = arr; return el; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function toast(msg, bad) {
    var t = $('#toast'); t.textContent = msg; t.className = 'show' + (bad ? ' bad' : '');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = ''; }, 2200);
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function findLayer(uid) { for (var i = 0; i < S.layers.length; i++) if (S.layers[i].uid === uid) return S.layers[i]; return null; }
  function selLayer() { return findLayer(S.sel); }

  /* ---------- Speichern im Programm (automatisch) ---------- */
  var saveTimer;
  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(KEY, JSON.stringify({
          lang: S.lang, favs: S.favs, device: S.device, stagebg: S.stagebg, sample: S.sample, collapsed: S.collapsed,
          layers: S.layers.map(strip), sel: S.sel
        }));
      } catch (e) {}
    }, 300);
  }
  function strip(Ly) { return { uid: Ly.uid, id: Ly.id, o: Ly.o, offY: Ly.offY || 0, opacity: Ly.opacity == null ? 1 : Ly.opacity, blend: Ly.blend || 'normal', visible: Ly.visible !== false }; }
  function restore() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!d) return false;
      S.lang = d.lang || 'de'; S.favs = d.favs || []; S.device = d.device || 'full'; S.stagebg = d.stagebg || 'dark'; S.sample = !!d.sample; S.collapsed = d.collapsed || {};
      S.layers = (d.layers || []).filter(function (x) { return FX.byId[x.id]; }).map(fixLayer);
      S.sel = d.sel;
      return true;
    } catch (e) { return false; }
  }
  function fixLayer(x) {
    var def = FX.byId[x.id], o = FX.defaults(def);
    Object.keys(x.o || {}).forEach(function (k) { if (k in o) o[k] = x.o[k]; });
    var uid = x.uid && /^L\d+$/.test(x.uid) ? x.uid : 'L' + (uidN++);
    uidN = Math.max(uidN, parseInt(uid.slice(1), 10) + 1);
    return { uid: uid, id: x.id, o: o, offY: x.offY || 0, opacity: x.opacity == null ? 1 : x.opacity, blend: x.blend || 'normal', visible: x.visible !== false };
  }

  /* ---------- Bühne (Vorschau) ---------- */
  var stage = $('#stage');
  function unmount(Ly) {
    if (Ly._stop) { try { Ly._stop(); } catch (e) {} }
    if (Ly._el) Ly._el.remove();
    Ly._stop = null; Ly._el = null;
  }
  function mount(Ly) {
    unmount(Ly);
    if (Ly.visible === false) return;
    var def = FX.byId[Ly.id];
    var box = el('div', 'layer');
    box.dataset.uid = Ly.uid;
    stage.appendChild(box);
    Ly._el = box;
    styleLayer(Ly);
    try { Ly._stop = def.run(box, clone(Ly.o), H) || null; }
    catch (e) { console.error(e); toast((S.lang === 'en' ? 'Error in effect: ' : 'Fehler im Effekt: ') + L(def.name), true); }
  }
  function styleLayer(Ly) {
    if (!Ly._el) return;
    var def = FX.byId[Ly.id], i = S.layers.indexOf(Ly);
    Ly._el.style.cssText = Exporter.layerCss(Ly, def, true) + 'z-index:' + ((i + 1) * 2) + ';';
  }
  function restyleAll() { S.layers.forEach(styleLayer); placeSample(); }
  function mountAll() { S.layers.forEach(mount); placeSample(); updateEmpty(); }
  var remountTimers = {};
  function remountSoon(Ly, ms) {
    clearTimeout(remountTimers[Ly.uid]);
    remountTimers[Ly.uid] = setTimeout(function () { mount(Ly); restyleAll(); }, ms == null ? 60 : ms);
  }
  function updateEmpty() {
    var e = $('#empty'); e.textContent = L(T.noLayers); e.style.display = S.layers.length ? 'none' : 'flex';
  }

  /* Beispielinhalt */
  var sampleEl = null;
  function placeSample() {
    if (sampleEl) { sampleEl.remove(); sampleEl = null; }
    if (!S.sample) return;
    var lastBg = -1;
    S.layers.forEach(function (Ly, i) { if (FX.byId[Ly.id].mount === 'bg') lastBg = i; });
    sampleEl = el('div', 'sample', '<nav><b>LOGO</b><span>' + H.esc(L(T.sampleNav)) + '</span></nav><div class="sc"><h1>' + H.esc(L(T.sampleH)) + '</h1><p>' + H.esc(L(T.sampleP)) +
      '</p><a>' + H.esc(L(T.sampleBtn)) + '</a></div><div class="cards"><div></div><div></div><div></div></div>');
    sampleEl.style.zIndex = (lastBg + 1) * 2 + 1;
    stage.appendChild(sampleEl);
  }

  /* ---------- Ebenen ---------- */
  function newLayer(id) {
    return { uid: 'L' + (uidN++), id: id, o: FX.defaults(FX.byId[id]), offY: 0, opacity: 1, blend: 'normal', visible: true };
  }
  function insertSorted(Ly) {
    var r = ORDER[FX.byId[Ly.id].mount], i = S.layers.length;
    while (i > 0 && ORDER[FX.byId[S.layers[i - 1].id].mount] > r) i--;
    S.layers.splice(i, 0, Ly);
  }
  function setAddMode(on) {
    S.addMode = !!on;
    $('#side').classList.toggle('pick', S.addMode);
    $('#btnAddLayer').classList.toggle('on', S.addMode);
  }
  function startAddLayer() { setAddMode(true); renderLayers(); renderProps(); markActive(); }
  function addEffect(id, asNew) {
    if (S.addMode) { asNew = true; setAddMode(false); }
    var cur = selLayer();
    if (!asNew && cur) {
      var oldDef = FX.byId[cur.id], nd = FX.byId[id];
      /* gleiche Parameter (z. B. Text) übernehmen, wenn sinnvoll */
      var keep = {};
      if (oldDef.mount === nd.mount) ['text', 'label', 'title', 'body'].forEach(function (k) { if (k in cur.o) keep[k] = cur.o[k]; });
      cur.id = id; cur.o = FX.defaults(nd);
      Object.keys(keep).forEach(function (k) { if (k in cur.o && typeof cur.o[k] === typeof keep[k]) cur.o[k] = keep[k]; });
      if (ORDER[oldDef.mount] !== ORDER[nd.mount]) { S.layers.splice(S.layers.indexOf(cur), 1); insertSorted(cur); restyleAll(); }
      mount(cur); restyleAll();
    } else {
      var Ly = newLayer(id);
      insertSorted(Ly); S.sel = Ly.uid;
      mount(Ly); restyleAll();
    }
    updateEmpty(); renderLayers(); renderProps(); markActive(); persist();
  }
  function removeLayer(Ly) {
    unmount(Ly);
    var i = S.layers.indexOf(Ly); S.layers.splice(i, 1);
    if (S.sel === Ly.uid) { var n = S.layers[Math.min(i, S.layers.length - 1)]; S.sel = n ? n.uid : null; }
    restyleAll(); updateEmpty(); renderLayers(); renderProps(); markActive(); persist();
  }
  function moveLayer(Ly, dir) {
    var i = S.layers.indexOf(Ly), j = i + dir;
    if (j < 0 || j >= S.layers.length) return;
    S.layers[i] = S.layers[j]; S.layers[j] = Ly;
    restyleAll(); renderLayers(); persist();
  }
  function dupLayer(Ly) {
    var n = { uid: 'L' + (uidN++), id: Ly.id, o: clone(Ly.o), offY: Ly.offY, opacity: Ly.opacity, blend: Ly.blend, visible: true };
    S.layers.splice(S.layers.indexOf(Ly) + 1, 0, n); S.sel = n.uid;
    mount(n); restyleAll(); renderLayers(); renderProps(); persist();
  }
  function selectLayer(uid) { setAddMode(false); S.sel = uid; renderLayers(); renderProps(); markActive(); persist(); }
  function setScene(layers) {
    S.layers.forEach(unmount);
    S.layers = layers; S.sel = layers.length ? layers[layers.length - 1].uid : null;
    mountAll(); renderLayers(); renderProps(); markActive(); persist();
  }

  /* ---------- Seitenleiste ---------- */
  function matches(def, q) {
    if (!q) return true;
    q = q.toLowerCase();
    return (def.name.join(' ') + ' ' + def.desc.join(' ') + ' ' + def.id).toLowerCase().indexOf(q) >= 0;
  }
  function itemEl(def) {
    var it = el('div', 'item'); it.dataset.id = def.id;
    var nm = el('span', 'nm'); nm.textContent = L(def.name);
    var fav = el('button', 'fav' + (S.favs.indexOf(def.id) >= 0 ? ' on' : ''), '★'); tip(fav, T.favTip);
    var add = el('button', 'add', '＋'); tip(add, T.addTip);
    it.appendChild(el('i', 'dot k-' + KIND_COLOR[def.mount])); it.appendChild(nm); it.appendChild(fav); it.appendChild(add);
    it._tip = [def.desc[0] + '\n\n' + T.itemTip[0], def.desc[1] + '\n\n' + T.itemTip[1]];
    it._tipTitle = def.name;
    it.addEventListener('click', function (e) {
      if (e.target === fav) {
        var k = S.favs.indexOf(def.id); if (k >= 0) S.favs.splice(k, 1); else S.favs.push(def.id);
        renderSidebar(); persist(); return;
      }
      addEffect(def.id, e.target === add || e.shiftKey);
    });
    return it;
  }
  function renderSidebar() {
    var box = $('#catlist'); box.innerHTML = '';
    var q = S.search.trim(), total = 0;
    var cats = FX.cats.slice();
    if (S.favs.length) cats.unshift({ id: 'fav', icon: '★', name: T.favs, desc: T.favsDesc, groups: [['_', '', '']] });
    cats.forEach(function (cat) {
      var defs = cat.id === 'fav' ? S.favs.map(function (id) { return FX.byId[id]; }).filter(Boolean) : FX.list.filter(function (d) { return d.cat === cat.id; });
      defs = defs.filter(function (d) { return matches(d, q); });
      if (!defs.length && q) return;
      if (cat.id !== 'fav') total += defs.length;
      var c = el('div', 'cat' + (S.collapsed[cat.id] && !q ? ' closed' : '')); c.dataset.cat = cat.id;
      var h = el('div', 'cat-h', '<i>' + cat.icon + '</i><span>' + H.esc(L(cat.name)) + '</span><em>' + defs.length + '</em><b>▾</b>');
      tip(h, cat.desc);
      h.addEventListener('click', function () { S.collapsed[cat.id] = !S.collapsed[cat.id]; c.classList.toggle('closed'); persist(); });
      c.appendChild(h);
      var b = el('div', 'cat-b');
      cat.groups.forEach(function (g) {
        var gd = cat.id === 'fav' ? defs : defs.filter(function (d) { return d.group === g[0]; });
        if (!gd.length) return;
        if (cat.id !== 'fav') b.appendChild(el('div', 'grp', H.esc(S.lang === 'en' ? g[2] : g[1])));
        gd.forEach(function (d) { b.appendChild(itemEl(d)); });
      });
      c.appendChild(b); box.appendChild(c);
    });
    if (!box.children.length) box.appendChild(el('div', 'nores', H.esc(L(T.noResults))));
    $('#stCount').textContent = FX.list.length + ' ' + L(T.effects);
    markActive();
  }
  function markActive() {
    var cur = selLayer();
    $$('.item').forEach(function (it) { it.classList.toggle('active', !!cur && !S.addMode && it.dataset.id === cur.id); });
  }

  /* ---------- Ebenenliste ---------- */
  function renderLayers() {
    $('#hLayers').textContent = L(T.layers); tip($('#hLayers'), T.layerHelp);
    var ul = $('#layerlist'); ul.innerHTML = '';
    if (S.addMode) {
      var pend = el('li', 'pending', '<span class="nm">' + H.esc(L(T.pickHint)) + '</span>');
      var cn = el('button', 'ic', '✕'); tip(cn, T.cancel);
      cn.addEventListener('click', function (e) { e.stopPropagation(); setAddMode(false); renderLayers(); renderProps(); markActive(); });
      pend.appendChild(cn); ul.appendChild(pend);
      if (!S.layers.length) return;
    }
    if (!S.layers.length) { ul.appendChild(el('li', 'none', H.esc(L(T.noLayers)))); return; }
    S.layers.slice().reverse().forEach(function (Ly) {
      var def = FX.byId[Ly.id];
      var li = el('li', (Ly.uid === S.sel && !S.addMode ? 'sel ' : '') + (Ly.visible === false ? 'off' : ''));
      var eye = el('button', 'eye', Ly.visible === false ? '◌' : '◉'); tip(eye, T.eyeTip);
      var tag = el('span', 'tag k-' + KIND_COLOR[def.mount], H.esc(L(T.kind[def.mount])));
      var nm = el('span', 'nm'); nm.textContent = L(def.name);
      var up = el('button', 'ic', '▲'); tip(up, T.upTip);
      var dn = el('button', 'ic', '▼'); tip(dn, T.downTip);
      var dp = el('button', 'ic', '⧉'); tip(dp, T.dupTip);
      var del = el('button', 'ic del', '✕'); tip(del, T.delTip);
      [eye, tag, nm, up, dn, dp, del].forEach(function (x) { li.appendChild(x); });
      li.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target === eye) { Ly.visible = Ly.visible === false; mount(Ly); restyleAll(); renderLayers(); persist(); return; }
        if (e.target === up) return moveLayer(Ly, 1);
        if (e.target === dn) return moveLayer(Ly, -1);
        if (e.target === dp) return dupLayer(Ly);
        if (e.target === del) return removeLayer(Ly);
        selectLayer(Ly.uid);
      });
      ul.appendChild(li);
    });
  }

  /* ---------- Einstellungen ---------- */
  function row(labelArr, helpArr, ctrl, valEl) {
    var r = el('div', 'prow');
    var lab = el('label'); lab.innerHTML = '<span>' + H.esc(L(labelArr)) + '</span>' + (helpArr ? '<i class="hi">i</i>' : '');
    if (valEl) lab.appendChild(valEl);
    r.appendChild(lab); r.appendChild(ctrl);
    if (helpArr) { r._tip = helpArr; r._tipTitle = labelArr; }
    return r;
  }
  function rangeCtrl(min, max, step, val, onInput) {
    var w = el('div', 'rng');
    var inp = el('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    var num = el('input', 'num'); num.type = 'number'; num.min = min; num.max = max; num.step = step; num.value = val;
    function fill() { var k = (inp.value - min) / (max - min) * 100; inp.style.setProperty('--p', k + '%'); }
    fill();
    inp.addEventListener('input', function () { num.value = inp.value; fill(); onInput(parseFloat(inp.value)); });
    num.addEventListener('change', function () { var v = H.clamp(parseFloat(num.value) || 0, min, max); num.value = v; inp.value = v; fill(); onInput(v); });
    w.appendChild(inp);
    return { ctrl: w, num: num };
  }
  function paramCtrl(Ly, p) {
    var v = Ly.o[p.k], set = function (nv, ms) { Ly.o[p.k] = nv; remountSoon(Ly, ms); persist(); };
    if (p.type === 'range') {
      var rc = rangeCtrl(p.min, p.max, p.step, v, function (nv) { set(nv, 90); });
      return row(p.l, p.h, rc.ctrl, rc.num);
    }
    if (p.type === 'color') {
      var w = el('div', 'col'), c = el('input'), t = el('input', 'hex');
      c.type = 'color'; c.value = /^#[0-9a-f]{6}$/i.test(v) ? v : '#000000'; t.type = 'text'; t.value = v; t.spellcheck = false;
      c.addEventListener('input', function () { t.value = c.value; set(c.value, 60); });
      t.addEventListener('change', function () { if (/^#[0-9a-f]{6}$/i.test(t.value)) { c.value = t.value; set(t.value, 0); } else t.value = c.value; });
      w.appendChild(c); w.appendChild(t);
      return row(p.l, p.h, w);
    }
    if (p.type === 'bool') {
      var sw = el('label', 'sw'), cb = el('input'); cb.type = 'checkbox'; cb.checked = !!v;
      sw.appendChild(cb); sw.appendChild(el('span'));
      cb.addEventListener('change', function () { set(cb.checked, 0); });
      return row(p.l, p.h, sw);
    }
    if (p.type === 'select') {
      var s = el('select');
      p.opts.forEach(function (op) { var o = el('option'); o.value = op[0]; o.textContent = L(op[1]); if (op[0] === v) o.selected = true; s.appendChild(o); });
      s.addEventListener('change', function () { set(s.value, 0); });
      return row(p.l, p.h, s);
    }
    var ti = el('input', 'txt'); ti.type = 'text'; ti.value = v; ti.spellcheck = false;
    ti.addEventListener('input', function () { set(ti.value, 350); });
    return row(p.l, p.h, ti);
  }
  function renderProps() {
    var head = $('#propsHead'), body = $('#propsBody');
    head.innerHTML = ''; body.innerHTML = '';
    var Ly = selLayer();
    if (S.addMode) { head.innerHTML = '<h2>' + H.esc(L(T.addLayer)) + '</h2>'; body.appendChild(el('p', 'pickhint', H.esc(L(T.pickHint)))); return; }
    if (!Ly) { head.innerHTML = '<h2>' + H.esc(L(T.settings)) + '</h2>'; body.appendChild(el('p', 'muted', H.esc(L(T.selectLayer)))); return; }
    var def = FX.byId[Ly.id];
    head.innerHTML = '<div class="ph-top"><span class="tag k-' + KIND_COLOR[def.mount] + '">' + H.esc(L(T.kind[def.mount])) + '</span><h2 data-text="' + H.esc(L(def.name)) + '">' + H.esc(L(def.name)) + '</h2></div><p>' + H.esc(L(def.desc)) + '</p>';
    var acts = el('div', 'ph-act');
    var rs = el('button', 'mini', H.esc(L(T.reset))); tip(rs, T.resetTip);
    var rn = el('button', 'mini', H.esc(L(T.random))); tip(rn, T.randomTip);
    rs.addEventListener('click', function () { Ly.o = FX.defaults(def); mount(Ly); restyleAll(); renderProps(); persist(); });
    rn.addEventListener('click', function () { randomize(Ly); mount(Ly); restyleAll(); renderProps(); persist(); });
    acts.appendChild(rs); acts.appendChild(rn); head.appendChild(acts);

    /* Ebenen-Optionen */
    var lay = el('div', 'pgroup');
    var op = rangeCtrl(0, 1, 0.01, Ly.opacity == null ? 1 : Ly.opacity, function (v) { Ly.opacity = v; styleLayer(Ly); persist(); });
    lay.appendChild(row(T.layerOpacity, T.layerOpacityTip, op.ctrl, op.num));
    var bs = el('select');
    [['normal', T.blendNormal], ['screen', T.blendScreen], ['lighten', T.blendAdd], ['multiply', T.blendMultiply], ['overlay', T.blendOverlay], ['difference', T.blendDiff]].forEach(function (b) {
      var o = el('option'); o.value = b[0]; o.textContent = L(b[1]); if ((Ly.blend || 'normal') === b[0]) o.selected = true; bs.appendChild(o);
    });
    bs.addEventListener('change', function () { Ly.blend = bs.value; styleLayer(Ly); persist(); });
    lay.appendChild(row(T.blend, T.blendTip, bs));
    if (def.mount === 'text' || def.mount === 'button') {
      var oy = rangeCtrl(-400, 400, 1, Ly.offY || 0, function (v) { Ly.offY = v; styleLayer(Ly); persist(); });
      lay.appendChild(row(T.offY, T.offYTip, oy.ctrl, oy.num));
    }
    var pg = el('div', 'pgroup main');
    def.params.forEach(function (p) { pg.appendChild(paramCtrl(Ly, p)); });
    body.appendChild(pg); body.appendChild(lay);
  }
  function randHex() {
    var h = Math.random() * 360, s = 0.85 + Math.random() * 0.15, l = 0.45 + Math.random() * 0.2;
    var f = function (n) { var k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); var c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
    return '#' + f(0) + f(8) + f(4);
  }
  function randomize(Ly) {
    FX.byId[Ly.id].params.forEach(function (p) {
      if (p.type === 'range') {
        var hi = p.k === 'count' ? p.min + (p.max - p.min) * 0.5 : p.max;
        if (p.k === 'ba') return;
        var v = p.min + Math.random() * (hi - p.min); v = Math.round(v / p.step) * p.step; Ly.o[p.k] = +v.toFixed(4);
      } else if (p.type === 'color') { if (p.k === 'bg') Ly.o[p.k] = H.mix(randHex(), '#000000', 0.9).replace(/rgb\((\d+),(\d+),(\d+)\)/, function (_, r, g, b) { return '#' + [r, g, b].map(function (x) { return (+x).toString(16).padStart(2, '0'); }).join(''); }); else Ly.o[p.k] = randHex(); }
      else if (p.type === 'bool') Ly.o[p.k] = Math.random() < 0.5;
      else if (p.type === 'select') Ly.o[p.k] = H.pick(p.opts)[0];
    });
  }

  /* ---------- Tooltip ---------- */
  var tipEl = $('#tip'), tipTarget = null, tipTimer;
  function findTip(n) { while (n && n !== document) { if (n._tip) return n; n = n.parentNode; } return null; }
  document.addEventListener('mouseover', function (e) {
    var t = findTip(e.target);
    if (t === tipTarget) return;
    tipTarget = t; clearTimeout(tipTimer); tipEl.classList.remove('show');
    if (!t) return;
    tipTimer = setTimeout(function () {
      var title = t._tipTitle ? '<b>' + H.esc(L(t._tipTitle)) + '</b>' : '';
      tipEl.innerHTML = title + H.esc(L(t._tip)).replace(/\n/g, '<br>');
      var r = t.getBoundingClientRect(), tw = 300;
      tipEl.style.maxWidth = tw + 'px';
      tipEl.classList.add('show');
      var th = tipEl.offsetHeight, tw2 = tipEl.offsetWidth;
      var x = r.right + 12, y = r.top;
      if (x + tw2 > innerWidth - 8) x = Math.max(8, r.left - tw2 - 12);
      if (y + th > innerHeight - 8) y = innerHeight - th - 8;
      tipEl.style.left = x + 'px'; tipEl.style.top = Math.max(8, y) + 'px';
    }, 380);
  });
  document.addEventListener('mousedown', function () { clearTimeout(tipTimer); tipEl.classList.remove('show'); });

  /* ---------- Modal ---------- */
  function openModal(html, cls) {
    $('#modalBody').innerHTML = ''; if (typeof html === 'string') $('#modalBody').innerHTML = html; else $('#modalBody').appendChild(html);
    $('#modal').className = cls || '';
  }
  function closeModal() { $('#modal').className = 'hidden'; }
  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('mousedown', function (e) { if (e.target.id === 'modal') closeModal(); });

  /* ---------- Dateien ---------- */
  function saveAs(name, content, ext, label) {
    if (window.studio) {
      return window.studio.saveFile(name, content, [{ name: label, extensions: [ext] }]).then(function (r) { if (r.ok) toast(L(T.saved) + ': ' + r.path); return r; });
    }
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain' })); a.download = name; a.click();
    toast(L(T.saved)); return Promise.resolve({ ok: true });
  }
  function copy(text) {
    var done = function () { toast(L(T.copied)); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() { var ta = el('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); }
  }
  function sceneData() { return S.layers.map(strip); }
  function doSave() { saveAs('szene.fxscene', Exporter.json(sceneData(), S.lang), 'fxscene', 'Cyber FX Szene'); }
  function loadSceneText(txt) {
    try {
      var d = JSON.parse(txt), arr = (d.layers || []).map(function (x) {
        return { id: x.effect || x.id, o: x.settings || x.o || {}, offY: x.offsetY != null ? x.offsetY : x.offY, opacity: x.opacity, blend: x.blend, visible: x.visible };
      }).filter(function (x) { return FX.byId[x.id]; }).map(fixLayer);
      setScene(arr); toast(L(T.loaded));
    } catch (e) { toast(L(T.badFile), true); }
  }
  function doOpen() {
    if (window.studio) {
      window.studio.openFile([{ name: 'Cyber FX Szene', extensions: ['fxscene', 'json'] }]).then(function (r) { if (r.ok) loadSceneText(r.content); });
    } else {
      var inp = el('input'); inp.type = 'file'; inp.accept = '.fxscene,.json';
      inp.onchange = function () { var f = inp.files[0]; if (!f) return; f.text().then(loadSceneText); }; inp.click();
    }
  }
  function doNew() { if (!S.layers.length || confirm(L(T.confirmNew))) setScene([]); }

  /* ---------- Export ---------- */
  var exState = { mode: 'page', height: 500, title: 'Cyber FX' };
  function doExport() {
    var layers = sceneData().filter(function (x) { return x.visible; });
    var box = el('div', 'export');
    box.innerHTML = '<h2>' + H.esc(L(T.exTitle)) + '</h2><p class="muted">' + H.esc(L(T.exIntro)) + '</p>';
    if (!layers.length) { box.appendChild(el('p', 'warn', H.esc(L(T.exNothing)))); openModal(box, 'wide'); return; }
    var modes = [['page', T.exPage, T.exPageD, '▣'], ['snipPage', T.exSnipPage, T.exSnipPageD, '⟨/⟩'], ['snipArea', T.exSnipArea, T.exSnipAreaD, '▭'], ['json', T.exJson, T.exJsonD, '{ }']];
    var cards = el('div', 'excards');
    modes.forEach(function (m) {
      var c = el('button', 'excard' + (exState.mode === m[0] ? ' on' : ''), '<i>' + m[3] + '</i><b>' + H.esc(L(m[1])) + '</b><span>' + H.esc(L(m[2])) + '</span>');
      c.addEventListener('click', function () { exState.mode = m[0]; $$('.excard', box).forEach(function (x) { x.classList.remove('on'); }); c.classList.add('on'); update(); });
      cards.appendChild(c);
    });
    box.appendChild(cards);
    var opts = el('div', 'exopts'); box.appendChild(opts);
    var ta = el('textarea', 'code'); ta.readOnly = true; ta.spellcheck = false; box.appendChild(ta);
    var bar = el('div', 'exbar');
    var size = el('span', 'muted');
    var cp = el('button', 'tb', H.esc(L(T.exCopy)));
    var sv = el('button', 'tb primary', H.esc(L(T.exSaveFile)));
    bar.appendChild(size); bar.appendChild(cp); bar.appendChild(sv); box.appendChild(bar);
    function code() {
      if (exState.mode === 'page') return Exporter.page(layers, exState.title);
      if (exState.mode === 'snipPage') return Exporter.snippetPage(layers);
      if (exState.mode === 'snipArea') return Exporter.snippetArea(layers, exState.height);
      return Exporter.json(layers, S.lang);
    }
    function update() {
      opts.innerHTML = '';
      if (exState.mode === 'page') {
        var t = el('input', 'txt'); t.value = exState.title; t.addEventListener('input', function () { exState.title = t.value; ta.value = code(); });
        opts.appendChild(row(T.exTitleField, T.exTitleTip, t));
      }
      if (exState.mode === 'snipArea') {
        var h = el('input', 'txt'); h.type = 'number'; h.min = 100; h.max = 3000; h.value = exState.height;
        h.addEventListener('input', function () { exState.height = parseInt(h.value, 10) || 500; ta.value = code(); });
        opts.appendChild(row(T.exHeight, T.exHeightTip, h));
      }
      ta.value = code();
      size.textContent = L(T.exSize) + ': ' + (ta.value.length / 1024).toFixed(1) + ' KB';
    }
    cp.addEventListener('click', function () { copy(ta.value); });
    sv.addEventListener('click', function () {
      var m = exState.mode;
      if (m === 'page') saveAs('effekte.html', ta.value, 'html', 'HTML');
      else if (m === 'json') saveAs('effekte-fuer-claude.json', ta.value, 'json', 'JSON');
      else saveAs('effekt-schnipsel.html', ta.value, 'html', 'HTML');
    });
    update();
    openModal(box, 'wide');
  }

  function doHelp() { openModal('<div class="help"><h2>' + H.esc(L(T.helpTitle)) + '</h2>' + L(T.helpHtml) + '</div>'); }

  /* ---------- Statische Texte ---------- */
  function renderStatic() {
    document.documentElement.lang = S.lang;
    $('#search').placeholder = L(T.search);
    [['#btnNew', T.new, T.newTip], ['#btnOpen', T.open, T.openTip], ['#btnSave', T.save, T.saveTip], ['#btnExport', T.export, T.exportTip],
      ['#btnRestart', T.restart, T.restartTip], ['#btnFull', T.full, T.fullTip], ['#btnClearLayers', T.clearLayers, T.clearLayersTip],
      ['#btnAddLayer', T.addLayer, T.addLayerTip]].forEach(function (b) {
      $(b[0]).textContent = L(b[1]); tip($(b[0]), b[2]);
    });
    tip($('#btnHelp'), T.help); tip($('.lang'), T.langTip);
    $('#lblView').textContent = L(T.view);
    var dev = $('#device').options; dev[0].text = L(T.devFull); dev[1].text = L(T.dev1280); dev[2].text = L(T.dev768); dev[3].text = L(T.dev390);
    tip($('#device'), T.deviceTip);
    var sb = $('#stagebg').options; sb[0].text = L(T.bgDark); sb[1].text = L(T.bgLight); sb[2].text = L(T.bgChecker);
    tip($('#stagebg'), T.stageBgTip);
    $('#lblSample').textContent = L(T.sample); tip($('#lblSample').parentNode, T.sampleTip);
    $('#stHint').textContent = L(T.hint);
    $$('.lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === S.lang); });
    $('#device').value = S.device; $('#stagebg').value = S.stagebg; $('#sample').checked = S.sample;
    updateEmpty();
  }
  function applyView() {
    var w = S.device === 'full' ? '100%' : S.device + 'px';
    stage.style.width = w; stage.className = 'bg-' + S.stagebg + (S.device === 'full' ? '' : ' framed');
  }
  function renderAll() { renderStatic(); renderSidebar(); renderLayers(); renderProps(); placeSample(); }

  /* ---------- Ereignisse ---------- */
  $('#search').addEventListener('input', function (e) { S.search = e.target.value; renderSidebar(); });
  $('#btnNew').addEventListener('click', doNew);
  $('#btnOpen').addEventListener('click', doOpen);
  $('#btnSave').addEventListener('click', doSave);
  $('#btnExport').addEventListener('click', doExport);
  $('#btnHelp').addEventListener('click', doHelp);
  $('#btnClearLayers').addEventListener('click', doNew);
  $('#btnAddLayer').addEventListener('click', function () { if (S.addMode) { setAddMode(false); renderLayers(); renderProps(); markActive(); } else startAddLayer(); });
  $('#btnRestart').addEventListener('click', function () { mountAll(); });
  $('#btnFull').addEventListener('click', function () { var w = $('#stagewrap'); if (w.requestFullscreen) w.requestFullscreen(); });
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { S.lang = b.dataset.lang; renderAll(); persist(); }); });
  $('#device').addEventListener('change', function (e) { S.device = e.target.value; applyView(); persist(); });
  $('#stagebg').addEventListener('change', function (e) { S.stagebg = e.target.value; applyView(); persist(); });
  $('#sample').addEventListener('change', function (e) { S.sample = e.target.checked; placeSample(); persist(); });
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase(), typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if (e.ctrlKey && k === 's') { e.preventDefault(); doSave(); }
    else if (e.ctrlKey && k === 'o') { e.preventDefault(); doOpen(); }
    else if (e.ctrlKey && k === 'e') { e.preventDefault(); doExport(); }
    else if (e.ctrlKey && k === 'f') { e.preventDefault(); $('#search').focus(); $('#search').select(); }
    else if (k === 'escape') { closeModal(); if (S.addMode) { setAddMode(false); renderLayers(); renderProps(); markActive(); } }
    else if (k === 'delete' && !typing && selLayer()) removeLayer(selLayer());
  });

  /* FPS-Anzeige */
  (function () {
    var n = 0, t0 = performance.now();
    (function f(now) { n++; if (now - t0 > 1000) { $('#stFps').textContent = L(T.fps) + ' ' + Math.round(n * 1000 / (now - t0)); n = 0; t0 = now; } requestAnimationFrame(f); })(t0);
  })();

  /* ---------- Start ---------- */
  if (!restore() || !S.layers.length && !localStorage.getItem(KEY)) {
    S.layers = [];
    [['synthgrid'], ['tglitch', -30], ['bcyber', 90], ['csparks'], ['oscan']].forEach(function (x) { var Ly = newLayer(x[0]); Ly.offY = x[1] || 0; insertSorted(Ly); });
    S.layers.forEach(function (Ly) { if (Ly.id === 'oscan') Ly.o.alpha = 0.18; });
    S.sel = S.layers[1].uid;
  }
  if (!findLayer(S.sel)) S.sel = S.layers.length ? S.layers[S.layers.length - 1].uid : null;
  applyView();
  renderAll();
  mountAll();
})();
