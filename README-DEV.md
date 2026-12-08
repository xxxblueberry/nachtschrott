# Scrap Buddies (Repo: nachtschrott) – Entwicklung

Der ursprüngliche Quellcode existiert nicht mehr; `index.html` wird aus lesbaren Quellen unter `src/` gebaut:

- `src/main.js` – Spiel-Code (formatiert)
- `src/flow.js` – neue Menüs ohne Scrollen (Start → Held → Arena → Waffe → Schwierigkeit),
  Einstellungen mit Reitern, Sammlung, Bild-Anleitung, Sterne-Freischaltungen (`UNL`) und Sprache (`L()`, `I18N`)
- `src/i18n-de-en.js` – erzeugt aus `tools/i18n/dict.py` (Deutsch → Englisch für ältere Spieltexte)
- `src/style.css`, `src/noir.css` – bestehende Styles; `src/kid.css` – neue Menüs, größere Schrift und Knöpfe
- `src/head.html`, `src/mid.html`, `src/tail.html` – HTML-Rahmen

Bilder und Schriften stehen in den Quellen als Platzhalter `__ASSET_n__`. `tools/build.py` schreibt sie als
eigene Dateien nach `assets/img/a<n>-<hash>.<ext>` und setzt relative Pfade ein. So bleibt `index.html` klein
(~1,2 MB) und der Browser lädt Bilder nach Bedarf.

## Arbeitsablauf

```bash
# ... src/*.js oder src/*.css bearbeiten ...
python3 tools/i18n/gen.py   # nur nach Änderungen an tools/i18n/dict.py
python3 tools/build.py      # baut index.html neu
python3 -m http.server 5178 # lokal testen
```

`src/assets/` (Base64-Quellen) ist nicht eingecheckt. Fehlt der Ordner, verwendet `build.py` die eingecheckten
Dateien aus `assets/img/`. Neue Bilder: Base64-Daten-URL in `src/assets/<n>.txt` ablegen und `__ASSET_<n>__`
im Code verwenden.

## CrazyGames

- SDK v3 wird nur geladen, wenn das Spiel in einem iframe läuft, auf einer CrazyGames-Domain liegt oder mit
  `?cg` / `?useLocalSdk` geöffnet wird (Zeitlimit 6 s, danach normal ohne SDK).
- `PLAT.store` speichert über `SDK.data`, sonst `localStorage`; ein vorhandener `NS_SAVE` wird einmalig übernommen.
- `gameplayStart/Stop` nur im echten Kampf (nicht in Menüs, Pause, Werkstatt oder im Hintergrund), `loadingStop` nach dem Laden.
- Gerätetyp kommt aus `SDK.user.systemInfo`. Keine Werbung, keine Vollbild-Knöpfe, keine Beenden-Seite.
- Service Worker und Manifest werden im iframe bzw. mit SDK nicht registriert.

## Freischaltungen (Sterne)

- Pro Arena: ★ ab Welle 5, ★★ ab Welle 10, ★★★ für den Boss in Welle 20 (nicht in Endlos-Modi).
- Arenen nacheinander: die nächste braucht ★★ auf der vorherigen. Endlos-Modi: ★★★ auf 3 Arenen.
- Waffen ab Sterne-Summe: Nagelfeger 0, Kreissäge 0, Donnerbüchse 1, Wetterstab 2, Frostglocke 4, Schleimspritze 6,
  Mondsichel 8, Nietenrepetierer 10, Mottenlaterne 12, Lichtgabel 15, Kurbelkanone 18, Schraubenknecht 21.
  Helden zusammen mit ihrer Startwaffe. Gesperrte Waffen erscheinen nicht in Werkstatt und Kapseln.
- Alte Spielstände bekommen Sterne einmalig aus Verlauf, Siegen und Bestwelle.

## Nur Querformat

Ist das Fenster höher als breit, deckt `#rotate-hint` (siehe `ORIENT` in `src/flow.js`) alles ab, der Kampf wird pausiert,
`#ui` und Canvas sind `inert`, Tasten werden ignoriert. Quer geht es mit dem Pause-Bildschirm weiter. Keine Vollbild-Taste;
`screen.orientation.lock` wird nur still versucht. Test: `node tools/tests/orientation.cjs`.

## Sprache

Englisch ist Standard, Deutsch in den Einstellungen wählbar (`settings.lang`, `<html lang>` passt sich an).
Neue Texte direkt mit `L("English", "Deutsch")` schreiben. Ältere deutsche Texte übersetzt `I18N` im DOM
(genaue Treffer, Zahlen als `#`, dann Teilstücke).

## Nachtschicht-Update

