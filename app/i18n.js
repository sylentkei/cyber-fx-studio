/* Oberflächentexte: [Deutsch, Englisch] */
var T = {
  search: ['Effekt suchen …', 'Search effects …'],
  new: ['Neu', 'New'], newTip: ['Leere Szene beginnen. Alle Ebenen werden entfernt.', 'Start an empty scene. All layers are removed.'],
  open: ['Öffnen', 'Open'], openTip: ['Gespeicherte Szene (.fxscene) laden. Strg+O', 'Load a saved scene (.fxscene). Ctrl+O'],
  save: ['Speichern', 'Save'], saveTip: ['Aktuelle Szene als Datei speichern, um später weiterzumachen. Strg+S', 'Save the current scene as a file to continue later. Ctrl+S'],
  export: ['Exportieren', 'Export'], exportTip: ['Code für deine Website erzeugen: fertige HTML-Seite, Schnipsel zum Einfügen oder Datei für Claude. Strg+E', 'Generate code for your website: a ready HTML page, a snippet to paste, or a file for Claude. Ctrl+E'],
  help: ['Kurzanleitung und Tastenkürzel.', 'Quick guide and keyboard shortcuts.'],
  langTip: ['Sprache umschalten / Switch language', 'Switch language / Sprache umschalten'],
  favs: ['Favoriten', 'Favorites'], favsDesc: ['Deine mit ★ markierten Effekte.', 'Effects you marked with ★.'],
  favTip: ['Als Favorit markieren', 'Mark as favorite'],
  addTip: ['Als zusätzliche Ebene hinzufügen, statt die gewählte Ebene zu ersetzen.', 'Add as an extra layer instead of replacing the selected layer.'],
  itemTip: ['Klick: in die gewählte Ebene laden · ＋: als neue Ebene dazu', 'Click: load into the selected layer · ＋: add as a new layer'],
  noResults: ['Keine Effekte gefunden.', 'No effects found.'],
  view: ['Ansicht', 'View'],
  devFull: ['Volle Breite', 'Full width'], dev1280: ['Desktop 1280', 'Desktop 1280'], dev768: ['Tablet 768', 'Tablet 768'], dev390: ['Handy 390', 'Phone 390'],
  deviceTip: ['Vorschau in verschiedenen Bildschirmbreiten testen.', 'Test the preview at different screen widths.'],
  bgDark: ['Dunkel', 'Dark'], bgLight: ['Hell', 'Light'], bgChecker: ['Transparent', 'Transparent'],
  stageBgTip: ['Farbe hinter allen Ebenen. „Transparent“ zeigt ein Schachbrett, damit du durchsichtige Stellen erkennst.', 'Color behind all layers. "Transparent" shows a checkerboard so you can spot see-through areas.'],
  sample: ['Beispielinhalt', 'Sample content'], sampleTip: ['Zeigt eine Muster-Website über dem Hintergrund, damit du siehst, wie es mit echtem Inhalt wirkt.', 'Shows a sample website over the background so you can see how it looks with real content.'],
  restart: ['↻ Neu starten', '↻ Restart'], restartTip: ['Alle Effekte von vorn abspielen.', 'Play all effects from the start.'],
  full: ['⛶ Vollbild', '⛶ Fullscreen'], fullTip: ['Vorschau im Vollbild. Esc beendet.', 'Fullscreen preview. Esc exits.'],
  layers: ['Ebenen', 'Layers'], clearLayers: ['Alle löschen', 'Clear all'],
  addLayer: ['＋ Neue Ebene', '＋ New layer'],
  addLayerTip: ['Neue Ebene anlegen. Danach links einen Effekt wählen, er kommt dann als eigene Ebene dazu.', 'Create a new layer. Then pick an effect on the left and it is added as its own layer.'],
  pickHint: ['Neue Ebene: Wähle jetzt links einen Effekt.', 'New layer: now pick an effect on the left.'],
  cancel: ['Abbrechen', 'Cancel'], clearLayersTip: ['Alle Ebenen entfernen.', 'Remove all layers.'],
  layerHelp: ['Ebenen liegen übereinander. Oben in der Liste = vorne im Bild.', 'Layers sit on top of each other. Top of the list = front of the image.'],
  noLayers: ['Noch keine Ebene. Wähle links einen Effekt.', 'No layer yet. Pick an effect on the left.'],
  eyeTip: ['Ebene ein-/ausblenden', 'Show/hide layer'], upTip: ['Nach vorne', 'Move forward'], downTip: ['Nach hinten', 'Move backward'],
  delTip: ['Ebene löschen (Entf)', 'Delete layer (Del)'], dupTip: ['Ebene duplizieren', 'Duplicate layer'],
  settings: ['Einstellungen', 'Settings'],
  reset: ['Standard', 'Defaults'], resetTip: ['Alle Regler dieses Effekts auf Standard zurücksetzen.', 'Reset all controls of this effect to their defaults.'],
  random: ['🎲 Zufall', '🎲 Random'], randomTip: ['Zufällige Einstellungen ausprobieren. Texte bleiben erhalten.', 'Try random settings. Texts are kept.'],
  offY: ['Position (hoch/runter)', 'Position (up/down)'], offYTip: ['Verschiebt Text oder Button nach oben (minus) oder unten (plus), damit mehrere Elemente nicht übereinander liegen.', 'Moves text or button up (minus) or down (plus) so multiple elements do not overlap.'],
  layerOpacity: ['Ebenen-Deckkraft', 'Layer opacity'], layerOpacityTip: ['Macht die ganze Ebene durchsichtiger.', 'Makes the whole layer more transparent.'],
  blend: ['Mischmodus', 'Blend mode'], blendTip: ['Wie sich die Ebene mit den Ebenen darunter vermischt. „Aufhellen“ lässt Neon besonders leuchten.', 'How the layer mixes with the layers below. "Screen" makes neon glow extra bright.'],
  blendNormal: ['Normal', 'Normal'], blendScreen: ['Aufhellen (Screen)', 'Screen'], blendAdd: ['Addieren (Lighten)', 'Lighten'], blendMultiply: ['Multiplizieren', 'Multiply'], blendOverlay: ['Überlagern', 'Overlay'], blendDiff: ['Differenz', 'Difference'],
  selectLayer: ['Wähle eine Ebene, um sie einzustellen.', 'Select a layer to adjust it.'],
  kind: { bg: ['Hintergrund', 'Background'], text: ['Text', 'Text'], cursor: ['Maus', 'Mouse'], button: ['Element', 'Element'], overlay: ['Overlay', 'Overlay'] },
  effects: ['Effekte', 'effects'], fps: ['FPS', 'FPS'],
  hint: ['Tipp: Fahre über Regler und Effekte, um Erklärungen zu sehen.', 'Tip: Hover over controls and effects to see explanations.'],
  saved: ['Gespeichert', 'Saved'], loaded: ['Szene geladen', 'Scene loaded'], copied: ['In die Zwischenablage kopiert', 'Copied to clipboard'],
  confirmNew: ['Alle Ebenen entfernen und neu beginnen?', 'Remove all layers and start over?'],
  badFile: ['Diese Datei konnte nicht gelesen werden.', 'This file could not be read.'],
  /* Export */
  exTitle: ['Exportieren', 'Export'],
  exIntro: ['Wähle, wie du die Szene weiterverwenden willst. Es werden nur sichtbare Ebenen exportiert. Der Code läuft ohne Internet und ohne Zusatz-Bibliotheken.', 'Choose how you want to use the scene. Only visible layers are exported. The code works offline and without extra libraries.'],
  exPage: ['Fertige Webseite (.html)', 'Complete web page (.html)'],
  exPageD: ['Eine komplette Seite zum Öffnen im Browser oder Hochladen. Hintergrund füllt das ganze Fenster.', 'A complete page to open in a browser or upload. The background fills the whole window.'],
  exSnipPage: ['Schnipsel: ganze Seite', 'Snippet: whole page'],
  exSnipPageD: ['Code zum Einfügen in eine bestehende Website, direkt vor </body>. Hintergrund, Maus und Overlays wirken auf der ganzen Seite.', 'Code to paste into an existing website, right before </body>. Background, mouse and overlays apply to the whole page.'],
  exSnipArea: ['Schnipsel: ein Bereich', 'Snippet: one section'],
  exSnipAreaD: ['Die Szene in einem rechteckigen Bereich, z. B. als Kopfbild. Höhe einstellbar.', 'The scene inside a rectangular area, e.g. as a header. Height adjustable.'],
  exJson: ['Datei für Claude (.json)', 'File for Claude (.json)'],
  exJsonD: ['Alle Einstellungen als Datei. Gib sie Claude, damit die Effekte in deine Website eingebaut werden.', 'All settings as a file. Give it to Claude so the effects get built into your website.'],
  exHeight: ['Bereichshöhe (px)', 'Section height (px)'], exHeightTip: ['Wie hoch der Bereich auf der Website ist.', 'How tall the section is on the website.'],
  exTitleField: ['Seitentitel', 'Page title'], exTitleTip: ['Titel, der im Browser-Tab steht.', 'Title shown in the browser tab.'],
  exCopy: ['Kopieren', 'Copy'], exSaveFile: ['Als Datei speichern …', 'Save as file …'],
  exNothing: ['Es gibt keine sichtbare Ebene zum Exportieren.', 'There is no visible layer to export.'],
  exSize: ['Größe', 'Size'],
  /* Hilfe */
  helpTitle: ['Kurzanleitung', 'Quick guide'],
  helpHtml: [
    '<ol><li><b>Effekt wählen:</b> Links nach Zweck sortiert. Fahr mit der Maus drüber für eine Beschreibung. Klick lädt ihn in die gewählte Ebene, <b>＋</b> neben dem Effekt oder <b>„＋ Neue Ebene“</b> rechts oben legt eine neue Ebene an.</li>' +
    '<li><b>Ebenen kombinieren:</b> Rechts oben siehst du alle Ebenen. Z. B. Hintergrund + Text + Maus-Effekt + Overlay. Oben in der Liste = vorne.</li>' +
    '<li><b>Einstellen:</b> Rechts unten die Regler der gewählten Ebene. Jeder Regler hat eine Erklärung beim Hovern.</li>' +
    '<li><b>Testen:</b> Oben über der Vorschau verschiedene Bildschirmbreiten und „Beispielinhalt“ ausprobieren.</li>' +
    '<li><b>Speichern:</b> „Speichern“ sichert die Szene als .fxscene-Datei zum Weiterarbeiten.</li>' +
    '<li><b>Exportieren:</b> Fertige HTML-Seite, Code-Schnipsel oder eine Datei für Claude.</li></ol>' +
    '<h4>Tastenkürzel</h4><p><kbd>Strg+S</kbd> Speichern · <kbd>Strg+O</kbd> Öffnen · <kbd>Strg+E</kbd> Exportieren · <kbd>Strg+F</kbd> Suchen · <kbd>Entf</kbd> Ebene löschen · <kbd>F11</kbd> Vollbild-Fenster · <kbd>Esc</kbd> Dialog schließen</p>',
    '<ol><li><b>Pick an effect:</b> Sorted by purpose on the left. Hover for a description. Click loads it into the selected layer, <b>＋</b> next to the effect or <b>"＋ New layer"</b> at the top right creates a new layer.</li>' +
    '<li><b>Combine layers:</b> The top right shows all layers, e.g. background + text + mouse effect + overlay. Top of the list = front.</li>' +
    '<li><b>Adjust:</b> The bottom right holds the controls of the selected layer. Every control has an explanation on hover.</li>' +
    '<li><b>Test:</b> Above the preview, try different screen widths and "Sample content".</li>' +
    '<li><b>Save:</b> "Save" stores the scene as a .fxscene file so you can keep working later.</li>' +
    '<li><b>Export:</b> A complete HTML page, a code snippet, or a file for Claude.</li></ol>' +
    '<h4>Shortcuts</h4><p><kbd>Ctrl+S</kbd> Save · <kbd>Ctrl+O</kbd> Open · <kbd>Ctrl+E</kbd> Export · <kbd>Ctrl+F</kbd> Search · <kbd>Del</kbd> Delete layer · <kbd>F11</kbd> Fullscreen window · <kbd>Esc</kbd> Close dialog</p>'
  ],
  sampleNav: ['Start · Leistungen · Über uns · Kontakt', 'Home · Services · About · Contact'],
  sampleH: ['Deine Überschrift hier', 'Your headline here'],
  sampleP: ['So könnte der Effekt hinter echtem Inhalt deiner Website aussehen.', 'This is how the effect could look behind the real content of your website.'],
  sampleBtn: ['Mehr erfahren', 'Learn more']
};
