# Video-Werkzeug „kurz gecheckt“

Ablauf für ein neues Video (Hochformat 1080x1920, 30 Bilder/s, etwa 30 Sekunden):

1. `bash setup.sh` (einmal je Umgebung; lädt Stimme, Schriften, Karten nach `lokal/`)
2. Sprechtext in `scripts.py` als `V["name"]` eintragen (kurze Sätze, Zahlen ausschreiben)
3. `HF_HUB_DISABLE_XET=1 OMP_NUM_THREADS=4 python3 -W ignore voice.py name` erzeugt Stimme, Zeiten (`name.json`) und Länge (`name.T`). Jede Zeile sollte mindestens 0.95 erreichen, sonst umformulieren.
4. Szenen in `name_s.js` schreiben, genau eine je Sprechszene. Vorlage: `kuba_s.js` (Banner, Karte, Schiff, Flugzeuge, Kalender, Fahne, Abspann). Hilfen: `engine.js`. Kartendaten optional in `name_karte.js`.
5. Vorschau: `cat name_karte.js name_s.js > name.js; node render.js name shots` und Bilder in `sh/` ansehen
6. `bash bauen.sh name ausgabename zielordner`
   Harter Beat (ML = Musiklautstärke in dB, leiser falls die Stimme untergeht): `MUSIK=music_hart.py ML=-7 DUCK=10 bash bauen.sh ...`
7. Prüfen: ffprobe (Bilder = T x 30), `python3 asr.py datei.mp4`, Einzelbilder ansehen

Bildregeln: Banner bei y 104-196, Titel ab y 214, Text nicht unter y 1700, rechts Platz für TikTok-Knöpfe. Abspann mit Quellen, Stand und „Mit KI erstellt“.