- Gegnerlimit: `enemyLimit`; Spawn-Rhythmus: `spawnPressure` (7 s Druck / 2 s reduzierte Spawns).
- Eliten: Wellen 5, 10, 15. Abschlussboss: 20; Endlos danach alle 10 Wellen.
- Schrottsturm: Wellen 4, 8, 12, 16 (im Endlosmodus alle vier Nicht-Boss-Wellen).
  Drei Sekunden Warnung, zehn Sekunden Schrumpfen, vier Sekunden Halten,
  zwei Sekunden Abzug. Schaden nur an Spielern, einmal pro Sekunde außerhalb.
- Arenen behalten IDs und Spielstände; die erste Arena heißt Schrotthof.
- Desktop-Menühintergrund: `assets/menu-workshop.webp` muss mit veröffentlicht werden.

### Browser-Funktionstest

Benötigt Node.js, das Paket `playwright` und Chromium. Zunächst lokal auf Port
5178 starten, dann `node tools/tests/nightshift.cjs` ausführen. Eine andere URL
kann als erstes Argument übergeben werden; `CHROMIUM_PATH` überschreibt den
Browserpfad. Optional speichert `SCREENSHOT_PATH` eine Sturm-Vorschau.
Der Test verwendet einen isolierten Browser-Spielstand und prüft Gegnerlimits,
Sturm/Schaden/Pause, Bossabschluss und Wiederaufnahme.
`node tools/tests/unlocks.cjs` prüft Sterne, Freischaltungen, Spielstand-Übernahme,
den Menüablauf ohne Scrollen (844×390) und die Sprache.

### Performance-Prüfung

`window.nachtschrott.metrics` enthält Frame-, Update- und Render-Zeiten.
Mit derselben Bildschirmgröße und denselben Gegnern vergleichen. Die Spiellogik läuft mit festem
Takt (1/60 s, höchstens 3 Schritte pro Bild); die Auflösung passt sich bei Auto-Qualität an die Bildzeit an
(im Menü begrenzt). Headless-
Messungen sind keine FPS-Garantie für einen Spieler-PC. Der Start erzeugt keine
stumme Synthesemusik mehr; Musik-Fallback wird nur bei Ladefehlern in kleinen
Abschnitten aufgebaut. Audio-Bänke laden mit zwei Decodier-Aufgaben gleichzeitig.

### Bossmuster und Schwierigkeitskorrektur

Vier Bosse haben eigene angekündigte Spezialangriffe: Schrottkreuz mit freien
Quadranten, Ofenringe mit einer Lücke, drei verzögerte Mondjagd-Einschläge und
ein langsam rotierendes Strahlenkreuz. Phasenwechsel entfernen noch ausstehende
Bodenwarnungen. Während der Erschöpfung erhalten Bosse 115 % Schaden, sonst
75 %.

`node tools/tests/bosses.cjs` prüft Muster, Warnzeiten, sichere Bereiche,
Phasenwechsel, Schadensfenster und Pause. Die bestehenden Nightshift-Tests
prüfen weiterhin Gegnerlimits, Sturm und Rundenabschluss.

Ein fester Vergleichsbuild mit sechs Stufe-IV-Waffen benötigte lokal ungefähr
32–55 statt 16–22 Sekunden pro Boss. Das ist ein automatisierter DPS-Vergleich
mit Unverwundbarkeit, keine Aussage über die Schwierigkeit sämtlicher Builds.
Das Normal-Balancing erhöht Gegner-LP und Angriffsdruck; die Gegnerlimits bleiben
bestehen. Weitere Feinabstimmung sollte anhand echter Läufe erfolgen.

### Phasen, Level und Lebensklau

Boss-LP skalieren beim Spawn mit sqrt(Spielerlevel / 20), begrenzt auf
0,85–2,5. Der Schadensfaktor steigt langsamer (sqrt dieses Faktors, 0,95–1,35).
Während des Kampfes wird nicht nachskaliert.

Schaden stoppt bei 67 % und 34 % Boss-LP, bis die aktuelle Phase mindestens
sechs Sekunden gedauert und ihren Spezialangriff beendet hat. Phase 3 schützt
entsprechend den letzten LP. Jede Phase beginnt mit dem eigenen Spezialangriff;
Phasenschutz wird im HUD benannt. Kein überschüssiger Schaden wird gespeichert.

Lebensraub zählt tatsächlichen Schaden ohne Overkill und hat je Spieler einen
waffenübergreifenden Puffer von 1 LP. Er regeneriert mit 2 % der maximalen LP
pro Simulationssekunde, höchstens 3 LP/Sek. Statusschaden heilt weiterhin nicht.
Regeneration und Heilgegenstände bleiben eigenständige Quellen. Die Boss-Tests
prüfen nun auch extremen Burst durch alle drei Phasen, begrenzte Levelskalierung
und 1.000 gleichzeitige sowie 6.000 anhaltende Lebensraubtreffer.
