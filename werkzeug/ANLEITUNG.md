# Video-Werkzeug „kurz gecheckt“

Ablauf für ein neues Video (Hochformat 1080x1920, 30 Bilder/s, etwa 30 Sekunden):

1. `bash setup.sh` (einmal je Umgebung; lädt Stimme, Schriften, Karten nach `lokal/`)
2. Sprechtext in `scripts.py` als `V["name"]` eintragen (kurze Sätze, Zahlen ausschreiben)
3. `HF_HUB_DISABLE_XET=1 OMP_NUM_THREADS=4 python3 -W ignore voice.py name` erzeugt Stimme, Zeiten (`name.json`) und Länge (`name.T`). Jede Zeile sollte mindestens 0.95 erreichen, sonst umformulieren.
4. Szenen in `name_s.js` schreiben, genau eine je Sprechszene. **Standardstil ist Rot-Schwarz (siehe unten), Vorlage: `kubarot_s.js`.** Alter bunter Stil nur auf Wunsch: `kuba_s.js`. Hilfen: `engine.js`. Kartendaten optional in `name_karte.js`.
5. Vorschau: `VORSCHAU=1 bash bauen.sh name x` und Bilder in `sh/` ansehen
6. `bash bauen.sh name ausgabename zielordner`
   Harter Beat, Standard zum rot-schwarzen Stil (ML = Musiklautstärke in dB, leiser falls die Stimme untergeht): `MUSIK=music_hart.py ML=-7 DUCK=10 bash bauen.sh ...`
7. Prüfen: ffprobe (Bilder = T x 30), `python3 asr.py datei.mp4`, Einzelbilder ansehen

Bildregeln: Banner bei y 104-196, Titel ab y 214, Text nicht unter y 1700, rechts Platz für TikTok-Knöpfe. Abspann mit Quellen, Stand und „Mit KI erstellt“.

## Stil Rot-Schwarz (Standard für alle neuen Videos, Wunsch des Nutzers vom 27.12.2026)

- Erste Zeile der Szenendatei: `// STIL: rot`, dann `BADGE='EILMELDUNG'` (nur frische Ereignisse), `'AKTUELL'` (Nachrichten) oder `'WISSEN'`, `BADGE2` = Datum oder leer, `CUT=[...]` = Szenen mit hartem Schnitt beim zweiten Satz. `stil_rot.js` wird dann automatisch eingebunden.
- Roter Verlauf (`redbg`), dunkle Szenen mit `redbg(540,900,'#5A070C','#250305')`, schwarze Silhouetten (`mono(()=>...)` färbt vorhandene Figuren ein), nur Rot, Schwarz, Weiß.
- Pro Bild höchstens zwei bis drei riesige Wörter mit `big(s, zeit, 'TEXT', y, größe, farbe)`: schwarz oder weiß auf Rot, weiß oder `R1` auf Dunkel. Ein neues Motiv etwa alle 2 bis 3 Sekunden, Zahlen hochzählen lassen.
- Titel ab y 440 (Oberkante nicht über y 240, sonst Überlappung mit dem Banner); Umlaute brauchen oben mehr Platz.
- Alles selbst zeichnen: keine fremden Fotos, Clips oder Musik, keine echten Personen nachbilden.
- Bei ernsten Themen mit Toten: ruhige Bilder, kein Effekt auf Opferzahlen.
- Bequemster Aufbau: `shots([[bild,bild],[bild],...])` mit einem Bild je Satz, `bild=(u,t,d,o)=>{...}` (u = Zeit im Bild, d = Satzlänge, o = Sprechbeginn). Titelpaar mit `T2(u,o,d,'ZEILE 1','ZEILE 2',{f:.5})`, das ordnet die Zeilen selbst an. Auf Karten `c1:WT,c2:'#FF8A7A'`, auf Dunkel `dk:1`. Ende: `abspann(['Quellen: ...'])`. Vorlagen: `bebenrot_s.js`, `polarrot_s.js`, `keltenrot_s.js`.
- Europa- und Deutschlandkarte: `node karte_bauen.js`, dann `cp europa_karte.js name_karte.js`; Hilfen `dmap`, `karte`, `KP`, `pin`.

## Eilmeldungen (Wunsch des Nutzers vom 27.12.2026: noch härterer Beat, andere Melodie, mehr Eilmeldung)

- Beat: `MUSIK=music_eil.py ML=-8 DUCK=12 bash bauen.sh ...` (168 BPM, Sirene am Anfang).
- In `name_s.js` zusätzlich `ALARM='EILMELDUNG   +++   KURZES THEMA'` setzen: blinkender Rahmen und Laufband (y 1722-1814, Texte darüber enden). Erstes Bild: `(u,t,d,o)=>eil(u,t)` zum gesprochenen „Eilmeldung!“.
- Nur bei wirklich frischen Ereignissen. Vorlage: `vodarot_s.js`.
- Bei Unglücken mit Vermissten oder Toten ruhig bleiben: `RUHIG=true` (kein Blinken, kein Wackeln), keine Sirene, kein `eil()`, Zahlen nicht hochzählen, Musik `STIMMUNG=ernst MUSIK=music.py ML=-9 DUCK=10`. Vorlage: `leverrot_s.js`.
- „Eilmeldung“ spricht die Stimme undeutlich („Einmeldung“): besser nur als Schrift zeigen.

## Nachrichtenüberblick („Das musst du heute wissen“)

- Vorlage `tag1228_s.js`: `thema(Nr, 'TITEL', 'fotoname', zeichnung, ['ZEILE 1','ZEILE 2'], [...])`, je Thema ein Bild im Rahmen, dazu Nummer und Fortschrittsbalken.
- Echte Fotos nur mit freier Lizenz (z. B. Wikimedia Commons), immer mit „Archivfoto“, Name und Lizenz. Einbau: `python3 foto_bauen.py NAME ORDNER kuba=datei.jpg|Name, CC BY 4.0`. Fehlt ein Foto, wird die Zeichnung gezeigt.
- Ältere Musik für den Überblick (30. und 31.12.2026): `MUSIK=music_trap.py ML=-8 DUCK=12 bash bauen.sh ...` (Trap mit 808-Bass, Hi-Hats und Glocken).
- Musik für alle neuen Videos ab 1.1.2027 (Wunsch vom 31.12.2026, Richtung „Matryoshka II“-Trend): `MUSIK=music_techno.py ML=-8 DUCK=12 bash bauen.sh ...` (eigener dunkler Techno, 144 BPM). Das Original von drenchrome nicht ins Video schneiden oder nachspielen, es ist geschützt.

## Titelbilder (Wunsch des Nutzers vom 2.1.2027)

- TikTok zeigt im Profil das erste Bild des Videos. `render.js` setzt darum in die ersten 3 Bilder automatisch das fertige Bild vom Ende des ersten Satzes. Anderer Zeitpunkt: `TITEL=2.3 bash bauen.sh ...`.
- Vor dem Bauen ansehen: `node render.js NAME titel` erzeugt `sh/titel_NAME.jpg` (vorher einmal mit `VORSCHAU=1` bauen).
- Tagesüberblick: eigenes Titelbild mit Foto, Datum und wichtigster Meldung. Vorlage ab jetzt `tag0102_s.js`; dort `TITEL_TAG={foto,datum,z1,z2}` jeden Tag anpassen. Fehlt das Foto, bleibt der rote Hintergrund.
- Beim Einplanen in Metricool zusätzlich `"videoCoverMilliseconds": 0` mitschicken (bei älteren Videos ohne Titelbild den Zeitpunkt eines fertigen Bildes, z. B. 2300).
