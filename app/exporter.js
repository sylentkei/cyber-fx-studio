/* Erzeugt den Code für Websites aus der aktuellen Szene.
 * layers: Liste von unten nach oben, jeweils { id, o, offY, opacity, blend, visible }
 */
var Exporter = (function () {
  var PAGE_Z = { bg: -1, cursor: 9999, overlay: 9990 };

  function isPageLevel(def) { return def.mount === 'bg' || def.mount === 'cursor' || def.mount === 'overlay'; }

  function layerCss(L, def, abs) {
    var css = (abs ? 'position:absolute;inset:0;' : '') + 'pointer-events:none;';
    if (L.opacity != null && L.opacity < 1) css += 'opacity:' + L.opacity + ';';
    if (L.blend && L.blend !== 'normal') css += 'mix-blend-mode:' + L.blend + ';';
    if ((def.mount === 'text' || def.mount === 'button') && L.offY) css += 'transform:translateY(' + L.offY + 'px);';
    return css;
  }

  function indent(src) { return src.replace(/\n/g, '\n  '); }

  /* Kern-Skript: target = 'page' | 'area' */
  function script(layers, target, sceneId, heroId) {
    var vis = layers.filter(function (L) { return L.visible !== false && FX.byId[L.id]; });
    var used = {};
    vis.forEach(function (L) { used[L.id] = true; });
    var out = [];
    out.push('(function () {');
    out.push('  /* Cyber FX Studio – Effekte: ' + Object.keys(used).join(', ') + ' */');
    out.push('  var H = (' + indent(FXH.toString()) + ')();');
    out.push('  var FX = {};');
    Object.keys(used).forEach(function (id) { out.push('  FX[' + JSON.stringify(id) + '] = ' + indent(FX.byId[id].run.toString()) + ';'); });
    out.push('  function box(parent, css) { var d = document.createElement("div"); d.style.cssText = css; parent.appendChild(d); return d; }');
    out.push('  function go() {');
    if (target === 'area') {
      out.push('    var scene = document.getElementById(' + JSON.stringify(sceneId) + ');');
      out.push('    if (!scene) return;');
    } else {
      out.push('    var hero = document.getElementById(' + JSON.stringify(heroId) + ');');
    }
    vis.forEach(function (L, i) {
      var def = FX.byId[L.id], opts = JSON.stringify(L.o);
      if (target === 'area') {
        out.push('    FX[' + JSON.stringify(L.id) + '](box(scene, ' + JSON.stringify(layerCss(L, def, true) + 'z-index:' + (i + 1) + ';') + '), ' + opts + ', H);');
      } else if (isPageLevel(def)) {
        var z = PAGE_Z[def.mount] + (def.mount === 'bg' ? 0 : i);
        out.push('    FX[' + JSON.stringify(L.id) + '](box(document.body, ' + JSON.stringify('position:fixed;inset:0;z-index:' + z + ';' + layerCss(L, def, false)) + '), ' + opts + ', H);');
      } else {
        out.push('    if (hero) FX[' + JSON.stringify(L.id) + '](box(hero, ' + JSON.stringify(layerCss(L, def, true) + 'z-index:' + (i + 1) + ';') + '), ' + opts + ', H);');
      }
    });
    out.push('  }');
    out.push('  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();');
    out.push('})();');
    return out.join('\n').replace(/<\/script/gi, '<\\/script');
  }

  function hasInline(layers) {
    return layers.some(function (L) { var d = FX.byId[L.id]; return L.visible !== false && d && !isPageLevel(d); });
  }

  function bottomBg(layers) {
    for (var i = 0; i < layers.length; i++) { var d = FX.byId[layers[i].id]; if (layers[i].visible !== false && d && d.mount === 'bg' && layers[i].o.bg) return layers[i].o.bg; }
    return '#05050c';
  }

  function page(layers, title) {
    var hero = hasInline(layers);
    return '<!DOCTYPE html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' +
      String(title || 'Cyber FX').replace(/</g, '&lt;') + '</title>\n<style>\n  html { background: ' + bottomBg(layers) + '; }\n  body { margin: 0; min-height: 100vh; color: #fff; font-family: Segoe UI, sans-serif; }\n' +
      '  #fx-hero { position: relative; height: 100vh; overflow: hidden; }\n</style>\n</head>\n<body>\n' +
      (hero ? '<section id="fx-hero"></section>\n' : '') +
      '<!-- Eigener Inhalt der Seite kann hier hin. / Your own page content can go here. -->\n<script>\n' + script(layers, 'page', null, 'fx-hero') + '\n</script>\n</body>\n</html>\n';
  }

  function snippetPage(layers) {
    var s = '<!-- Hinweis: Hintergrund-Effekte liegen hinter der Seite. Falls sie nicht sichtbar sind, die Hintergrundfarbe von <body> entfernen\n     und stattdessen bei <html> setzen. / Note: if background effects are not visible, move the <body> background color to <html>. -->\n';
    if (hasInline(layers)) {
      s += '<!-- 1) Diesen Bereich dort einfügen, wo Text/Buttons erscheinen sollen.\n     Paste this block where the text/buttons should appear. -->\n' +
        '<section id="fx-hero" style="position:relative;height:100vh;overflow:hidden;"></section>\n\n';
      s += '<!-- 2) Dieses Skript direkt vor </body> einfügen. / Paste this script right before </body>. -->\n';
    } else {
      s += '<!-- Dieses Skript direkt vor </body> einfügen. / Paste this script right before </body>. -->\n';
    }
    return s + '<script>\n' + script(layers, 'page', null, 'fx-hero') + '\n</script>\n';
  }

  function snippetArea(layers, height) {
    var id = 'fx-scene-' + Math.random().toString(36).slice(2, 7);
    return '<!-- Cyber FX Studio: Bereich mit Effekten / section with effects -->\n' +
      '<div id="' + id + '" style="position:relative;width:100%;height:' + (height || 500) + 'px;overflow:hidden;background:' + bottomBg(layers) + ';"></div>\n' +
      '<script>\n' + script(layers, 'area', id) + '\n</script>\n';
  }

  function json(layers, lang) {
    return JSON.stringify({
      format: 'cyber-fx-studio/1',
      hinweis: 'Szene aus Cyber FX Studio. Jede Ebene nennt den Effekt (effect), seine Art (kind) und alle Einstellungen (settings). Reihenfolge: erste Ebene = ganz hinten.',
      note: 'Scene from Cyber FX Studio. Each layer names the effect, its kind and all settings. Order: first layer = furthest back.',
      layers: layers.map(function (L) {
        var d = FX.byId[L.id];
        return { effect: L.id, name: d ? d.name[0] : L.id, name_en: d ? d.name[1] : L.id, kind: d ? d.mount : '', visible: L.visible !== false,
          offsetY: L.offY || 0, opacity: L.opacity == null ? 1 : L.opacity, blend: L.blend || 'normal', settings: L.o };
      })
    }, null, 2);
  }

  return { page: page, snippetPage: snippetPage, snippetArea: snippetArea, json: json, isPageLevel: isPageLevel, layerCss: layerCss };
})();
