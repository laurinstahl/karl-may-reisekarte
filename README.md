# Karl-May-Reiseatlas

Ein interaktiver, responsiver Kartenprototyp für Reisewege in Karl Mays Werken.

## Aktueller Stand

- Alle sechs Bände des Orientzyklus sind auswählbar, zusätzlich eine Gesamtansicht.
- Die Bandwahl, die Quellenfilterung und die Ortsliste sind miteinander verknüpft.
- Bandübergänge zeigen die erzählerische Fortsetzung statt sechs isolierter Karten.
- Der Ortsregister-Ausbau für Band 6 enthält 28 im Text auftauchende Orts-/Landschaftsnamen; unklare Namen bleiben ohne präzise Koordinate.
- Die Liste ist bewusst nicht als vollständig ausgegeben, solange die Volltextprüfung aller sechs Bände nicht abgeschlossen ist.
- Die Ortsliste und Karte reagieren auf die Band-Auswahl.
- Ortsanker sind bewusst als **vorläufig** markiert; Kapitelzuordnung und exakte Figurenroute werden erst nach Textprüfung als bestätigt ausgewiesen.

## Datenqualität und Grenzen

Die aktuelle Erweiterung ist die vollständige **Bandstruktur**, aber noch kein vollständiges Ortsregister aller sechs Bücher. Frühere Anker in den Bänden 1–5 sind weiterhin Arbeitsdaten und müssen noch am Primärtext geprüft werden. Der Band-6-Ausbau verwendet Ortsnamen aus der Hausschatz-Fassung und unterscheidet Romanname, moderne Entsprechung und unsichere Identifikation. Die Ortsliste zeigt Textstellen; ungeklärte Ortslagen erhalten keine präzise Kartenkoordinate. Nur die ausdrücklich belegten Teilstrecken Skutari–Antivari–Saloniki–Uskub werden derzeit als Route verbunden. Das ist noch keine vollständige Rekonstruktion des gesamten Reisewegs.

## Bände

1. Durch die Wüste
2. Durchs wilde Kurdistan
3. Von Bagdad nach Stambul
4. In den Schluchten des Balkan
5. Durch das Land der Skipetaren
6. Der Schut

## Aktueller MVP

- Karte mit geografischen Ortsankern im Orient
- Marker mit Kurzinfos und Ortsauswahl
- Ortsliste, Karten-Zoom und einfache Verlaufssteuerung
- responsive Darstellung für Desktop und Mobilgeräte

**Wichtig:** Die aktuellen Anker (Kairo, Suez, Sinai, Golf von Aqaba, Mekka) sind ein geografisches Arbeitsgerüst. Sie sind ausdrücklich keine verifizierte Figurenroute und noch nicht kapitelgenau aus dem Roman abgeleitet. Die gestrichelte Linie ist nur eine Orientierungsskizze.

## Lokal öffnen

`index.html` im Browser öffnen. Für Kartenkacheln und Kartenskripte ist eine Internetverbindung erforderlich.

## GitHub Pages veröffentlichen

Workflow liegt unter `.github/workflows/pages.yml`. Einmalig im Repository unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** auswählen. Danach wird bei Push auf `main` automatisch veröffentlicht.

## Quellen zur Textprüfung

- [Karl-May-Gesellschaft: Orientzyklus – Primärtexte und Textgeschichte](https://www.karl-may-gesellschaft.de/kmg/primlit/reise/orient/index.htm)
- [Karl-May-Gesellschaft: Der Schut – Hausschatz-Fassung](https://www.karl-may-gesellschaft.de/kmg/primlit/reise/orient/schut/schut-hs.htm)
- [Karl-May-Gesellschaft: Von Arnauten und Skipetaren – Diskussion historischer Ortsnamen und unsicherer Identifikationen](https://www.karl-may-gesellschaft.de/kmg/seklit/JbKMG/1994/247.htm)

- [Karl-May-Gesellschaft: Durch die Wüste](https://www.karl-may-gesellschaft.de/kmg/primlit/reise/orient/wueste/index.htm)
- [Karl-May-Wiki: Durch die Wüste](https://karl-may-wiki.de/index.php/Durch_die_W%C3%BCste_(GR1))
- [Project Gutenberg](https://www.gutenberg.org/files/29336/29336-h/29336-h.htm)

Nächster fachlicher Schritt: Orts- und Kapitelreferenzen anhand des Primärtexts belegen und die vorläufigen Anker durch belegte Stationen und getrennte Handlungsstränge ersetzen.
