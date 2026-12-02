# Cyber FX Studio

**🇩🇪 Deutsch** · [🇬🇧 English](#english)

Ein Offline-Programm für Windows, mit dem du Web-Effekte im Cyberpunk-Look zusammenstellst und als fertigen Code für deine Website exportierst. Ohne Internet, ohne Programmierkenntnisse, ohne Zusatz-Bibliotheken.

![Cyber FX Studio Demo](docs/demo.gif)

| | | |
|---|---|---|
| ![Synthwave](docs/synthwave.png) | ![Galaxie](docs/galaxie.png) | ![Code-Regen](docs/code-regen.png) |
| Synthwave-Gitter + Neon-Schild | Galaxie + 3D-Kippkarte | Code-Regen + Entschlüsseln |

## Download

➡️ **[Neueste Version herunterladen](../../releases/latest)**

| Datei | Wofür |
|---|---|
| `Cyber-FX-Studio-Setup-x.y.z.exe` | Installationsprogramm mit Startmenü- und Desktop-Verknüpfung |
| `Cyber-FX-Studio-Portable-x.y.z.exe` | Eine einzelne Datei, läuft ohne Installation, z. B. vom USB-Stick |

Windows 10/11, 64-Bit. Das Programm ist nicht digital signiert. Windows SmartScreen warnt deshalb beim ersten Start: **„Weitere Informationen“ → „Trotzdem ausführen“**.

## Was es kann

**71 Effekte**, links nach Zweck sortiert:

- **Hintergründe (26):** Partikel-Netzwerk, Bokeh, Glühwürmchen, Strömungsfeld, Strudel, Sternenflug, Sternenhimmel, Galaxie, Schnee, Regen, Blasen, Kirschblüten, Code-Regen, Synthwave-Gitter, Hexagon-Puls, Leiterbahnen, Lichtstreifen, Nordlicht, fließender Farbverlauf, Wellenlinien, Lavalampe, Plasma, Punktraster-Welle, Feuerwerk, Konfetti, Emojis
- **Text-Effekte (16):** Glitch, Entschlüsseln, Hologramm, RGB-Verschiebung, Neon-Schild, Farbverlauf, Glanz, 3D-Schrift, Schreibmaschine, Buchstaben-Auftritt, Kontur zeichnen, Zahlen-Zähler, wechselnde Wörter, Wellen-Text, Magnet-Buchstaben, Partikel-Schrift
- **Maus & Cursor (12):** Funkenspur, Feenstaub, Leuchtband, Emoji-Spur, elastische Kette, Elektro-Spur, Klick-Explosion, Klick-Wellen, Klick-Wörter, Ring-Cursor, Taschenlampe, Magnetfeld-Pfeile
- **Buttons & Karten (11):** Neon, Glitch, Glanz, Wellen, Magnet, laufender Rahmen, Konfetti, Cyber-Scan, 3D-Kippkarte, Spotlight-Karte, Wendekarte
- **Overlays & Filter (6):** Scanlinien, Röhrenbildschirm, Bildstörung, Filmkorn, Vignette, HUD-Raster

**Bedienung**

- Mehrere Effekte als **Ebenen** übereinanderlegen, zum Beispiel Hintergrund + Text + Maus-Effekt + Overlay
- Jeder Effekt hat eigene Regler, und **jeder Regler erklärt sich beim Hovern**
- Oberfläche auf **Deutsch und Englisch**
- Vorschau in Desktop-, Tablet- und Handy-Breite, dazu ein Beispielinhalt
- 🎲 Zufallsknopf zum Ausprobieren
- Szenen als `.fxscene` speichern und wieder öffnen

**Export**

- fertige **HTML-Seite**
- **Code-Schnipsel** für eine bestehende Website, für die ganze Seite oder nur einen Bereich
- **JSON-Datei** mit allen Einstellungen, zum Beispiel für eine KI oder Entwickler

Der exportierte Code ist reines JavaScript und CSS und läuft offline.

## Selbst bauen

```bash
npm install
npm start          # Programm aus dem Quellcode starten
npm run dist       # Installer + portable .exe nach release/
```

Falls `npm start` meldet, dass Electron fehlt: `npm install-scripts approve electron` ausführen und danach `npm install` erneut.

**Eigene Effekte:** Jeder Effekt ist ein `FX.register({...})` in `app/effects/*.js`, mit Parametern und einer `run(el, o, H)`-Funktion.
Die `run`-Funktion darf nur `el`, `o` und `H` benutzen, weil sie beim Export 1:1 in den Website-Code kopiert wird.

---

<a name="english"></a>

## English

An offline Windows app for building cyberpunk-style web effects and exporting them as ready-to-use code for your website. No internet, no coding skills and no extra libraries needed.

![Cyber FX Studio](docs/synthwave.png)

➡️ **[Download the latest version](../../releases/latest)**: `Setup` is a regular installer, `Portable` is a single .exe that runs without installing.
The app is not code-signed, so on first launch Windows SmartScreen will warn you: click **"More info" → "Run anyway"**.

- **71 effects** in 5 categories: backgrounds, text effects, mouse & cursor, buttons & cards, overlays & filters
- Stack effects as **layers**, adjust every setting, and **hover any control for an explanation**
- **German and English** interface
- Preview at desktop, tablet and phone widths
- Save and open scenes as `.fxscene` files
- **Export** as a complete HTML page, as a snippet for an existing site (whole page or one section), or as JSON settings

Build from source: `npm install`, `npm start`, `npm run dist`.

## Lizenz / License

Code: [MIT](LICENSE). Die Sorasonic-Logos (`app/assets/sorasonic-logo*.png`) fallen nicht unter die MIT-Lizenz und dürfen nicht ohne Erlaubnis weiterverwendet werden.
The Sorasonic logos (`app/assets/sorasonic-logo*.png`) are not covered by the MIT license and may not be reused without permission.
