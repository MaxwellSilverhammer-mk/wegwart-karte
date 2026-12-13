# Wegwart-Karte

Pergament-Tische für die geteilte Welt „Oerik“ (Greyhawk, Kontinent Oerik auf dem Planeten Oerth), ein D&D-5e-Textabenteuer mit Claude als Spielleitung. Wer mitspielen will, beginnt im [Eingang nach Oerik](https://claude.ai/artifact/TBdN725HV7U3bjcmiFHiQg); dort stehen auch Regelbuch und Werkzeugkoffer, und die Tische lassen sich ausprobieren. Regelwerk, Werkstatt und die Vorlage für die Projektanweisungen liegen hier unter `docs/`. Alle zeigen nur, was die Figur weiß, und werden vorher mit derselben Prüfung freigegeben:

- **Kartentisch** (`karte.js`): Pergamentkarte mit Orten, Wegen und Reisezeiten, Gebieten, Küste und Notizen. Wer einen Ort antippt, sieht, was die Figur über ihn weiß, und die Karte zoomt hinein. Ein Knopf fragt die Spielleitung per `sendPrompt` nach dem Glossareintrag.
- **Gepäck** (`inventar.js`): Geldbeutel, Rationen, Traglast je Träger und die Dinge, die die Figur bei sich hat, jedes mit seinem Zeichen, seiner Seltenheit und seiner Marke und seinen Werten (Abschnitt „Gepäck“).
- **Logbuch** (`questlog.js`): Fristleiste mit Mondphasen aus dem Weltkalender, Termine, Aufträge mit Meilensteinen, Preis und Etappen, gegebenes Wort und Erfahrung; bei der Spielleitung prüft es, ob jeder offene Auftrag seinen Preis trägt (Abschnitt „Logbuch“).
- **Rast** (`rast.js`): Rastübersicht im Stil des Würfelkastens mit Trefferwürfeln, Lied der Erholung, Essen, Klassenfähigkeiten, Zaubern und Zaubervorbereitung (Abschnitt „Rast“).
- **Handel** (`handel.js`): Händlertisch mit einer Waage: Ware antippen oder auf die Schalen ziehen, die Münzen mit Wechselgeld legt der Tisch selbst auf; Daten in der Form des Gepäcks (Abschnitt „Handel“).
- **Titel** (`titel.js`): Titelbildschirm zu Beginn einer Sitzung, ein Ölgemälde, das sich selbst malt, mit Menü und Spielständen, ein Platz je Figur (Abschnitt „Titel“).
- **Kampf** (`kampf.js`): Kampfkarte mit einem Raster von 36 × 12 Feldern zu 1,5 m für Kämpfe, bei denen der Raum zählt (Regelwerk 12.6). Zeigt Gelände, Höhenlage mit Kanten, Deckung, Licht und nur die Wesen, die die Figur sieht; der Spieler tippt ein Feld an, sieht Weg, Entfernung, Klettern und Sprung, seit 1.2 auch die Reichweite seiner Waffe, die Felder, die Gegner bedrohen, Gelegenheitsangriffe am Weg, eine Lagezeile mit Deckung, Vorteil und Nachteil, die Initiativreihenfolge und Ziel und Uhren des Kampfes, seit 1.3 gezeichnete Kacheln je Bodenart, Schatten für die Höhe, Plaketten für Zustände, Waffen mit Modi und Zauber in eigener Zeile, seit 1.4 den blauen Rahmen seiner Bewegung, Pfeile zum Blättern, Auskunft zu jedem Wesen, Zauber mit Rettungswurf und seine TP im Kopf, seit 1.5 Bonusaktionen und Aufstehen, und baut seit 1.6 seinen Zug als Folge von Wegstücken, einer Aktion und einer Bonusaktion in der Reihenfolge der Tipps (Spurt und Rückzug als Aktionen, Geisterstein am aktuellen Stand, Zeichen der Schadensarten wie im Würfelkasten, der breite Knopf „Zug abschicken“), den er per `sendPrompt` schickt; seit 1.7 zeigt die Karte Spuren seit der letzten Karte, wer neu dazukam und wer außer Sicht geriet; seit 1.10 genügt es, die erste Karte eines Kampfes ganz zu schicken, jede weitere nennt, was sich geändert hat, der Rest liegt im Browser (Abschnitt „Kampf“). Seit 1.11 zeichnet sie auf Wunsch die zehn Kachelsets (`kacheln.js`).
- **Bühnen und Profile** (`buehne.js`, nur bei der Spielleitung): prüft feste Karten von Schauplätzen und die Kampfdaten einer Figur, schneidet Ausschnitte, lässt Verdecktes weg und schreibt die erste Karte eines Kampfes; die Daten selbst liegen wie die Spoilerdatei in der Ablage (Abschnitt „Bühnen und Profile“).
- **Szenenblatt** (`szene.js`, nur bei der Spielleitung): schlägt vor einer Antwort nach, was Regelwerk 3.1 verlangt, in einem Aufruf statt vieler grep-Läufe: zu den Namen einer Szene je Person wenige Zeilen aus Glossar, Geschichte, Logbuch, Lage, Werkbank, Notizen, Wissensbuch und Spoilerdatei, oder zu einer Frage die besten Stellen aus allen Quellen; oben die Lage, unten eine Prüfliste (Abschnitt „Szenenblatt“).
- **Antwortprüfung** (`antwort.js`, nur bei der Spielleitung): prüft eine fertige Antwort vor dem Absenden auf die Form nach Regelwerk 3 und auf das, was sich aus den Daten entscheiden lässt: Tarnname, Termine, Tote, Abwesende, Geschlecht, Anrede, 🎭 und Spoiler (Abschnitt „Antwortprüfung“).
- **Glossar** (`glossar.js`): alle Schlüsselwörter nach Personen, Gruppen, Orten, Dingen und Gerüchten, mit dem, was die Figur weiß, Posten für Posten mit Herkunft und Welttag, aus `02_glossar.md`, dem Glossar-Abschnitt des Spielstands in eigener Datei (Abschnitt „Glossar“). Die Knöpfe „Glossar … ↗“ der anderen Tische führen hierher. Dieselbe Datei füllt das Glossar im Spielerbuch.
- **Spielerbuch** (`seite/buch.html`, gebaut mit `seite/bauen.js`): eine Seite je Figur, ein Artefakt aus Dateien, mit Glossar, Logbuch, Gepäck, Karte und „Was bisher geschah“; die Tische sind eingebaut. Daneben die **Ablage** der Spielleitung (`seite/ablage.html`), ein zweites, nie geteiltes Artefakt (Abschnitt „Das Spielerbuch und die Ablage“).
- **Start** (`start.sh`, nur bei der Spielleitung): der erste Aufruf einer Sitzung; liest nur, prüft den Stand, probiert die Werkzeuge erst mit `--tests` und meldet, ob die Abschrift des Spielstands im Projekt vollständig ist, welche Zusagen offen sind und was aus dem Register fällig ist (Abschnitt „Werkzeuge holen“).
- **Wissensbuch** (`wissensbuch.js`, nur Prüfung): Wer weiß was im Revier, Figur für Figur mit Herkunft und Welttag, als `wissensbuch.md` in der Ablage oder als Abschnitt der Spoilerdatei; die Prüfung sperrt Wissen ohne Weg (Abschnitt „Wissensbuch“).

## Aufruf

```html
<h2 class="sr-only">Karte: Rund um Rohrdorf</h2>
<div id="karte">Karte lädt …</div>
<script>var KARTE={titel:'Rund um Rohrdorf', stand:'Stand: Tag 8', orte:[…], wege:[…]}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/karte.js';document.head.appendChild(s);</script>
```

Die Datei wird aus einem Skript heraus nachgeladen, nicht über ein geschriebenes `<script src>`-Tag: Das Tag kam im Visualizer-Widget nicht an, das eingefügte Skript lädt (geprüft am 19.10.2026).

## Weltraster

- 1 Einheit ist 1 Stunde zu Fuß, etwa 4,5 km. Nullpunkt (0, 0) ist Monmurg, die zuerst vermessene Stadt, x wächst nach Osten, y nach Süden. Ein Hexfeld der Greyhawk-Karte (30 Meilen) sind 10 Einheiten.
- Eine Lage, die einmal festgelegt ist, bleibt. Jede Figur sieht denselben Ort an derselben Stelle.
- Die Karte ist eine Skizze: Die Reisezeiten an den Wegen gelten, die Abstände sind ungefähr.

## Felder

| Feld | Inhalt |
|---|---|
| `titel`, `stand` | Kartusche mit Maßstab; `titelEcke`: `ol`, `ul` (Standard), `or`, `ur` |
| `kartenquelle`, `trassenname` | Legendentexte für rote Tinte („Karte des Vogts“) und die geplante Trasse |
| `ausschnitt` | `[xMin, yMin, xMax, yMax]`; Orte außerhalb erscheinen als Randzeiger mit Reisezeit |
| `orte[]` | `id`, `name`, `x`, `y`, `art`, `bekannt`, `notiz`; `quelle` (wer es erzählt hat, Pflicht bei `gehoert`), `namen` (weitere Schreibweisen aus dem Spielstand, nur für die Prüfung); dazu `beschriftung` (Zeilenumbruch mit `\n`), `lage` (Wunschseite: `r`, `l`, `o`, `u`, `or`, `ol`, `ur`, `ul`), `rang` (2 = erst beim Zoomen), `zeigerLage: 'u'` (Randzeiger unter dem Weg) |
| `wege[]` | `von` und `nach`, oder `von` und `bis: [x, y]`, oder `punkte`; dazu `art`, `bekannt`, `quelle`, `zeit`, `ueber` (Zwischenpunkte), `trasse` (geplante Straße), `pfeil`, `rang`, `zeitBei` (0 bis 1), `zeitSeite` (1 oder −1) |
| `gebiete[]` | `art`, `punkte`; dazu `name`, `beschriftung: [x, y]`, `groesse`, `sperren`, `nebel` (Nebelbänke im Wald) |
| `kueste` | `linie` von Kartenrand zu Kartenrand, `meer` (`s`, `n`, `o`, `w`); dazu `name`, `beschriftung` |
| `notizen[]` | `text` oder `zeilen: [{text, tinte, durch}]`; Lage über `x`, `y` oder `ort` (sucht einen freien Platz daneben); dazu `tinte` (`kohle`, `varrin`), `durch`, `verwischt`, `rang` |

- Ortsarten: `stadt`, `furt`, `gasthaus`, `pfahldorf`, `dorf`, `gut`, `haus`, `wehr`, `pfahl`, `echsen`, `toterbaum`, `hain`, `steine`, `ruine`, `stelle`, `punkt`
- Wegarten: `strasse`, `damm`, `knueppeldamm`, `wasser`, `graben`, `pfad`, `unvermessen`
- Gebietsarten: `sumpf`, `totholz`, `wald`, `berge`, `felder`, `mangroven`
- `bekannt`: `gesehen` (Kohle), `karte` (rote Kanzleitinte), `gehoert` (gestrichelt, Name kursiv). Ohne gültiges `bekannt` wird ein Ort oder Weg nicht gezeichnet.

## Beschriftung

Für Ortsnamen und Wegzeiten sucht der Kartentisch selbst eine freie Stelle; `lage` und `zeitBei` sind nur Wünsche. Gebietsnamen, Küste und Notizen mit `x` und `y` stehen fest. Was `rang: 2` trägt, erscheint erst beim Hineinzoomen oder auf breiten Bildschirmen.

## Darstellung

Pergament, Tinte und Gelände bleiben im hellen und dunklen Modus gleich, das Pergament wird im dunklen Modus etwas gedämpft. Schriften: EB Garamond und IM Fell English von Google Fonts, sonst Georgia.

## Gepäck

```html
<h2 class="sr-only">Inventar: Probefigurs Gepäck</h2>
<div id="gepaeck">Gepäck lädt …</div>
<script>var INVENTAR={titel:'Probefigurs Gepäck', stand:'Stand: Tag 8', geld:{ga:3, sm:5}, traeger:[…]}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/inventar.js';document.head.appendChild(s);</script>
```

| Feld | Inhalt |
|---|---|
| `titel`, `stand` | Kopf des Pergaments; `figur` (Name, frei) |
| `geld` | Rechenmünzen (Regelwerk 7.5): `pm` Platin, `ga` Gold, `em` Elektrum, `sm` Silber, `km` Kupfer |
| `muenzen` | die Namen dieser Münzen im Land der Figur, aus dem Landeseintrag der Chronik (Regelwerk 20.3): `{ga: ['Goldadmiral', 'Goldadmirale'], …}`, je Münze Einzahl und Mehrzahl; ohne Angabe heißen sie nach dem Metall. Das Gepäck und der Händlertisch zeigen sie |
| `esser` | wie viele von den Rationen essen (Standard 1); daraus „reicht X Tage“ |
| `traeger[]` | `id`, `name`, `art` (`figur`, `gefolge`, `lasttier`, `reittier`, `lager`), `dinge[]`; dazu `namen`, `staerke` und `faktor` (Traglast nach Regelwerk 9.5: STÄ × Faktor × 2,5 / 5 / 7,5 kg; Lasttiere Faktor 2), `ort` |
| `dinge[]` | `name`, `art`; dazu `namen`, `anzahl`, `kg` (je Stück), `ikone` (ein Zeichen aus der Sammlung, sonst rät der Tisch), `seltenheit` (`gewoehnlich`, `ungewoehnlich`, `selten`, `sehr_selten`, `legendaer`), `marke` (`siegel`, `beschaedigt`, `benannt`, `unbekannt`), die Werte `angriff` („+4“), `schaden` („1W8+2 Hieb“), `zweihand` („1W10+2“), `reichweite` („24/96 m“), `rk`, `merkmale` (Liste, etwa `['Laden', 'zweihändig']`), `vorrat` (`[jetzt]` oder `[jetzt, höchstens]`: Ladungen, Munition, Meter Seil, Seiten Tinte) mit `einheit`, `wirkung` (was es regeltechnisch tut, kurz), `zustand` („zerbrochen“, „nass“), außerdem `wortlaut` (Text eines Schriftstücks) und `glossar` (Stichwort für den Knopf „Glossar …“). `notiz`, `herkunft` und `quelle` nimmt der Tisch an, zeigt sie aber nicht (seit 2.0): Was die Figur über ein Ding weiß, steht im Glossar. |

- Arten der Dinge: `waffe`, `ruestung`, `kleidung`, `kostuem`, `instrument`, `werkzeug`, `schreibzeug`, `licht`, `seil`, `behaelter`, `schlafzeug`, `tierbedarf`, `boot`, `ration`, `proviant`, `trank`, `papier`, `brief`, `karte`, `zeichen`, `andenken`, `fund`, `wertsache`, `spiel`, `sonstiges`. Sie bestimmen Zeichen und Gruppe.
- Rationen sind Dinge der Art `ration`; der Kopf zählt sie je Träger. Ein `lager` (etwas, das nicht im Gepäck ist) ist eingeklappt.
- Jede Zeile zeigt das Zeichen des Dings auf einem runden Plättchen, den Namen mit dem Zustand darunter, rechts den wichtigsten Wert (Vorrat, sonst Schaden, sonst RK) und das Gewicht; eine Anzahl über 1 steht am Plättchen. Antippen öffnet ein Fenster mit dem Plättchen groß, allen Werten, den Merkmalen, bei Schriftstücken dem Wortlaut (eingeklappt) und dem Glossarknopf. Die Rationen oben zeigen eine Reihe Brote.
- **Zeichen:** Ein Zeichen ist ein Strichbild wie die Zeichen des Würfelkastens (24 × 24, Strich 2, runde Enden, in Tintenfarbe): 35 Tabler Icons (MIT) und 35 eigene im selben Stil, alle in `seite/zeichen.js`. Ohne `ikone` rät der Tisch das Zeichen aus Art und Namen (Dolch, Säbel, Armbrust, Köcher, Laterne, Tinte, Schlüssel, Schlafsack …; „Bogen“ nur bei Waffen), sonst gilt die Art. Vorhanden: schwert, dolch, saebel, axt, kolben, keule, speer, glefe, bogen, armbrust, bolzen, koecher, schild, ruestung, kettenhemd, kleidung, mantel, kostuem, verkleidung, laute, floete, trommel, horn, glocke, seil, kerze, laterne, fackel, decke, schlafsack, netz, rucksack, schlauch, werkzeug, striegel, boot, kette, kompass, schluessel, ration, fisch, kraut, schale, trank, flasche, brief, zettel, siegel, rolle, karte, buch, tinte, feder, wachs, kohle, beutel, muenze, ring, juwel, perle, band, band-blau, flagge, scheibe, seide, schwimmer, tuch, karten, buendel, punkt. Eigene Bilder je Stück gibt es nicht mehr (bis 2.1 `pixel`); was ein Stück besonders macht, sagen Seltenheit und Marke.
- **Seltenheit** (`seltenheit`, wie bei D&D Beyond): färbt den Ring des Plättchens und den Namen: ungewöhnlich grün, selten blau, sehr selten violett, legendär orange; gewöhnlich bleibt Tinte (Standard, auch ohne Feld). Im Fenster steht sie als Wert.
- **Marke** (`marke`): ein kleines Zeichen unten rechts am Plättchen: `siegel` (roter Wachspunkt: gesiegelt), `beschaedigt` (Riss), `benannt` (goldener Stern: ein Stück mit Namen oder Geschichte, Erbstück, Geschenk, Beweisstück), `unbekannt` (Fragezeichen: Wirkung noch nicht bekannt). Höchstens eine je Ding; das Fenster nennt sie beim Namen.
- **Sammlung pflegen:** Der Block zwischen `ZEICHEN-ANFANG` und `ZEICHEN-ENDE` steht wörtlich in `seite/zeichen.js`, `inventar.js` und `handel.js`. Ein neues Zeichen kommt in `seite/zeichen.js` (Pfade im Raster 24 wie bei Tabler), dann `node seite/zeichen.js --einbauen`; `node seite/zeichen.js --bogen bogen.html` schreibt einen Bogen zum Ansehen. `test/inventar.test.js` prüft, dass die drei Fassungen gleich sind.
- Der Händlertisch zeigt dieselben Plättchen; Gepäckdaten im Chat (Inventar hier, Händlertisch) sind dieselben wie im Spielerbuch.

## Logbuch

```html
<h2 class="sr-only">Questlog: Probefigurs Logbuch</h2>
<div id="logbuch">Logbuch lädt …</div>
<script>var QUESTLOG={titel:'Logbuch', stand:'Stand: Tag 8', heute:8, frist:28, welttag:8, auftraege:[…]}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/questlog.js';document.head.appendChild(s);</script>
```

| Feld | Inhalt |
|---|---|
| `titel`, `stand`, `heute` | Kopf; `heute` ist der Tag, wie das Abenteuer ihn zählt |
| `frist`, `fristText` | Tag der Frist und wofür; ohne Frist zeigt die Leiste die Tage um heute |
| `welttag` | Welttag von heute. Daraus rechnet das Logbuch Datum und Mondphasen (Regelwerk 8.1). |
| `ep` | `[Stand, Grenze, Stufe]`, z. B. `[900, 2700, 4]` |
| `termine[]` | `tag`, `text`; dazu `quelle`, `mond` (`voll`, `dunkel`, `zunehmend`, `abnehmend`) |
| `auftraege[]` | `id`, `titel`, `art` (`haupt`, `neben`, `gemeinde`, `faden`, `gefahr`), `status` (`offen`, `erledigt`, `gescheitert`, `ruht`); dazu `von`, `fuer` (bei einem Nebenauftrag: der Gefährte, dessen Ziel es ist), `frist`, `lohn`, `text`, `quelle`, `glossar` (Liste), `meilensteine[]` (unten), `etappen[]` mit `text`, `erledigt`, `gescheitert`, `notiz`, `quelle` |
| `auftraege[].meilensteine[]` | `name`, `stufe` (`klein`, `mittel`, `gross`), `ep` (der genannte Preis, eine ganze Zahl über 0), `status` (`offen`, `erledigt`, `gescheitert`, `verfallen`); dazu `bedingung` (woran man sieht, dass er erfüllt ist; Pflicht, solange er offen ist), `welttag` (wann er erfüllt wurde), `quelle` |
| `wort[]` | `text`, `status` (`offen`, `gehalten`, `eingeloest`, `gebrochen`); `an` (wem die Figur ihr Wort gab) oder `von` (wer ihr sein Wort gab) |

**Aufträge und Preise** (Regelwerk 11.3 und 4.5, seit Logbuch 1.1). Ein Auftrag (`haupt`, `neben`, `gemeinde`) trägt mindestens einen Meilenstein mit Preis; ein Faden und eine Gefahr tragen keinen. Das Logbuch zeigt je Meilenstein Name, Bedingung, Stand und Preis („+250 EP“), den Gemeindeauftrag in eigener Gruppe und bei `fuer`, für wen ein Ziel zählt. Die Regel prüft die Spielleitung, bevor sie ein Logbuch veröffentlicht:

```sh
node questlog.js --pruefe 02_questlog.json   # auch .md mit json-Block oder daten/tische.json des Spielerbuchs; Ende 1 bei Fehlern
```

- **Fehler:** ein offener oder ruhender Auftrag ohne Meilenstein mit Preis; ein Faden oder eine Gefahr mit Meilenstein; ein Preis, der keine ganze Zahl über 0 ist; ein offener Meilenstein ohne Bedingung. Erledigtes und Gescheitertes von vor 4.11 bleibt, wie es ist.
- **Hinweise:** ein Preis, der zu keiner Preisstufe der heutigen oder einer früheren Stufe der Figur passt (ein einmal genannter Preis bleibt, darum zählen frühere Stufen mit; bei `fuer` gilt die Stufe des Gefährten, dort schweigt die Prüfung); `fuer` bei einem Auftrag, der kein Nebenauftrag ist; ein erfüllter Meilenstein ohne `welttag`; mehr als fünf offene Aufträge mit Preis neben dem Hauptauftrag (Regelwerk 10.3).
- `require('./questlog.js').preis(stufe, 'klein' | 'mittel' | 'gross')` nennt den Preis: die Schwelle einer leichten, mittleren oder schweren Begegnung der Stufe (Regelwerk 12.2) mit dem Tempo aus Regelwerk 11.1, also mal 3 auf Stufe 1 und 2, mal 2 auf Stufe 3 und 4, ab Stufe 10 halbiert. Auf Stufe 4 sind das 250, 500 und 750 EP.
- Dieselben Regeln laufen in `pruefen.js` mit, und `seite/bauen.js --dateien` schreibt kein Logbuch, das sie bricht.

## Rast

Plant kurze und lange Rast. Trefferwürfel würfelt der Spieler einzeln wie am Tisch, das Lied der Erholung und Heilzauber würfelt der Kasten mit; Heldenmut lässt einen Trefferwürfel neu werfen. Dazu Essen, Versorgung von Tieren und Gefolge, Klassenfähigkeiten, Zauber während der kurzen Rast oder vor und nach der langen, und Zaubervorbereitung. Das Ergebnis geht als „Rast #nr · …“ an die Spielleitung; die Nummer teilt sich den Zähler mit dem Würfelkasten (Repository wegwart-wuerfel). Die Rast liegt hier, weil sie zu den Tischen des Spiels gehört; sie braucht keine Spoilerprüfung, denn sie zeigt nur Werte vom Bogen und den Zustand der Figur.

```html
<h2 class="sr-only">Rast: Probefigur in der Alten Eiche</h2>
<div id="rast">Rastübersicht lädt …</div>
<script>var RAST={nr:7,figur:'Probefigur',ort:'Alte Eiche',tp:[15,21],tw:[2,3,8],kon:1,plaetze:[[3,4],[2,2]],lied:{name:'Lied der Erholung',w:6}}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/rast.js';document.head.appendChild(s);</script>
```

| Feld | Inhalt |
|---|---|
| `nr`, `figur`, `tp`, `tw` | Pflicht. `tp: [aktuell, Maximum]`, `tw: [frei, gesamt, Seiten]` oder eine Liste davon (mehrere Klassen) |
| `kon` | KON-Modifikator für Trefferwürfel |
| `ort`, `erschoepfung`, `hunger` | Anzeige; `hunger: [Tage ohne Essen, Grenze]` |
| `plaetze` | je Grad `[frei, Maximum]`; `pakt: [frei, Maximum, Grad]` für Paktmagie (kehrt bei kurzer Rast zurück) |
| `ressourcen[]` | `name`, `frei`, `max`, `rast` (`kurz` oder `lang`: wann sie zurückkommt) |
| `lied` | `name`, `w`: zusätzlicher Würfel bei kurzer Rast, wenn Trefferwürfel ausgegeben werden (Song of Rest) |
| `faehigkeiten[]` | `name`, `rast` (`kurz`, `lang`, `beide`), `art` (`heilung` mit `wuerfel`, `mod`; `plaetze` mit `summe`, `bisGrad` wie Arcane Recovery; `pool` mit `frei`, `max`, `einheit` wie Lay on Hands; `hinweis`), `text` |
| `zauber[]` | `name`, `grad`, `wann` (`kurz`: während der kurzen Rast, `vor`/`nach`: vor oder nach der langen), `ziele` (Anzahl), `heilung`, `mod`, `hoeher` (Würfel je Grad darüber), `ritual`, `wirkung` |
| `ziele` | wer in der Nähe ist (für Zauber und Fähigkeiten); die Figur steht immer dabei |
| `vorbereiten` | für Zauberklassen: `anzahl`, `liste` (`[[Name, Grad], …]`), `vorbereitet`, `immer` |
| `essen` | `rationen` (dabei), `gepaeck` und `traeger` (bei Tier oder Gefolge), `heute` (schon gegessen), `mahlzeit` und `preis` (Essen vor Ort) |
| `versorgung[]` | `name`, `text`, `standard` (vorausgewählt, Standard ja): Tiere und Gefolge |
| `kurz`, `lang` | `true` oder ein Sperrgrund als Text (z. B. höchstens eine lange Rast in 24 Stunden) |
| `start` | `'lang'`, um mit der langen Rast zu öffnen |
| `held` | `true`, wenn die Figur Heldenmut hat |

Beispielnachrichten: „Rast #7 · Kurze Rast · Trefferwürfel 2 × W8+1: 5+1, 3+1 = 10 · Lied der Erholung W6: 4 · TP 8 → 21/21 · Trefferwürfel übrig 0/3 · isst eine Ration“ und „Rast #8 · Lange Rast · isst vorher eine Ration · danach Aid (Grad 2) auf die Probefigur, Jost und die Stute · Stute versorgt (Hafer oder Weide)“. Die lange Rast ist ein Plan: Was in der Nacht geschieht und was am Morgen zurückkommt, erzählt die Spielleitung.

## Handel

Der Händlertisch ist eine Waage auf Pergament. Links liegt, was die Figur gibt, rechts, was der Händler gibt. Antippen legt ein Stück auf die Schale, Antippen auf der Schale nimmt es zurück; mit der Maus lässt es sich sofort ziehen, mit dem Finger nach kurzem Halten, damit der Chat sich weiter scrollen lässt. Die Waage kippt nach dem Wert der Ware, dann legt der Tisch die Münzen selbst auf, mit Wechselgeld aus Beutel und Kasse, bis sie im Lot steht. Reicht der Beutel nicht, bleibt sie schief; reicht die Kasse nicht, bleibt der Händler den Rest schuldig. „Handschlag“ schickt das Ergebnis als „Handel #nr · …“ an die Spielleitung, „Feilschen“ den Korb, um jeden Betrag; die Nummer teilt sich den Zähler mit dem Würfelkasten. Die Regeln dazu stehen im Regelwerk (10.1, 4.9).

```html
<h2 class="sr-only">Handel: Probefigur bei Ilse in Rohrdorf</h2>
<div id="handel">Auslage lädt … Falls nicht, schreib Handel.</div>
<script>var HANDEL={nr:4,ort:'Rohrdorf',stand:'Stand: Tag 8',haendler:{name:'Ilse',art:'Krämerin',kasse:{ga:3,sm:18,km:40},waren:[…]},gepaeck:{geld:{ga:12,sm:3},traeger:[…]}}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/handel.js';document.head.appendChild(s);</script>
```

| Feld | Inhalt |
|---|---|
| `nr` | Nummer wie beim Würfelkasten |
| `ort`, `stand`, `hinweis` | Kopf des Pergaments; `hinweis` ist ein Satz der Spielleitung, etwa zu Preisen vor Ort |
| `haendler` | `name`, `kurz` (Rufname für „Ilse gibt“), `art` (Krämerin, Wirt …), `kasse` (Münzen wie im Gepäck: was der Händler heute zahlen kann), `waren[]`, `gefeilscht` (`true`, wenn in diesem Besuch schon gefeilscht wurde; dann fehlt der Knopf), `glossar` (Stichwort für den Knopf „Glossar …“) |
| `waren[]` | `name`, `art` (wie im Gepäck), `preis` (Münzen `{ga, sm, km}`, Text „1 GA 5 SM“ oder eine Zahl in GA), `anzahl` (ohne: genug), `kg` (je Stück), `notiz` |
| `gepaeck` | das Gepäck der Figur in der Form von `tische/gepaeck` (inventar.js): `geld`, `traeger[]` mit `dinge[]`. Träger der Art `lager` zählen nicht. Dazu je Ding `ankauf`: was dieser Händler dafür zahlt, und `ankaufNotiz`. Ohne `ankauf` kauft er es nicht; der Tisch zeigt es eingeklappt. |
| `korb` | `{kauft: {Name: Anzahl}, verkauft: {Name: Anzahl}}`: legt Waren schon auf die Waage, etwa nach dem Feilschen |

- Die Preise rechnet die Spielleitung vorher aus (Liste, Ort, Neigung, Feilschen); der Tisch rechnet nur zusammen. Neigung, Härte und Lager des Händlers kommen nicht in die Daten, denn alles in den Daten kann der Spieler lesen (Regelwerk 4.8). Die Kasse zeigt der Tisch offen.
- Gekauftes zählt für die Traglast der Figur (`staerke`, `faktor` am Träger der Art `figur`, wie im Gepäck).
- Wechselgeld: Wer genau zahlen kann, zahlt genau; sonst der kleinste Betrag, zu dem es Wechselgeld gibt, mit den wenigsten Münzen. Kann keiner wechseln, bleibt der Rest beim Händler. Ein Händler zahlt nie zu viel: Kann er nicht genau zahlen, bleibt er den Rest schuldig.

Beispielnachrichten: „Handel #4 · bei Ilse, Rohrdorf · kauft 2 × Ration (1 GA), Kerze (1 KM) · verkauft Kartenspiel (2 SM, 5 KM) · zahlt 1 GA · bekommt 2 SM, 4 KM zurück · Beutel danach 11 GA, 5 SM, 4 KM · trägt danach 16,5 kg (unbelastet)“ und „Handel #5 · feilscht bei Ilse, Rohrdorf · Korb: kauft Kerze (1 KM) · Wert 1 KM gegen nichts“. Nach dem Feilschen stellt die Spielleitung den Würfelkasten (Überzeugen) und danach den Tisch neu, mit den neuen Preisen, dem Korb und `gefeilscht: true`. Der Händlertisch braucht wie die Rast keine Prüfung durch pruefen.js; die Spielleitung liest Waren und Notizen selbst gegen die Spoilerdatei. Ins Spielerbuch kommt er nicht. `test/handel.test.js` prüft die Rechnung an der erfundenen Welt (`test/handel-beispiel.js`).

## Titel

Der Titelbildschirm steht am Anfang jeder Sitzung (Regelwerk 4.10). Ein Ölgemälde malt sich selbst, grob bis fein: eine Weltlandschaft Oeriks in der Dämmerung unter den Monden Luna und Celene, vorn eine Wegkreuzung mit Wegweiser und Laterne, in der Ferne Gebirge und Meer, zuletzt die Goldlettern „Die Wege von Oerik“. Darunter das Menü: **Spiel laden** öffnet die Spielstände, ein Platz je Figur mit Datum und Lunas Phase, Ort, Frist und Erfahrung, dazu ein freier Platz; „Laden“ schickt „Spiel laden: <Name>“. Nennt `bild` eine Adresse, steht das Bildnis der Figur als Miniatur im Hochformat links neben ihrem Namen (seit Titel 1.1). Daneben stehen der Link zum Spielerbuch, die Befehle als Knöpfe (jeder schickt sein Wort) und „Wie wird gespielt?“, das „(Wie wird gespielt?)“ schickt. Das Menü geht sofort; das Bild braucht auf dem Handy etwa zehn Sekunden, bei reduzierter Bewegung erscheint es fertig.

```html
<h2 class="sr-only">Titelbildschirm: Die Wege von Oerik</h2>
<div id="titel">Titelbild lädt … Falls nicht, schreib „Spiel laden“.</div>
<script>var TITEL={fuss:'Regelwerk 4.1 · Welttag 9 · 9. Patchwall 576 CY', buch:'https://claude.ai/artifact/…', befehle:['Questlog','Glossar','Karte','Inventar'], figuren:[{name:'Probefigur', zeile:'Barde 2 · Reisende', ort:'Rohrdorf, Alte Eiche', datum:'9. Patchwall 576', tageszeit:'Abend', welttag:9, frist:[9,28,'Die Brücke bei Rohrdorf'], ep:[450,900,3,300], sitzung:4, held:true, bild:'data:image/webp;base64,…'}]}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/titel.js';document.head.appendChild(s);</script>
```

| Feld | Inhalt |
|---|---|
| `figuren[]` | je eigener Figur ein Platz: `name` (Pflicht), `zeile` (Klasse und Stufe, Herkunft), `ort`, `datum`, `tageszeit`, `welttag` (daraus Lunas Phase, Regelwerk 8.1), `frist: [heute, Frist, wofür]`, `ep: [Stand, Grenze, nächste Stufe, Grenze der jetzigen Stufe]` (der Balken läuft von der jetzigen Stufe an), `sitzung` (die zuletzt beendete), `held` (`true` bei Heldenmut), `laden` (was „Laden“ schickt, sonst „Spiel laden: <name>“), `bild` (Adresse des Bildnisses, siehe unten) |
| `bild` | Adresse eines Bildnisses der Figur: Kopf und Schultern im Hochformat 3 : 4, etwa 150 × 200 px, als WebP oder PNG; der Platz zeigt es mit 64 × 85 px links neben dem Namen, `object-fit: cover`. Die Adresse muss auf `cdn.jsdelivr.net` liegen (ein fester Commit eines öffentlichen GitHub-Repositorys), denn das Widget sperrt alle anderen Quellen; wo die Bildnisse liegen, sagt Regelwerk 4.10. Lädt das Bild nicht, verschwindet der Rahmen, und der Platz sieht aus wie ohne `bild` |
| `buch` | Link zum Spielerbuch; ohne ihn fehlt der Knopf |
| `befehle` | Befehle als Knöpfe, z. B. `['Questlog', 'Glossar', 'Karte', 'Inventar']` |
| `fuss` | eine Zeile unter dem Menü, etwa Regelwerk, Welttag und Datum |
| `einfuehrung` | `false` blendet „Wie wird gespielt?“ aus (für Spieler ohne Einführung, Regelwerk 4.1) |
| `frei` | Text des freien Platzes (sonst „Für eine neue Figur oder einen Nachfolger“); `false` blendet ihn aus |

- Was in `TITEL` steht, kann der Spieler lesen: nur eigene Figuren, nur aus dem Spielstand (Regelwerk 4.8, 4.10). pruefen.js prüft den Titel nicht.
- Im Chat stehen nur die vier Zeilen. Szene, Malwerk (Pinselstriche in vier Lagen nach Hertzmann, Relief, Lasur und Firnis) und Lettern stecken ganz in `titel.js`; die Lettern sind aus IM Fell (Igino Marini, SIL Open Font License 1.1) als Pfade eingebacken und brauchen keine Schrift. Das Menü nutzt IM Fell English von Google Fonts, das `titel.js` selbst nachlädt, sonst Georgia. `canvas[data-fertig]` zeigt, dass das Bild fertig ist.
- Ohne `sendPrompt` (etwa in einer Vorschau außerhalb des Chats) sagt ein Hinweis, was ein Knopf im Spiel schicken würde.
- `node test/titel.test.js` lädt den Titel mit diesem Aufruf in Chromium (Playwright) und prüft Menü, Spielstände, Bildnis (auch eins, das nicht lädt), Nachrichten und das fertige Bild an einer erfundenen Figur.

## Kampf

Die Kampfkarte ist ein Pergamentraster für Kämpfe, bei denen der Raum zählt (Regelwerk 12.6): 36 Felder breit, 12 hoch, 1 Feld = 1,5 m, Spalten 1 bis 36, Zeilen A bis L. Sie zeigt Gelände, Höhenlage, Türen, Deckung, Licht und die Wesen, die die Figur sieht, nichts anderes (Regelwerk 4.8). Seit 1.6 baut der Spieler seinen **Zug als Folge von Schritten**, in der Reihenfolge, in der er sie tut (PHB: die Bewegung darf beliebig geteilt werden, Aktion und Bonusaktion stehen irgendwo dazwischen, nur die Summe zählt): Ein Tipp auf ein Feld ist ein **Wegstück** vom aktuellen Stand dorthin; danach ist das der neue Stand, der blaue Rahmen zeichnet sich von dort neu mit dem Rest der Bewegung (gestrichelt, wenn Spurt gewählt ist; die Felder gold getönt), der Stein der Figur bleibt am Ausgangsfeld, ein **Geisterstein** (Umriss) steht am aktuellen Stand, die Wegstücke sind eine gestrichelte Spur mit Punkten an den Stationen. Je Stück rechnet die Karte Entfernung (jedes Feld 1,5 m, auch diagonal; schwieriges Gelände und Wasser zählen doppelt, eine Ebene hinauf kostet ein Feld extra, Gegner versperren den Weg, durch Gefolge geht es hindurch), Klettern, Sprung und Gelegenheitsangriffe (rotes Dreieck am Weg; je Gegner einmal im ganzen Zug). Ein Tipp auf eine Waffe oder einen Zauber und dann auf einen Stein ist die **Aktion**, ausgeführt vom aktuellen Stand (die erste Waffe wartet von Anfang an, gestrichelt umrandet; ein Tipp auf die wartende Waffe wechselt ihren Modus); danach kann man weiterziehen. Ein Tipp auf eine Bonusaktion und dann auf einen Stein ist die **Bonusaktion**, ebenso vom aktuellen Stand. Höchstens eine Aktion und eine Bonusaktion: Die übrigen Knöpfe werden blass, mit dem Grund als Tipp; ein Tipp auf die gewählte nimmt sie wieder aus dem Zug (bei einer Waffe mit Modi wechselt er den Modus). **Spurt** und **Rückzug** sind Aktionen in der Aktionszeile (PHB): Spurt gibt die Bewegung noch einmal dazu, Rückzug nimmt den folgenden Wegstücken die Gelegenheitsangriffe; weitere Aktionen ohne Ziel (Hilfe, Ausweichen) kommen aus `aktionen[]`. Die **Zweitwaffe** ist nur wählbar, wenn die Aktion ein Angriff mit einer leichten Waffe ist (`waffen[].leicht`); neben einem Zauber (auch dem Zielsicheren Schlag) oder einer Waffe ohne `leicht` ist sie blass. Liegt die Figur, steht **„steht auf“** als erster Chip in der Folge (halbe Bewegung, hebt „Nachteil: du liegst“ auf); abgewählt bleibt sie liegen und kriecht (jedes Feld zählt doppelt). **„Zurück“** nimmt den letzten Schritt weg (ein Tipp auf den Geisterstein das letzte Wegstück); ohne Wegstück „bleibt“ die Figur auf ihrem Feld.

Unter der Karte steht, von oben nach unten und nichts anderes: die **Werkzeuge** in einer schmalen Zeile (`−`, `+`, „Zur Figur“, „Gefahr“, „Legende“); die **Infozeile** nur für das, was die Karte nicht zeigen kann (die Auskunft zum angetippten Wesen: Art, Feld, Entfernung vom aktuellen Stand, Reichweite, Wunde, Zustände, Notiz, bedrohte Felder; „Da steht schon jemand“; „so weit kommst du nicht“, mit dem Hinweis auf Spurt; ein Sprung, Ungewisses, Deckung am Zielfeld; seit 1.8 auf Verlangen die **Hilfezeile**: wer einen Knopf etwa 400 ms hält, mit dem Finger oder der Maus, liest einen Satz zu ihm („Rückzug ist eine Aktion: die Wegstücke danach lösen keine Gelegenheitsangriffe aus.“), und das Loslassen wählt dann nichts; kein stehender Erklärtext, keine Höhe in Worten, die zeigen Schatten, Schilder und Höhenmarken); die **Lagezeile** zum Angriff, nur mit Ziel (Waffe mit Bonus und Würfeln, Entfernung, Deckung, Vorteil und Nachteil mit Gründen, grün bei Vorteil, rot bei Nachteil, die Regel zu jedem Posten als Tipp an der Zeile; SG und RK kommen nicht vor); die Zeile **Aktion** (Waffen mit ihrem Modus-Zeichen, Zauber, Spurt, Rückzug, `aktionen[]`, jeder Knopf mit dem **Zeichen seiner Schadensart**: dieselben 13 Umrisse, die der Würfelkasten je Schadensart zeigt, oder ein Zeichen für Rettungswurf, Heilung, Wirkung; gewählt und mit Ziel gold, wartet auf Ziel gestrichelt, nicht mehr erlaubt blass); die Zeile **Bonusaktion** ebenso; der Kasten **Zug** mit der Folge als Chips in Zugreihenfolge (Weg blau, Aktion gold, Bonusaktion gold gestrichelt, Gelegenheitsangriff rot), „Zurück“, „Weg 7,5 von 9 m“, darunter der Freitext und darunter der breite Knopf **„Zug abschicken“** über die ganze Breite; die **Legende** eingeklappt ganz unten (nur, was auf dieser Karte vorkommt). Nach dem Senden bleibt der Kasten stehen, alles andere wird blass. Über der Karte stehen Ziel, Uhren und Lage des Kampfes, die TP der Figur und die **Reihenfolge** der Initiative (wer vor der Figur steht, hat in dieser Runde gehandelt und ist grau; ein Tipp auf einen Stein dort zählt wie auf der Karte). Vier Pfeile am Kartenrand blättern dorthin, wo die Karte weitergeht; auf dem Handy ist die Karte vergrößert (mindestens 36 Pixel je Feld) und scrollt, der Rahmen ist 520 Pixel hoch. Seit 1.7 zeigt die Karte **Spuren seit der letzten Karte**: Ein Wesen, dessen Zug die Figur gesehen hat, trägt `vorher: [x, y]`, und die Karte zeichnet einen blassen Pfeil vom alten zum neuen Feld mit einem gestrichelten Ring am alten; wer seit der letzten Karte dazukam, trägt `neu: true` und eine Marke „neu“ am Stein; wer außer Sicht geriet, bleibt mit `gesehen: false` als Schatten dort stehen, wo die Figur ihn zuletzt sah (bedroht nichts, versperrt nichts, kein Ziel; die Auskunft sagt es). Alles davon nur, was die Figur gesehen hat (Regelwerk 4.8). Seit 1.8 (Stufe C) tragen die Spielsteine **Formen neben Farben**: die Figur ein Kreis mit goldenem Ring, Gefolge ein Kreis, Gegner eine Raute, Unbeteiligte ein dünner Kreis (heller Kern, dünner Rand, dunkle Schrift), Tiere ein abgerundetes Quadrat; Kürzel, Wundringe, Plaketten, Höhenmarke, „neu“, die Ringe der Ziele und der gestrichelte Schatten außer Sicht sitzen auf jeder Form, und dieselben Formen stehen in der Reihenfolge und in der Legende. Die drei Blässen sind unterscheidbar: außer Reichweite ist der ganze Stein blass, aus dem Kampf (bewusstlos, versteinert, tot) ist er grau, außer Sicht gestrichelt mit durchscheinendem Kern. Notizen können eine **Aufgabe über Runden** tragen (`fortschritt: [2, 3]`): das Schild sagt „Tür 2/3“ und zeigt einen Balken, der sich füllt. Die Spur der Wegstücke hat einen hellen Saum, damit sie auch über Wasser und Planken zu sehen ist; Höhenschilder bleiben in ihrer Fläche (die Schrift wird kleiner, zuletzt fällt das „m“), statt in Nachbarfelder zu ragen. Vor dem Initiativewurf eines geplanten Kampfes (Hinterhalt, Verteidigung) gibt es die **Aufstellung**: `aufstellung: [{x, y}]` tönt Felder blau; die Figur und jedes Wesen der Ihren mit `aufstellen: true` stehen als Chips in einem Kasten „Aufstellung“, ein Tipp auf einen Chip oder einen Stein wählt, wer gesetzt wird, ein Tipp auf ein blaues Feld setzt ihn dorthin (die Figur zuerst, danach ist der Nächste dran, der noch nicht steht; besetzte und graue Felder sagt die Infozeile), und der breite Knopf schickt „Aufstellung: Probefigur auf 12/D, Jost auf 13/D“, sobald alle auf blauen Feldern stehen (vorher ist er blass und nennt, wer fehlt). In diesem Zustand zeigt die Karte weder Aktion noch Bonusaktion noch den Kasten „Zug“, nur die Aufstellung, die Werkzeuge und die Auskunft zu Gegnern samt ihren Zonen; die Spielleitung würfelt danach die Initiative und stellt die Karte ohne `aufstellung` neu.

Seit 1.9 gibt es die **Kampfbilanz**: Nach dem Kampf stellt die Spielleitung die Karte mit `runde: 'vorbei'` und `bilanz` neu, und über der Karte steht eine Tafel wie der Abschluss eines Kampfes im Taktikspiel: der Ausgang als Überschrift und ein Satz der Spielleitung, die Gegner mit ihrem Stein (gefallen grau mit Kreuz, ergibt sich mit weißer Fahne, geflohen gestrichelt, dazu die Plakette ihres Stands) und ihren EP, die Summe zählt hoch, mit den Anteilen; dann Beute, Gefangene, Wunden (Balken je Figur und Gefolge, gold unter der Hälfte, rot unter einem Viertel), Verbrauch und Zeit als Plättchen, und Knöpfe, die das Nächste in den Chat schicken („Durchsuchen“, „Weiter“). Weder Aktion noch Bonusaktion noch Zug; Steine geben weiter Auskunft, die Karte zeigt die Lage. Alles kommt aus den Daten der Spielleitung, die Karte rechnet nur die Summe.

Seit 1.10 gibt es die **Karte im Browser**: Trägt eine Karte `kampf` (die Kennung des Kampfes, etwa `pf-s19-1`: Kürzel der Figur, Sitzung, Nummer), legt kampf.js sie im Browser ab (`localStorage`) und zeigt, was sich aus allen Karten dieses Kampfes bis zu ihrer `nr` ergibt. Nur die erste Karte bringt Boden, Höhe und Figur mit; jede weitere nennt, was sich geändert hat. Was nicht genannt ist, gilt weiter; Felder oben überschreiben, `null` löscht. `wesen` werden nach `id` ergänzt: `{id:'r1', feld:'20/H', zustand:'verwundet'}`; wer nicht genannt ist, steht noch da, und die Figur bringt ihre Waffen aus dem Browser mit. Wer sich bewegt hat, bekommt seine Spur von selbst (beide Felder standen schon auf einer Karte; `vorher: null` nimmt sie weg, die eigene Figur hat keine), wer dazukommt, seine Marke „neu“. `hinweis`, `aufstellung` und `bilanz` gelten nur auf der Karte, die sie nennt. Abgelegt werden die Karten selbst, nicht ihr Stand: Scrollt der Spieler zurück oder öffnet er den Chat neu, laufen alte Widgets noch einmal, zeigen, was bis zu ihrer Nummer galt, und drehen nichts zurück. Die `nr` muss darum in jedem Aufruf stehen und steigen. Es bleiben die letzten sechs Kämpfe. Liegt die erste Karte nicht im Browser (ein anderes Gerät, gelöschte Daten, ein Browser, der nichts speichert), zeigt die Karte einen Hinweis und den Knopf „Karte noch einmal ganz schicken“, der „(Karte ganz: pf-s19-1)“ schickt, von sich aus schickt sie nichts. Eine Karte mit `kampf` meldet außerdem **Schreibfehler** über der Karte (falsche Zeilenlänge, fehlende Zeilen, unbekannte Zeichen, ein Wesen ohne Namen oder Feld, meist eine falsche `id`), mit demselben Knopf, denn die Spielleitung sieht das Widget nicht. Die Antwort auf diesen Satz ist die ganze Karte mit dem Stand der Lage und `ganz: true`: Sie fängt neu an, was davor lag, auch der Fehler, zählt nicht mehr. Ohne `kampf` bleibt alles wie in 1.9, Zeichen für Zeichen, bis auf die Sichtlinie durch Ecken (Lagezeile, unten). Am 2. November 2026 auf dem Handy des Weltenhüters geprüft: Widgets einer Unterhaltung teilen sich `localStorage` und `IndexedDB` über mehrere Antworten; `sessionStorage` gilt je Widget, und ein altes Widget antwortet nicht auf `postMessage`.

Seit 1.11 gibt es die **Kachelsets** aus „Kacheln der Kampfkarte“: Trägt eine Karte `gelaende`, zeichnet das Set den Boden, und dieselbe Zeile sieht im Wald anders aus als im Sumpf. Was ein Zeichen kostet und welche Deckung es gibt, steht am Zeichen und ist in allen Sets gleich; das Set gibt ihm nur Bild und Namen: `:` kostet doppelt und heißt im Schnee Tiefschnee, in den Bergen Geröll. Die Karte holt dafür `kacheln.js` von ihrem eigenen Stand, nur wenn eine Karte `gelaende` trägt (510 KB, übertragen rund 145 KB), und zeichnet Steine, Raster, Reichweiten und Spur darüber wie immer. Lädt die Datei nicht, nimmt die Karte ihre alten Kacheln, und der Zug geht trotzdem. Ohne `gelaende` bleibt die Karte Pixel für Pixel, wie sie war.

Der Knopf schickt die **Zugzeile**, die Folge von links nach rechts: „Kampf #7 · Probefigur: steht auf · nach 19/H (3 m) · Angriff: Langschwert, beidhändig auf Goswin (1,5 m) · nach 22/G (4,5 m) · verlässt Goswin: Gelegenheitsangriff · Bonusaktion: Healing Word auf Rolf (6 m) · Weg 7,5 von 9 m · <was sie sonst tut>“; mit Spurt „… · Spurt · nach 30/G (9 m) · Weg 13,5 von 18 m“; je Wegstück dazu „klettert 1,5 m“ oder „springt 3 m hinab“; die Aktion mit ihrer Lage („Angriff: Dolch, geworfen auf Räuber 2 (7,5 m; lange Reichweite; halbe Deckung)“, „Zauber: Dissonant Whispers auf Räuber 2 (3 m; Rettungswurf WEI SG 12)“, außer Reichweite „Angriff: Langschwert auf Goswin (außer Reichweite: 6 m, Langschwert reicht 1,5 m)“); Aktionen ohne Ziel als „Spurt“, „Rückzug“, „Aktion: Hilfe“; ohne Wegstück „Probefigur: bleibt auf 4/E · …“, liegend ohne Aufstehen „kriecht nach 10/F (1,5 m)“ und „bleibt liegen auf 4/E“; ohne angetipptes Ziel steht die wartende Waffe oder der Zauber trotzdem in der Zeile („· Zauber: Zielsicherer Schlag mit Langschwert, beidhändig“, seit 1.3.1), eine wartende Bonusaktion als „Bonusaktion: Dolch (Zweitwaffe) (ohne Ziel)“; ohne `waffen` und `zauber` das angetippte Wesen als „Ziel: Räuber 2 (3 m, 3 m höher)“. Die Spielleitung liest die Folge von links nach rechts und erzählt sie so; die Reaktionen der Gegner fallen an der Stelle, an der sie stehen. Die Nummer teilt sich den Zähler mit dem Würfelkasten. Die Spielleitung zieht alle anderen und stellt die Karte nach jeder Runde neu.

```html
<h2 class="sr-only">Kampfkarte: Keller der Alten Eiche, Runde 2</h2>
<div id="kampf">Kampfkarte lädt … Falls nicht, frag nach der Lage als Text.</div>
<script>var KAMPF={nr:7,titel:'Keller der Alten Eiche',runde:2,stand:'Stand: Tag 8, Nacht',figur:'pf',boden:['####################################','#..........#.....o..~~~~~~~~~......#',…],hoehe:['000000000000000000000000000000000000','000000000000000000000000000000000000',…],wesen:[{id:'pf',name:'Probefigur',kurz:'PF',art:'figur',x:4,y:5,bewegung:9},{id:'r1',name:'Räuber 1',art:'gegner',x:14,y:3,zustand:'verwundet'}],licht:[{x:8,y:3,hell:4,daemmer:8}],notizen:[{x:12,y:4,text:'Tür'}]}</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/kampf.js';document.head.appendChild(s);</script>
```

| Feld | Inhalt |
|---|---|
| `nr` | Nummer wie beim Würfelkasten |
| `titel`, `runde`, `stand`, `hinweis` | Kopf der Karte; `hinweis` ist ein Satz der Spielleitung zur Lage („Die Fackel brennt noch.“), kein Erklärtext zur Bedienung |
| `figur` | `id` des Wesens, das der Spieler zieht; ohne `figur` das erste mit `art: 'figur'` |
| `spalten`, `zeilen` | Größe des Rasters, Standard 36 und 12; `ursprung: [sp, 'A']` beschriftet einen Ausschnitt mit den Nummern des Ganzen (etwa `[37, 'A']` für die rechte Hälfte eines großen Raums) |
| `boden[]` | eine Zeichenkette je Zeile von oben nach unten, ein Zeichen je Feld, seit 1.3 jedes eine gezeichnete Kachel: `.` Steinboden · `=` Planken, Steg, Deck · `e` Erde, Lehm, Weg · `g` Gras, Wiese · `+` Tür · `/` Treppe, Rampe · `:` Geröll, Trümmer (schwieriges Gelände) · `d` Dickicht, Schilf (schwierig) · `,` seichtes Wasser (schwierig) · `m` Schlamm (schwierig) · `i` Eis (schwierig, glatt) · `~` tiefes Wasser (schwimmen) · `o` Fass, Kiste, Mauerrest, Brustwehr (halbe Deckung, drüber ist schwer) · `O` Baum, Pfeiler, Karren (Dreiviertel-Deckung, nicht betretbar) · `#` Wand, Fels · `x` Hindernis · `?` oder Leerzeichen: nicht zu sehen (Nebel) · `^` erhöht (alte Schreibweise für Ebene 1, siehe `hoehe`). Fehlt `boden`, ist alles Steinboden; fehlt ein Zeichen, ist das Feld nicht zu sehen. Die Kachel soll den Raum ohne Legende lesbar machen: Wasser ist blau mit Wellen (seicht hell), Gras grün mit Halmen, Erde ockerfarben mit Krümeln, Planken mit Fugen, Wand aus Mauerwerk. |
| `hoehe[]` | die Höhenlage, dieselben Zeilen wie `boden`, ein Zeichen je Feld: eine Ziffer `0` bis `9` ist die Ebene (1 = 1,5 m), ein Buchstabe `a` bis `j` dieselbe Ebene (`a` = 0, `b` = 1, …) als Rampe oder Treppe: von einer Nachbarebene kostet ein Schritt dorthin (oder von dort) nichts extra. Fehlt `hoehe` oder ein Zeichen, liegt das Feld auf Ebene 0; `^` im Boden zählt als Ebene 1. Böschungen sind Ebenen mit Schatten; Rampe und Treppe nur dort, wo es Stufen gibt. |
| `wesen[]` | `id`, `name` (Beinamen in `notiz`, nicht hier: die Zugzeile schreibt den Namen), `kurz` (bis drei Zeichen auf dem Spielstein, sonst Initialen), `art` (`figur`, `gefolge`, `gegner`, `npc`, `tier`), `x` (Spalte, 1 bis 36), `y` (Zeile, 1 bis 12, A = 1), `groesse` (Felder je Seite, 1 bis 4), `zustaende[]` (seit 1.3, feste Wörter mit Plakette, unten), `zustand` (freier Text in Infozeile und Tipp; „verwundet“, „verletzt“, „angeschlagen“ geben einen goldenen Wundring, „schwer verletzt“, „schwer verwundet“, „sterbend“ einen roten, „tot“ ein Kreuz und einen blassen Stein; Wörter wie „am Boden“, „bewusstlos“, „ergibt sich“ werden als Zustände erkannt), `notiz`; seit 1.7 `vorher: [x, y]` (das Feld auf der vorigen Karte, wenn die Figur den Zug gesehen hat; auch `{x, y}`), `neu: true` (seit der vorigen Karte dazugekommen) und `gesehen: false` (außer Sicht geraten: ein Schatten am letzten bekannten Feld); seit 1.8 `aufstellen: true` bei Gefolge, Tieren und Unbeteiligten, die sich in der Aufstellung mit setzen lassen (die Figur immer, Gegner nie); seit 1.4 `tp: [jetzt, max]` (bei der Figur im Kopf als Zahl und Balken, bei jedem Wesen Wundstufe daraus: unter der Hälfte angeschlagen, unter einem Viertel schwer verletzt, 0 bewusstlos; bei Gegnern nur, wenn die Figur es wissen darf); bei der Figur `bewegung` in Metern (Standard 9), `schwimmen: true` (Wasser kostet dann nicht doppelt), seit 1.2 `waffen[]`, seit 1.3 `zauber[]`, seit 1.5 `bonus[]`, seit 1.6 `aktionen[]` (unten); bei einem Tier `zahm: true`, wenn die Figur durch sein Feld gehen darf; seit 1.2 bei jedem Wesen `reichweite` in Metern (Standard 1,5; Spieß, Glefe und große Wesen 3), so weit die Figur sie erkennt, und bei Gegnern `bewegung` als Schätzung. Die Höhe eines Wesens ist die seines Felds (bei großen Wesen die des Ankerfelds oben links). |
| `zustaende[]` (seit 1.3) | je Wesen die Zustände mit fester Plakette am Rand des Spielsteins (bis drei, dann „+n“), dieselbe in der Reihenfolge und in der Legende; Wortschatz des Lagebilds 1.2: `geblendet`, `taub`, `unsichtbar`, `versteckt` (Sinne, tinte), `vergiftet` (grün), `brennt` (rot), `bezaubert`, `verängstigt`, `gepackt`, `festgesetzt`, `gelähmt`, `betäubt`, `kampfunfähig`, `bewusstlos` (Kontrolle, violett), `versteinert`, `liegend`, `ergibt sich` (weiße Fahne), `flieht` (Haltung, braun), `konzentriert` (blau), `inspiriert` (gold). Wer `bewusstlos`, `gelähmt`, `betäubt`, `kampfunfähig` oder `versteinert` ist, ist wehrlos (Lagezeile: Vorteil); wer das ist, sich ergibt oder flieht, bedroht kein Feld und löst keinen Gelegenheitsangriff aus. `bewusstlos` und `versteinert` zeichnen den Stein blass. |
| `waffen[]` (seit 1.2) | bei der Figur, je Waffe: `name`, `bonus` (Angriffsbonus), `schaden` („1W8+2“), `typ` (Schadensart; sie bestimmt das Zeichen am Knopf: `Hieb`, `Stich`, `Wucht`, `Feuer`, `Kälte`, `Blitz`, `Schall`, `Säure`, `Gift`, `nekrotisch`, `gleißend`, `psychisch`, `Energie` wie im Würfelkasten, Groß- und Kleinschreibung egal; Unbekanntes bekommt gekreuzte Klingen), `reichweite` in Metern: eine Zahl für Nahkampf (1,5; Spieß 3), `[normal, lang]` für Fernkampfwaffen (leichte Armbrust `[24, 96]`, Dolch geworfen `[6, 18]`); seit 1.6 `leicht: true` für eine leichte Waffe (PHB): nur neben der Angriffsaktion mit ihr ist die Zweitwaffe wählbar. Seit 1.3 dazu `modi[]`, je Modus `name` und, was er anders macht (`schaden`, `reichweite`, `bonus`, `typ`): `{name:'Langschwert', bonus:4, typ:'Hieb', reichweite:1.5, modi:[{name:'einhändig', schaden:'1W8+2'}, {name:'beidhändig', schaden:'1W10+2'}]}`, `{name:'Dolch', bonus:4, schaden:'1W4+2', typ:'Stich', leicht:true, modi:[{name:'Nahkampf', reichweite:1.5}, {name:'geworfen', reichweite:[6, 18]}]}`; `modus` wählt vor (Index, Standard 0). Ein Knopf je Waffe trägt das Zeichen der Schadensart und das des Modus (eine Faust einhändig oder Nahkampf, zwei Fäuste beidhändig, Fadenkreuz geworfen oder Schuss; `zeichen: 'faust'`, `'faeuste'`, `'kreuz'` überschreibt die Erkennung am Namen), ein Tipp auf die wartende oder gewählte Waffe wechselt den Modus. Die erste Waffe wartet von Anfang an; alles aus dem Bogenauszug im Spielstand, nichts aus der Spoilerdatei. Ohne `waffen` und `zauber` gibt es keine Lagezeile und kein Reichweitenquadrat. `zauber: true` an einer Waffe gilt weiter (alte Schreibweise für einen Zauber in der Waffenzeile). |
| `zauber[]` (seit 1.3) | bei der Figur die Zauber des Kampfes in derselben Aktionszeile, Felder wie bei `waffen` (`name`, `bonus`, `schaden`, `typ`, `reichweite`): `{name:'Starry Wisp', bonus:4, schaden:'1W8', typ:'gleißend', reichweite:18}`. Seit 1.4 auch ohne Angriffswurf: `rettung:'WEI'` und `sg:12` für einen Zauber mit Rettungswurf (`{name:'Dissonant Whispers', rettung:'WEI', sg:12, schaden:'3W6', typ:'psychisch', reichweite:18, wirkung:'halb bei Erfolg; muss mit seiner Reaktion fliehen'}`; die Lagezeile nennt dann Rettungswurf, Schaden und Wirkung und rechnet nur Reichweite und Sichtlinie, die Zugzeile „Zauber: Dissonant Whispers auf Räuber 2 (3 m; Rettungswurf WEI SG 12)“), `heilung:'2W4+2'` für Heilung, `wirkung` als freier Text für alles andere. Das Zeichen am Knopf ist die Schadensart, sonst das Herz (Heilung), der Schild (Rettungswurf ohne Schaden) oder die Funken (Wirkung). Der SG ist der eigene Zauber-SG vom Bogen, kein verdeckter Wert. `mit: 'waffe'` macht einen Zauber, der mit der gewählten Waffe geführt wird (Zielsicherer Schlag): Reichweite und Schaden kommen von der Waffe in ihrem Modus (die zuletzt angetippte Waffe, unterstrichen markiert), `typ` und `bonus` vom Zauber, wo er sie nennt; die Zugzeile sagt „Zauber: Zielsicherer Schlag mit Langschwert, beidhändig auf Räuber 2 (…)“. Ein Zauber ist keine Angriffsaktion: die Zweitwaffe bleibt daneben blass. Healing Word gehört unter `bonus`. |
| `bonus[]` (seit 1.5) | bei der Figur ihre Bonusaktionen, je `name`, `art` (`heilung`, `inspiration`, `waffe` für die Zweitwaffe, sonst `frei`), `ziel` (ein Wort oder eine Liste: `gefolge`, `figur` für sie selbst, `gegner`, `npc`, `tier`, `jedes` für alle samt ihr selbst, `keins`; Standard `jedes`, bei `waffe` `gegner`, bei `frei` `keins`), `reichweite` in Metern (Standard 18; bei `waffe` die der Waffe), bei `waffe` der Name der Zweitwaffe aus `waffen` (`waffe: 'Dolch'`; Bonus, Schadensart und Nahkampfreichweite kommen von ihr, der Schaden ohne Modifikator, PHB), `heilung` („2W4+2“) und `wirkung` als freier Text: `{name:'Healing Word', art:'heilung', ziel:'jedes', reichweite:18, heilung:'2W4+2'}`, `{name:'Bardische Inspiration', art:'inspiration', ziel:['gefolge','gegner','npc','tier'], reichweite:18, wirkung:'W6; ein Wesen, das dich hört'}`, `{name:'Dolch', art:'waffe', waffe:'Dolch'}`. Eine eigene Zeile unter der Aktion; ein Tipp wählt die Bonusaktion (gestrichelt: wartet), und der **nächste Tipp auf einen Stein** (Karte oder Reihenfolge, auch die Figur selbst) wählt ihr Ziel, vom aktuellen Stand aus; ein unpassendes Wesen sagt die Infozeile; danach wählen Tipps wieder das Ziel der Aktion. Sie steht in der Folge, wo sie getippt wurde, auch vor der Aktion. Die Zweitwaffe (`art: 'waffe'`) ist nur wählbar, wenn die Aktion ein Angriff mit einer Waffe mit `leicht: true` ist (sonst blass, Tipp „nur neben einer leichten Waffe und der Angriffsaktion“); fällt die Aktion aus dem Zug, fällt sie mit. |
| `aktionen[]` (seit 1.6) | bei der Figur weitere Aktionen ohne Ziel, je `name` und `wirkung` (Text für den Tipp), freiwillig `zeichen` (ein Schlüssel der Zeichen: `rettung`, `heilung`, `wirkung`, … sonst die Hand): `[{name:'Hilfe', wirkung:'Vorteil für den Nächsten, der das Ziel angreift'}, {name:'Ausweichen', wirkung:'Angriffe gegen dich mit Nachteil, GES-Rettungswürfe mit Vorteil'}]`. Sie stehen hinter Spurt und Rückzug in der Aktionszeile; die Zugzeile sagt „Aktion: Hilfe“. Spurt und Rückzug kennt die Karte selbst, sie gehören nicht hierher. |
| `ziel`-Regel (seit 1.5) | `ziel` im Kopf nur, wenn das Ziel eindeutig ist: die Figur hat es selbst gesagt oder ein Auftrag gibt es vor; sonst weglassen, das Feld ist freiwillig (Regelwerk 12.6). |
| `reihenfolge[]` (seit 1.2) | die `id`s der sichtbaren Wesen in Initiativreihenfolge; verborgene fehlen (4.8). Die Leiste zeigt sie über der Karte (seit 1.8 jeden Stein in der Form seiner Art), die Figur markiert, alle davor grau (haben in dieser Runde gehandelt), alle danach kommen noch; ein Tipp auf einen Stein zählt wie ein Tipp auf der Karte. Vor dem Initiativewurf (Aufstellung) fehlt sie. |
| `ziel`, `uhren[]`, `lage[]` (seit 1.2) | Kopf der Karte: `ziel` ein Satz, wie die Figur das Ziel des Kampfes versteht („Die Tür halten, bis Jost die Leiter hat“); `uhren` je `name` und `rest` in Runden (0 heißt „jetzt“); `lage` kurze Umstände nach 9.7 und 12 („dämmrig“, „Starker Wind: Fernkampf mit Nachteil“). Nur, was die Figur weiß. |
| `licht[]` | `x`, `y`, `hell` (Felder helles Licht), `daemmer` (Felder Dämmerlicht); nur Darstellung |
| `notizen[]` | `x`, `y`, `text`: ein kurzer Vermerk im Feld, als Schild („Treppe“, „Tür, zu“); seit 1.8 `fortschritt: [2, 3]` (auch `{ist, von}`) für eine Aufgabe über Runden: das Schild sagt „Tür 2/3“ und trägt einen Balken, der sich füllt (grün, wenn voll); der Tipp am Schild nennt „Tür: 2 von 3“ |
| `bilanz` (seit 1.9) | die Kampfbilanz, meist mit `runde: 'vorbei'`: `ausgang` (Überschrift, Standard „Der Kampf ist vorbei“), `satz`, `gegner[]` je `{id` oder `name, stand, ep, text}` (`stand`: `gefallen`, `ergibt sich`, `geflohen`, `entkommen`, `gefangen`, `überlistet`, `verschont`, `bewusstlos`; `text` ersetzt den Stand in Worten; ein `id` holt Stein und Form aus `wesen`), `ep` (die Summe; fehlt sie, die Summe der Gegner-EP), `anteile[]` je `{name, ep}` oder ein Text, `beute[]`, `gefangene[]`, `verbrauch[]` je Text oder `{text, zeichen, weg}` (`zeichen` aus der Sammlung, etwa `stich`, `muenzen`, `suchen`, `wirkung`; `weg: true` färbt rot: verbraucht), `wunden[]` je `{id` oder `name, tp: [jetzt, max], text}` (fehlen sie, die Figur und ihr Gefolge mit `tp` aus `wesen`), `zeit` (Text), `knoepfe[]` je `{text, prompt, haupt}` (Standard nur „Weiter“). Nur, was die Figur weiß und die Spielleitung freigibt: EP nach 11.2, Beute erst, wenn genommen (10.2); keine Schadenszahlen. |
| `aufstellung[]` (seit 1.8) | die Felder, auf die sich die Figur und die Ihren vor dem Initiativewurf stellen dürfen, je `{x, y}` (auch `[x, y]`): blau getönt mit Rahmen. Solange das Feld gesetzt ist (und die Figur da), zeigt die Karte statt Aktion, Bonusaktion und Zug den Kasten „Aufstellung“ mit einem Chip je Stein (die Figur, dazu jedes Wesen mit `aufstellen: true`) und dem breiten Knopf, der „Aufstellung: Probefigur auf 12/D, Jost auf 13/D“ schickt, sobald alle mit allen ihren Feldern auf blauen Feldern stehen. Nach dem Initiativewurf stellt die Spielleitung die Karte ohne `aufstellung` und mit `reihenfolge` neu. Geplante Kämpfe nach W 22.3 (Hinterhalt, Verteidigung); ein Kampf, der die Figur überrascht, hat keine Aufstellung. |
| `kampf` (seit 1.10) | die Kennung des Kampfes, etwa `pf-s19-1`: Kürzel der Figur, Sitzung, Nummer. Sie macht die Karte zu einer Karte im Browser (oben). Sie muss eindeutig sein: Zwei Kämpfe mit derselben Kennung würden ineinander gefaltet. |
| `ganz` (seit 1.10) | `ganz: true`: Alles, was gilt, steht auf dieser Karte; was davor lag, zählt nicht mehr. Für die erste Karte (`buehne.js --karte` schreibt es selbst) und die Antwort auf „(Karte ganz: …)“. |
| `feld` (seit 1.10) | das Feld mit seinem Namen, wie in der Zugzeile: `feld: '19/H'` statt `x` und `y`, bei `wesen`, `notizen` und `licht`; `vorher: '23/H'` und Einträge in `aufstellung: ['12/D', …]` ebenso. Es zählt das Ganze, auch in einem Ausschnitt: Mit `ursprung: [12, 'C']` liegt `19/H` auf Spalte 8, Zeile 6 der Karte, und die Spielleitung rechnet nichts um. Was außerhalb des Ausschnitts liegt, steht nicht auf der Karte, die Bilanz kennt es trotzdem. `x` und `y` gelten weiter. |
| `wesen[].weg` (seit 1.10) | `weg: true` auf einer späteren Karte nimmt das Wesen aus dem Kampf: Es verschwindet vom Feld und aus dem Stand. Für einen Gefallenen, der liegen bleibt, gilt weiter `zustand: 'tot'`. |
| `aendern` (seit 1.10) | ändert den Boden, und das bleibt für den Rest des Kampfes, auch in einem neuen Ausschnitt: `[['18/F', 'O']]` ein Feld; `[['18/F', 'OO']]` nach rechts weiter; `[['12/C', ['====', '=oo=']]]` mehrere Zeilen ab diesem Feld; ein dritter Eintrag ist die Höhe in derselben Form; `_` lässt ein Feld, wie es ist. Für eine Tür, die aufgeht und einen Raum zeigt, eine Planke, die bricht, einen Karren, der umkippt; `node buehne.js --aufdecken` schreibt den Eintrag für eine verdeckte Gruppe. Ein neuer Ausschnitt ist einfach ein neuer `boden` mit `spalten`, `zeilen`, `ursprung` und, falls nicht flach, `hoehe`; die Figur muss nicht noch einmal mit (`buehne.js --karte … --weiter`). |
| `gelaende` (seit 1.11) | das Kachelset: `arktis`, `berge`, `kueste`, `grasland`, `unterreich`, `sumpf`, `wald`, `wueste`, `gewaesser`, `stadt`. Steht auf der ersten Karte und gilt für den Kampf; `null` nimmt es zurück. Ein unbekanntes Wort meldet die Karte wie einen Schreibfehler. Die Zeichen stehen unten. |
| `zeichnung` (seit 1.11) | ändert nur das Bild eines Sets, nie Weg, Sicht oder Deckung, alles mit Feldnamen: `kochtopf`, `erloschen` (Herd `r` und Lagerfeuer `u`), `dach` (Loch im Dach), `gerefft` (Segel auf der Rahe), `luken`, `hang` als Liste von Feldern; `drehung: {'26/H': 270}` (Stiege, Treppe, Bug eines Schiffs); `stroemung: [['18/A', 180]]`; `gosse`, `planen: [['3/C', '9/C']]` von Feld zu Feld; `kran: [['3/C', '9/C', 180, 118]]` mit Richtung und Länge; `dachboden`, `unterDeck`, `unterWasser: true` für die ganze Karte. Was über den Ausschnitt ragt, endet an seinem Rand, was draußen liegt, entfällt. Eine Rampe (Buchstabe in `hoehe`) wird von selbst zum Hang: kein Steinrand, an ihr und am Feld eine Ebene höher daneben. |

**Die Zeichen der Sets** (seit 1.11). Ohne `gelaende` zeichnet die Karte die neuen Zeichen mit den Kacheln, die sie hat; die Regeln gelten trotzdem.

| Zeichen | gilt | in allen Sets |
|---|---|---|
| `#` `W` `L` | gesperrt, volle Deckung | Steinmauer, Holzwand, Lehmwand |
| `+` | 1 | Tür; ihr Boden kommt von den Nachbarn |
| `=` `s` `z` `c` `l` | 1 | Dielen, Steinplatten, Ziegelboden, Keramikfliesen, Lehm |
| `h` `T` `f` | 1 | Stroh, Teppich, Bärenfell |
| `p` `k` `t` `o` | 2, halbe Deckung | Tisch, Kiste, Truhe, Fass |
| `r` | 2, halbe Deckung, Licht | Feuerstelle |
| `S` `H` `b` | 2 | Stuhl, Hocker, Bank |
| `u` | 2, Licht | Lagerfeuer |

| Set | `.` (1) | `:` (2) | `e` (1) | `i` (2) | `~` (schwimmen) | `/` (Stufe) | `F` (gesperrt) | `O` (Dreiviertel) | `d` (2) | `x` (Hindernis) |
|---|---|---|---|---|---|---|---|---|---|---|
| `arktis` | Schnee | Tiefschnee | Trampelpfad | Eis | Wasser | Eisstufen | Gletscherwand | Verschneite Tanne | Verschneiter Busch | Eisblock |
| `berge` | Almboden | Geröll | Saumpfad | Firn | Bergsee | Felsstufen | Felswand | Bergkiefer | Latschen | Felsbrocken |
| `kueste` | Sand und Kies | Schlick | Steg | Brandung | Tiefes Wasser | Uferstufen | Steilufer | Weide | Schilf | Treibholz |
| `grasland` | Wiese | Hohes Gras | Feldweg | Nasser Lehm | Weiher | Erdstufen | Hohlwegwand | Eiche | Hecke | Heuhaufen |
| `unterreich` | Höhlenboden | Schutt | Trampelpfad | Sinter | Unterirdischer See | Felsstufen | Höhlenwand | Riesenpilz | Leuchtpilze | Stalagmit |
| `sumpf` | Sumpfboden | Ried und Bulten | Knüppeldamm | Seichtes Wasser | Sumpfwasser | Torfstufen | Torfkante | Sumpfzypresse | Sumpfmyrte | Umgestürzter Stamm |
| `wald` | Waldboden | Unterholz | Waldweg | Bach | Waldteich | Wurzelstufen | Waldfels | Buche | Brombeere | Baumstumpf |
| `wueste` | Sand | Tiefsand | Karawanenpfad | Salzkruste | Oasenwasser | Sandsteinstufen | Sandsteinfels | Dattelpalme | Dornbusch | Gerippe |
| `gewaesser` | Kies | Tang und Seegras | Schiffsdeck | Seichtes Wasser | Offenes Wasser | Felsstufen | Riff | Mangrove | Treibgut | Wrackteil |
| `stadt` | Kopfsteinpflaster | Schutt und Unrat | Gasse | Nasses Pflaster | Kanal | Steintreppe | Kaimauer | Linde | Kräuterbeet | Ziehbrunnen |

`m` (2) gibt es nur im Sumpf (Morast) und in der Wüste (Treibsand). `g`, `,` und `^` zeichnet kein Set: Die Karte zeichnet `g` und `^` als `.`, `,` als `i` in Sumpf, Küste und Gewässer und sonst als `~`, `m` außerhalb von Sumpf und Wüste als `:`; es kostet weiter, was es kostet. `buehne.js` sperrt diese Zeichen in einer Bühne mit `gelaende`, denn dort soll das Bild stimmen. `?` bleibt, was die Figur nicht sieht, dunkel schraffiert. Eine Bewegungsregel für Hänge, Dunkelheit, Nebel, das Dunkel hinter Türen, begehbare Dächer und ein Kampf über zwei Karten sind damit nicht entschieden: Die Karte zeichnet, die Regeln kommen aus dem Regelwerk.

- **Höhe** (seit 1.1, Schatten seit 1.3): Der Schatten ist das Leitzeichen: Wo ein Feld höher liegt als sein Nachbar, fällt auf das tiefere Feld ein Schatten, breiter und dunkler je Ebene Unterschied, Licht von links oben (nach rechts und unten voll, nach links und oben schwächer), dazu eine Linie an der Kante (eine Stufe dünn, zwei und mehr kräftig); jede Ebene über dem Boden ist heller getönt und trägt ein Schild „+1,5 m“, „+3 m“ in ihrer Mitte (eines je zusammenhängender Fläche, neben Spielsteinen und Notizen); an Rampen und Treppen seit 1.6 ein leichter Schatten und die gestrichelte Stufenlinie. Ein Spielstein über dem Boden trägt seine Höhe als Marke; in den Text unter der Karte kommt die Höhe nicht. Der Weg rechnet die Höhe mit: eine Ebene hinauf kostet ein Feld extra (PHB: jeder Meter Klettern ein Meter Bewegung extra), über Rampe oder Treppe nicht; hinab kostet nichts, zwei Ebenen und mehr hinab ohne Treppe sind ein Sprung, den Chip, Infozeile und Zugzeile nennen („springt 3 m hinab“, 1W6 Wucht je 3 m, am Boden). Entfernungen zählen das größere Maß aus waagerecht und senkrecht (PHB, Diagonale wie gerade): Wer 3 m höher steht, ist 3 m entfernt, auch wenn er direkt über einem steht. Ob ein Klettern eine Probe auf Athletik braucht, ob eine Kante Deckung gibt und was ein Sturz tut, entscheidet die Spielleitung nach PHB und Regelwerk 12; die Karte zeigt nur „klettert“ und „springt“.
- Nur Sichtbares: Was in `KAMPF` steht, kann der Spieler lesen. Verborgene Wesen, Fallen und Räume hinter geschlossenen Türen stehen nicht darin; die Spielleitung nimmt aus der Bühne oder dem Grundriss der Spoilerdatei, was die Figur sieht, und ergänzt, sobald sie mehr sieht. pruefen.js prüft die Kampfkarte nicht; seit 1.10 prüft `buehne.js` Bühne und erste Karte (unten), den Rest liest die Spielleitung selbst gegen die Spoilerdatei. Ins Spielerbuch kommt sie nicht; sie gilt nur in der Szene.
- **Reichweite und Gefahr** (seit 1.2): Vom Stand der Aktion aus (die wartende Waffe vom aktuellen Stand) zeichnet die Karte die Reichweite der Waffe als rotes Quadrat, die lange Reichweite gestrichelt; Gegner außer Reichweite werden blass, in langer Reichweite halb blass. Ein Tipp auf einen Gegner zeigt die Felder, die er mit `reichweite` bedroht (gestrichelt, dreidimensional nach PHB, ohne Wände), der Knopf „Gefahr“ alle Zonen zugleich; wer wehrlos ist, sich ergibt oder flieht (`zustaende`), bedroht nichts. Verlässt ein Wegstück die Zone eines Gegners, steht dort ein rotes Dreieck, und Chip und Zugzeile sagen „verlässt Räuber 3: Gelegenheitsangriff“ (je Gegner einmal im ganzen Zug; nach der Aktion Rückzug nicht mehr). Das Ziel der Aktion trägt einen roten Ring, das der Bonusaktion einen gestrichelten goldenen.
- **Lagezeile** (seit 1.2): Mit Aktion und Ziel erscheint unter der Infozeile die Lage des Angriffs, vom Stand aus, an dem die Aktion in der Folge steht: Waffe mit Bonus und Schaden, Entfernung und Höhenunterschied, „in Reichweite“, „lange Reichweite: Nachteil“ oder „außer Reichweite“ mit dem Grund („3 m höher“, „keine Sichtlinie, eine Wand bei 12/C“), Deckung aus der Geometrie (halbe ★ durch niedrige Deckung oder ein Wesen in der Linie, Dreiviertel ★★ durch hohe Deckung, ganze durch Wand oder Hindernis; die Linie läuft von Feldmitte zu Feldmitte, und läuft sie genau durch eine Ecke, zählt seit 1.10 nur, was auf beiden Seiten steht: an einer einzelnen Wandkante vorbei ist frei, durch die Fuge zwischen zwei Wandstücken nicht), Vorteil (Ziel am Boden aus 1,5 m, Ziel wehrlos) und Nachteil (Ziel am Boden aus der Ferne, Gegner neben dir beim Fernkampf, lange Reichweite, du liegst), beides zugleich hebt sich auf; ist das Ziel Gefolge oder ein Unbeteiligter, steht ein roter Hinweis am Namen („dein eigener Mann“, „ein Unbeteiligter“; seit 1.5, kein Verbot). Die Regel zu jedem Posten steht als Tipp an der Zeile (Maus oder langes Drücken). Die Zeile ist Hilfe für den Spieler, kein Spielwert: SG, RK und Trefferchancen kommen nicht vor, und Deckung, Sichtlinie und Gelegenheitsangriffe entscheidet weiter die Spielleitung nach PHB (Regelwerk 12.6). Licht rechnet sie nicht mit.
- Was die Karte rechnet, ist nur Hilfe: Erreichbarkeit nach Kosten der Felder und Ebenen, Entfernung in Feldern mal 1,5 m, das Budget des Zugs (Bewegung, halb beim Aufstehen oder Kriechen, mit Spurt noch einmal dazu), dazu Reichweiten, Zonen, Deckung und die Lagezeile. Gelegenheitsangriffe, Deckung in der Schusslinie, Reichweiten und was ein Zug kostet, entscheidet die Spielleitung nach PHB und Regelwerk 12. Eine zweite Aktion im Freitext kann die Karte nicht verhindern; die Folge macht aber kenntlich, was Aktion, Bonusaktion und Weg ist.
- Ohne `sendPrompt` sagt der Kasten, was in den Chat zu schreiben wäre. `node test/kampf-sets.test.js` prüft die Sets (erfunden, `test/kampf-sets-beispiel.js`). `node test/kampf.test.js` lädt die Karte mit diesem Aufruf in Chromium (Playwright) und prüft Raster, Erreichbarkeit, Weg, Ziel, Höhe, die Folge und die Nachricht an der erfundenen Welt (`test/kampf-beispiel.js`, mit Höhe `test/kampf-hoehe-beispiel.js`, mit Waffen, Zonen, Reihenfolge und Lagezeile `test/kampf-stufe-a-beispiel.js`, mit Kacheln, Modi, Zaubern, Zuständen, Rettungswurf-Zaubern und TP `test/kampf-1-3-beispiel.js`, mit Bonusaktionen, Aufstehen, Hinweis, Ausschnitt und Blättern in alle vier Richtungen `test/kampf-zollbruecke-beispiel.js`, mit der Folge, `leicht`, `aktionen[]`, Böschungen auf Ebene 1, Treppen als Rampe und seit 1.7 mit Spuren, „neu“ und einem Schatten außer Sicht `test/kampf-schleusentor-beispiel.js`, mit Aufstellung, allen fünf Arten als Formen und einer Tür mit Fortschritt `test/kampf-aufstellung-beispiel.js`, seit 1.8; mit der Kampfbilanz nach dem Kampf `test/kampf-bilanz-beispiel.js`, seit 1.9). Die Karte im Browser prüft `node test/kampf-browser.test.js` an einem Kampf über fünf Karten (`test/kampf-browser-beispiel.js`, seit 1.10).

## Bühnen und Profile

`buehne.js` (Node, nur bei der Spielleitung, seit Kampfkarte 1.10) arbeitet mit zwei Arten von Dateien. Beide liegen wie die Spoilerdatei in der Ablage (`buehnen/<id>.json`, `profile/<figur>.json`; Regelwerk 12.6, Werkstatt 12.6), nie im Repository; hier liegt nur das erfundene Beispiel (`test/buehne-beispiel.json`, `test/profil-beispiel.json`). Der Spieler liest sie so wenig wie die Spoilerdatei, darum darf eine Bühne mehr wissen als die Figur: In den Aufruf der Karte kommt nur, was die Figur sieht, denn den kann er lesen (Regelwerk 4.8). Das schneidet dieses Werkzeug heraus. Eine frei gezeichnete Karte hat dasselbe Format; sie braucht nur `id`, `titel`, `boden` und ihren Szenenzettel.

Eine **Bühne** ist die feste Karte eines Schauplatzes:

| Feld | Inhalt |
|---|---|
| `art`, `id`, `ort` | `art: 'buehne'`, die Kennung, und die `id` des Orts aus `orte` der Weltchronik, damit die Spielleitung die Bühnen eines Orts findet (`query sl`, `where: [["art","==","buehne"],["ort","==","anker"]]`) |
| `titel` | steht über der Karte; der Spieler liest ihn |
| `text` | zwei bis vier Sätze für die Erzählung, in denen Merkmale vorkommen; kommt nie in die Karte |
| `boden[]`, `hoehe[]` | wie in der Karte, jede Zeile gleich lang, höchstens 60 × 26 Felder (90 × 39 m); mehr zeichnet die Karte nicht, ein großer Ort bekommt mehrere Schauplätze |
| `gelaende`, `zeichnung` (seit 1.11) | wie in der Karte. Mit `gelaende` sperrt `--pruefe` jedes Zeichen, das dieses Set nicht zeichnet, und prüft `zeichnung` auf Feld und Zeichen (`kochtopf` auf `r`, `erloschen` auf `r` oder `u`, `gerefft` auf `O`, `luken` auf `/`). In die Karte kommt von der Zeichnung nur, was die Figur sieht; `--aufdecken` nennt sie, wie sie dann gilt. Ein Merkmal, das auf ein gesperrtes Zeichen fällt, und ein Set, das dem Ort nicht passt, bleiben Sache der Spielleitung. |
| `ausschnitte` | benannte Teile: `{"hof": ["1/A", 30, 12], "scheune": ["18/B", 10, 7]}`, je erstes Feld, Breite, Höhe. Am Handy passen rund zehn Spalten auf einmal aufs Bild. |
| `verdeckt[]`, `gruppen` | dieselben Zeilen wie `boden`: `.` ist immer zu sehen, ein Buchstabe nennt die Gruppe, die erst offen sein muss (`"a": "Wohnhaus, drinnen"`). Eine Gruppe, zu der es keinen Weg geben soll, trägt `{"name": "…", "abgeschlossen": true}`. `?` verrät dem Spieler, dass dort etwas ist; was er nicht einmal ahnen darf (ein Geheimraum, ein Keller), trägt `"aussehen": "#"`: Bis die Gruppe offen ist, steht dort dieses Zeichen. |
| `merkmale[]` | die benannten Punkte der Szene in den Worten von Glossar und Geschichte, die die Erzählung benutzt: `name`, `feld`, `zeichen` (welches Zeichen dort stehen muss), `schild: true` (steht als Schild auf der Karte), `gruppe` (das Schild kommt erst, wenn diese Gruppe offen ist) |
| `eingaenge[]` | `name`, `feld`: von hier aus prüft der Wegetest |
| `szene[]` | der Szenenzettel: was schon erzählt ist, je `text`, `feld`, `zeichen`. Mehrere Zeichen heißen „eines davon“. |
| `licht[]` | wie in der Karte, mit `feld`; Licht in einer verdeckten Gruppe bleibt draußen |

Ein **Profil** sind die Kampfdaten einer Figur aus dem Bogenauszug: `art: 'profil'`, `id`, `name`, `kurz`, `bewegung`, `tpMax`, `waffen`, `zauber`, `bonus`, `aktionen` wie in der Karte, dazu `gefolge[]` mit den festen Angaben der Begleiter (`id`, `name`, `kurz`, `art`, `reichweite`, `notiz`). Es ändert sich nur beim Aufstieg, wenn die Figur etwas lernt oder eine Waffe wechselt.

```sh
node buehne.js --pruefe <bühne.json> [--spielstand 02_spielstand.md --spoiler 03_spielleitung_SPOILER.md --weitere 02_geschichte.md,02_glossar.md]
node buehne.js --zeige <bühne.json> [--ausschnitt hof]                  # Spalten, Zeilen, Höhe und Merkmale zum Lesen
node buehne.js --karte <bühne.json> --kampf pf-s19-1 --nr 7 --ausschnitt hof --offen a --profil <profil.json> --feld 19/H --tp 22 --wesen <wesen.json> --runde 1 --stand "Abend" [--titel "…"] [--spielstand … --spoiler … [--gesehen "Altar,Priester"]]
node buehne.js --karte <bühne.json> --kampf pf-s19-1 --nr 9 --weiter --ausschnitt scheune --offen a,b   # ein neuer Ausschnitt mitten im Kampf: nur Boden, Höhe, Schilder, Licht
node buehne.js --aufdecken <bühne.json> b [--ausschnitt hof] [--offen a] # was die nächste Karte braucht, wenn die Figur eine Gruppe sieht: `aendern`, dazu `notizen` und `licht`, wie sie dann gelten
node buehne.js --profil <profil.json>
```

`--pruefe` sperrt falsche Zeilenlängen, unbekannte Zeichen und Höhen, Merkmale und Szenenzeilen, bei deren Feld nicht das genannte Zeichen steht, Eingänge, die man nicht betreten kann, Ausschnitte, die über die Bühne ragen, und **eingeschlossene Felder** (über Wasser und durch Türen geht der Weg, durch Wände nicht). Mit Spielstand und Spoilerdatei sperrt es dazu jedes sichtbare Wort, das nur in der Spoilerdatei steht; ein Wort, das nirgends steht, gibt nur einen Hinweis. Was die Figur gerade erst sieht, steht noch nicht im Spielstand: Die Spielleitung nennt es mit `--gesehen` und entscheidet damit ausdrücklich, dass es auf die Karte darf. `--karte` prüft dasselbe und schreibt erst dann `var KAMPF={…}` mit `ganz: true`, so knapp, wie die Spielleitung es tippt: ohne verdeckte Gruppen (dort steht `?` oder `aussehen`), ohne `text`, `szene`, `merkmale` und `eingaenge`, mit den Schildern und dem Licht, die man sieht. `wesen.json` ist eine Liste; ein Eintrag, dessen `id` im Gefolge des Profils steht, bringt nur `feld` und `tp` mit, und nur, wer dort genannt ist, kommt auf die Karte. Was die Karte sonst braucht (`reihenfolge`, `ziel`, `uhren`, `lage`, `hinweis`, `aufstellung`), setzt die Spielleitung von Hand in die Zeile. Was das Werkzeug nicht kann: beurteilen, ob eine Karte gut ist; einen Namen in `wesen` prüft es, einen Satz in `hinweis` nicht (Werkstatt 4.8). `node test/buehne.test.js` prüft das alles an der erfundenen Welt, `node test/kampf-browser.test.js` die Karte im Browser.

## Szenenblatt

`szene.js` (Node, nur bei der Spielleitung; 1.0 beschlossen mit Regelwerk 4.8, 1.3 seit Regelwerk 4.10; wann die Spielleitung es holt, sagt Werkstatt 21.8) liest Buch und Ablage, wie die Spielleitung sie zu Beginn der Sitzung auf die Platte geholt hat (Werkstatt 4.7). Zu den Namen einer Szene gibt es oben die Lage, dann je Person ein Blatt und unten eine Prüfliste; zu einer Frage die besten Stellen:

```sh
node szene.js --buch <arbeit> --ablage <ablage> [--notizen <uebergabe.md>] [--notizen <sitzungsnotizen.md>] Bodo Hartlieb
node szene.js --buch <arbeit> --ablage <ablage> --frage "Lichter am Weiher"
node szene.js --buch <arbeit> --ablage <ablage> --kurz Bodo Hartlieb Ida Jost   # große Szene: je Person Kopf und Stand
node szene.js --buch <arbeit> --ablage <ablage> --ort "Schwarzer Weiher"        # alle, die laut „Jetzt“ dort sind
```

**Lage** (einmal oben): heute, aus dem letzten „Tag N“ unter `## Lage` der Notizen, sonst aus der Statuszeile in „Jetzt“, sonst aus `heute` im Logbuch; die Zeilen aus „Jetzt“, die die Figur, ihren Tarnnamen oder keine Person nennen; aus den Notizen `## Lage` und unter „Neu:“ die Zeilen aus `## Neu festgelegt` und `## Berichtigung`, die eine angefragte Person, die Figur oder niemanden nennen (höchstens acht); die Termine von heute bis in drei Tagen mit relativem Tag („morgen“).

| Quelle | Datei | was das Blatt daraus nimmt |
|---|---|---|
| Glossar | `<arbeit>/02_glossar.md` (Pflicht, sonst Rückgabe 2) | Rubrik, Haltung, Zeichen, Ort, auch-Namen, Kurzzeile, die Zahl der Posten und den letzten |
| Geschichte | `<arbeit>/02_geschichte.md` | die letzten zwei Absätze mit dem Namen, mit Sitzung und Szene (`**Szene.**` am Anfang eines Absatzes) |
| Logbuch | `<arbeit>/02_questlog.json`, sonst `02_questlog.md` mit json-Block | offene Aufträge (Name in `glossar` oder in Titel und Text), offenes Wort an die Person, von ihr oder über sie, Termine mit dem Namen ab heute mit relativem Tag |
| Spielstand | `<ablage>/02_spielstand.md` | die Zeilen unter `## Jetzt …` mit dem Namen, ohne Optionen und Titelbildschirm und ohne das, was schon in der Lage steht |
| Werkbank | `<ablage>/werkbank.md` | aus der letzten Zeile `**Stehende Dinge für Sitzung N** · … · …` die Teile mit dem Namen; „ein Mann“ oder „eine Frau“ gibt das Geschlecht, „sagt Ihr zu“ (du, Sie, Euer …) die Anrede |
| Notizen | `--notizen`, mehrfach | die letzten drei Zeilen mit dem Namen, die nicht schon in der Lage stehen |
| Wissensbuch | `<ablage>/wissensbuch.md`, sonst der Abschnitt `## Wer weiß was` der Spoilerdatei | `[SL]` der ganze Abschnitt `### <Name>`, auch unter dem wahren Namen oder einem auch-Namen; ab 30 Zeilen mit dem Hinweis, ihn zu verdichten |
| Spoilerdatei | `<ablage>/03_spielleitung_SPOILER.md` | `[SL]` unter `### Stand nach Sitzung N` (der höchsten, bis zur nächsten Überschrift der Ebene 2 oder 3) die Zeilen `- **<Name>:** …`; Reaktionen mit Text, die eigenen und die einer anderen angefragten Person, die diese Person auslöst; aus jedem übrigen Abschnitt der Ebene 2 (Geheimnisse, Wahrheit, Uhren …) die Zeilen mit dem Namen samt Überschrift, höchstens sechs (`--voll` alle); aus `## Zeitleiste` die zwei nächsten Einträge bis sieben Tage voraus und die zwei letzten davor; aus den Zeilen `**Neigung …**` den letzten Wert |

- **Namen:** der Name des Eintrags, seine auch-Namen und bei Personen Vor- oder Nachname ab vier Buchstaben, wenn keine andere Person ihn trägt („Hartlieb“ findet „Wenzel Hartlieb“); ein angehängtes s zählt mit („Hartliebs“), ein Artikel am Anfang passt groß und klein („Der Zöllner“, „der Zöllner“). Ein Name unter drei Zeichen zählt nur als ganzes Wort. Passen mehrere Einträge derselben Rubrik, sagt das Blatt „mehrdeutig“ und nennt sie; Personen gehen vor. Steht ein Name nicht im Glossar, sagt es das. Eine Zeile steht in einem Aufruf nur einmal; beim nächsten Namen, der sie trägt, steht „siehe <Name>“.
- **Wahre Namen:** am sichersten im Abschnitt `## Namen` der Spoilerdatei, eine Zeile je Person: `- Glossarname = wahrer Name; weiterer`. Fehlt er, rät das Blatt aus den übrigen Abschnitten: „X ist der <Glossarname>“ und „<Glossarname> ist in Wahrheit X“ (auch „eigentlich“, „in Wirklichkeit“), und die Prüfliste sagt, dass geraten ist. Das Blatt zeigt `[SL] Wahrer Name: … (im Spiel nie nennen)` und findet Wissensbuch, Reaktionen und Stand auch unter diesem Namen.
- **Tarnname:** am sichersten `Tarnname: X` in „Jetzt“ oder unter `## Lage` der Notizen; sonst „verkleidet als X“, „getarnt als X“ oder eine Zeile mit der Figur und „tritt, reist, gibt sich … als … X“.
- **Geschlecht und Anrede:** zuerst aus dem Feld im Glossar (`· w · Anrede: Ihr / du`), dann aus den Stehenden Dingen, sonst geraten und mit Fragezeichen und Grund: Die Kurzzeile beginnt mit „Einer“ oder „Eine“, oder ein Wort wie „Magd“ oder „Witwer“ steht in Kurzzeile und den ersten zwei Posten. Passt nichts, steht „?“.
- **`--kurz`:** je Person nur der Kopf (Rubrik, Haltung, Ort, Geschlecht, Anrede) und der Stand; Lage und Prüfliste bleiben. **`--ort ORT`:** nimmt alle Personen dazu, die eine Zeile aus „Jetzt“ zusammen mit dem Ort nennt; der Ort zählt mit seinen Glossarnamen, eine gebeugte Form („am Schwarzen Weiher“) nur, wenn sie unter `auch:` steht.
- **Stand und Neigung in der Spoilerdatei:** Eine Gruppe im Stand trägt ihre Namen im Label (`- **Fischer (Jost, Ole Kramer):** …`), sonst findet das Blatt ihre Mitglieder nicht. Die Neigung steht als feste Liste `**Neigung** Bodo +1 → +2 · Jost 0 → −1`; dann gilt der Wert genau hinter dem Namen. Was keine feste Liste ist, liest das Blatt roh und vermerkt „roh“, denn dann kann ein Wert zwischen zwei anderen Personen hängen bleiben.
- **Prüfliste** (unten, zum Abhaken vor dem Absenden, Regelwerk 3.1): Tarnname, Geschlecht und Anrede aus den Stehenden Dingen, Tote, 🎭, `[SL]` wahre Namen, „X ist …“ aus „Jetzt“, offenes Wort, Termine heute und morgen, und der Hinweis, wenn `## Namen` fehlt.
- **Frage:** Jedes Wort ab drei Buchstaben außer Füllwörtern zählt, ein Name mit allen Schlüsseln seines Eintrags, lange Wörter mit ihren ersten fünf Buchstaben („Lichtern“ findet „Licht“). Eine Stelle braucht bei einem oder zwei Wörtern alle, sonst die Hälfte, mindestens zwei; die mit den meisten Wörtern zuerst, dann die jüngsten (Tag oder WT in der Zeile). Stellen sind Glossarposten, Sätze der Geschichte, Etappen, gegebenes Wort und die Zeilen von Spielstand, Notizen, Wissensbuch und Spoilerdatei; `--treffer N` zeigt N (sonst 8).
- **`[SL]`:** Zeilen aus Wissensbuch und Spoilerdatei sind Wissen der Spielleitung: Der Spieler klappt den Arbeitsschritt nicht auf, und was sie sagen, kommt nicht in die Erzählung (Regelwerk 4.8). `--ohne-sl` liest die Werkbank nicht (auch nicht für Geschlecht und Anrede) und zählt Wissensbuch und Spoilerdatei nur (`[SL] Wissensbuch n Zeilen · Spoiler: Stand …, Reaktionen …, sonst …, Zeitleiste …, Neigung ja`); die Notizen zeigt es, denn die gibt der Aufruf selbst mit.
- Fehlt eine Datei außer dem Glossar, bleibt ihr Teil leer, und stderr nennt sie.

Übertragen aus dem Entwurf `szene.py` von Visegards Tisch (Sitzung 31, 25.11.2026); an einer erfundenen Welt gleich bis auf diese Behebungen: Das Glossar liest der Glossar-Tisch (Einträge mit 🩸 oder ☠️ behalten ihre Haltung, Namen mit 🎭 werden ohne das Zeichen gefunden); Vor- und Nachnamen werden nur bei Personen zu Schlüsseln; ein Name unter drei Zeichen passte im Entwurf auf jede Zeile; die Neigung gilt nur dem ganzen Namen; der Stand nach der letzten Sitzung lief im Entwurf bis zur nächsten Überschrift der Ebene 3; ein Auftrag ohne `text` brach den Entwurf ab; ein Wort mit `von` steht als Wort der Person; `--ohne-sl` nahm das Geschlecht noch aus der Werkbank. Fassung 1.1 und 1.2 kommen aus einem Versuch mit drei Szenen in zwei erfundenen Welten (26.11.2026): Lage oben, Termine mit relativem Tag, Reaktionen mit Text, Zeitleiste, wahre Namen, Anrede, Prüfliste, Rückverweis statt Dublette und die gelockerte Frage (1.1); jede Überschrift der Spoilerdatei, wahre Namen auch aus „ist in Wahrheit“, das ganze Wissensbuch, der allgemeinere Tarnname und Artikel groß und klein (1.2, nach einer zweiten Welt, an der 1.1 nicht entwickelt war); Geschlecht und Anrede aus dem Glossar, `--kurz`, `--ort`, Gruppen im Stand und die feste Liste der Neigung (1.3, nach den Schritten 2 bis 4 der Übergabe). `test/szene.test.js` prüft das an der erfundenen Welt aus `test/szene-beispiel.js`.

## Antwortprüfung

`antwort.js` (Node, nur bei der Spielleitung; 1.1 seit Regelwerk 4.10, Werkstatt 21.8) prüft eine fertige Antwort, bevor sie abgeschickt wird. Das Szenenblatt wirkt vorbeugend, die Antwortprüfung deckt auf. Sie liest dieselben Quellen mit denselben Schaltern wie `szene.js`:

```sh
node antwort.js --buch <arbeit> --ablage <ablage> --notizen <sitzungsnotizen.md> antwort.md
node antwort.js --buch <arbeit> --ablage <ablage> --notizen <sitzungsnotizen.md> -          # Antwort von der Standardeingabe
node antwort.js --json …                                                                     # Befunde als JSON
```

Jeder Befund ist ein **Fehler** (erst nach der Korrektur abschicken) oder ein **Hinweis** (nachsehen). Rückgabe 1 bei Fehlern, sonst 0, bei falschem Aufruf 2. Endet die Antwort mit einem Tisch (Würfelkasten, Rastübersicht, Händlertisch), verlangt sie keine Statuszeile, Optionen und Schlusszeile, denn die folgen nach dem Wurf; nach der Schlusszeile darf die Kampfkarte mit einem Satz stehen.

| Regel | Stufe | meldet |
|---|---|---|
| `uhrzeit` | Fehler | „neun Uhr“, „9 Uhr“ |
| `trennlinie` | Fehler | `---` fehlt oder steht ohne Leerzeile davor und danach |
| `statuszeile` | Fehler | ohne 📅, fehlt oder steht vor der Trennlinie |
| `optionen` | Fehler | nicht genau vier, nicht 1 bis 4 |
| `schlusszeile` | Fehler | „Oder schreib frei, was … tut, oder ein **Schlüsselwort**, um nachzufragen.“ fehlt oder ist nicht die letzte Zeile |
| `anfuehrung` | Fehler | gerade Anführungszeichen |
| `innere-stimme` | Fehler | mehr als eine, mehr als ein Satz, nicht der letzte Absatz vor der Trennlinie, mit Anführungszeichen |
| `html-tag` | Fehler | ein Tag (div, script, h2, details, summary, table) öfter geöffnet als geschlossen |
| `wuerfelkasten` | Fehler | im Würfelkasten fehlt die Überschrift, `<div id="wk">`, `var WK={art:…, name:…}` oder die Ladezeile für wuerfel.js |
| `option-probe` | Fehler | eine Option nennt eine Fertigkeit, ein Attribut oder Werkzeug ohne Bonus („(Überzeugen)“), oder ein **Wagen:** steht ohne Probe und Bonus |
| `schriftstueck` | Fehler | ein Schriftstück in „*…*“ mit drei Sätzen oder mehr als 200 Zeichen steht nicht als eingerückter Block (`> `) |
| `schluesselwort` | Fehler / Hinweis | die zweite Zeile meldet „Glossar: X ergänzt“, X steht aber nicht fett (Fehler); mehr als drei neue fette Wörter, oder ein Name, den die Erzählung einführt („namens …“), steht nicht fett und nicht im Glossar (Hinweis) |
| `artikel` | Hinweis | „die“ vor einem Mann oder „den“, „dem“ vor einer Frau, wenn das Geschlecht im Glossar oder in den Stehenden Dingen steht („die Bodo“) |
| `spielerfigur` | Fehler | eine Figur eines anderen Spielers ohne 🎭 davor |
| `tarnname` | Fehler | der echte Name der Figur in der Rede, wenn sie einen Tarnnamen hat (außer der Sprecher weiß es) |
| `termin` | Fehler | „heute“, „morgen“, „übermorgen“ oder „in N Tagen“ im Satz mit einem Termin der nächsten sieben Tage, wenn es nicht zum Logbuch passt; heute aus der Statuszeile der Antwort |
| `spoiler-name` | Fehler | ein wahrer Name, eine Überschrift des Wissensbuchs oder ein Name am Zeilenanfang der Spoilerdatei, der in Glossar, Geschichte, Logbuch, Spielstand und Notizen nicht steht (genau verglichen) |
| `spoiler-wort` | Hinweis | ein großgeschriebenes Wort aus den übrigen Abschnitten oder der Zeitleiste der Spoilerdatei, das dort nicht steht (Wortformen unscharf) |
| `tot` | Hinweis | eine Person mit Haltung tot in einem Satz ohne ein Wort für den Tod |
| `abwesend` | Hinweis | eine Person, die laut Lage „seit“ oder „bis Tag N in …“ ist, in der Erzählung; in der Rede darf man über sie sprechen |
| `pronomen` | Hinweis | „er“, „ihm“, „sein“ nach einer Frau aus den Stehenden Dingen |
| `anrede` | Hinweis | „du“ in der Rede eines Absatzes, der nur eine Person nennt, und die sagt Ihr oder Sie (Stehende Dinge) |

Was sie nicht sieht: die neueste Notiz (Bodo zapft, obwohl Ida gepachtet hat), Preise und Mengen, wer was weiß, einen Spoiler in eigenen Worten, eine Anrede, deren Sprecher im Absatz davor steht, 🧭 beim neuen Ort, eine Option, die eine Probe bräuchte, aber keine Fertigkeit nennt, und Fehler im Ablauf statt in der Antwort, etwa einen falschen Weg beim Holen von Werkzeug und Werkstatt. Dafür bleibt die Prüfliste des Szenenblatts. `--ohne-sl` prüft nicht gegen Spoilerdatei, Wissensbuch und Werkbank. `node test/antwort.test.js` prüft das an der erfundenen Welt.

## Glossar

Eine Datei `02_glossar.md`: der Glossar-Abschnitt des Spielstands in eigener Datei, als Text (Grammatik unten), den der Tisch selbst liest. Zwei Formen aus derselben Datei:

- **Auszug** (Kopfzeile mit `Auszug: 1 von 64`): ein Eintrag mit allen Posten, aufgeklappt. Querverweise auf Einträge, die nicht mitkommen, fragen die Spielleitung („Glossar <Name> ↗“), der Fuß „Ganzes Glossar ↗“ ebenso. Das ist die Antwort auf **Glossar <Stichwort>** und auf die Knöpfe „Glossar … ↗“ der anderen Tische. `node glossar.js --auszug "<Name>" 02_glossar.md` schreibt den Text (Anführungszeichen bei Namen mit Leerzeichen).
- **Ganzes Glossar**: alle Einträge mit Kurzzeile, Haltung und Gefahrzeichen, nach Rubriken, mit Suche; ein Tipp klappt den Eintrag an Ort und Stelle auf, Querverweise springen hin. Als Widget nur auf Wunsch („Glossar hier“), weil die ganze Datei durch den Chat geht; die Antwort auf **Glossar** ohne Stichwort ist der Link zum Spielerbuch (unten), das dieselbe Form zeigt. Der Fuß „Ganzes Glossar ↗“ eines Auszugs schickt „Glossar“.

Aufruf im Widget, der Text unverändert zwischen den Tags:

```html
<h2 class="sr-only">Glossar: was die Probefigur weiß, Stand Tag 9</h2>
<div id="glossar">Glossar lädt … Falls nicht, frag nach dem Glossar als Text.</div>
<script type="text/plain" id="glossar-text">
*Stand: Tag 9 · Gefahr nach Stufe 2 · Figur: Probefigur*

### Personen
- **Bodo** (freundlich) · auch: der Wirt · Ort: Rohrdorf · Logbuch: Die Brücke bei Rohrdorf · siehe: Jost
  Wirt der Alten Eiche in Rohrdorf.
  - Wirt der Alten Eiche in Rohrdorf. (gesehen, Tag 3)
  - Beim Schwarzen Weiher brennen nachts Lichter, zuletzt bei Vollmond. (von Bodo, Tag 3)
</script>
<script>var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/KONTO/wegwart-karte@STAND/glossar.js';document.head.appendChild(s);</script>
```

| Zeile | Form |
|---|---|
| Kopf | `*Stand: Tag 9 · Gefahr nach Stufe 2 · Figur: Probefigur*`, beim Auszug dazu `Auszug: 1 von 7`. `Gefahr nach Stufe`: die Stufe der Figur, auf der 🩸 und ☠️ eingeschätzt sind (Regelwerk 12.2); Pflicht, sobald ein Zeichen vorkommt |
| Rubrik | `### Personen`, `### Gruppen`, `### Orte`, `### Dinge`, `### Gerüchte` |
| Eintrag | `- **Name** ☠️ (Haltung) · m · Anrede: Ihr / du · auch: …; … · Ort: … · Logbuch: …; … · siehe: …; … · Post: Ort – wie`. 🎭 vor dem Namen: Figur eines anderen Spielers. Hinter dem Namen 🩸 (harter Gegner) oder ☠️ (jenseits der Stufe). Haltung in Klammern: verbündet, freundlich, feindlich, gefangen, tot, vermisst, unklar; sie ist der Eindruck der Figur, nicht die Wahrheit. Felder trennt ` · `, Listen trennt `; ` (Namen und Titel tragen Kommas). `auch:` weitere Schreibweisen aus dem Spielstand (Suche, Querverweise, Stichwörter der anderen Tische), `Ort:` Name auf der Karte, `Logbuch:` Titel von Aufträgen, `siehe:` andere Einträge, `Post:` wo ein Brief die Person erreicht. Nur bei Personen: `m`, `w` oder `d` für das Geschlecht und `Anrede:` mit du, Ihr, Sie oder einem Titel (Euer Gnaden); `Anrede: Ihr` gilt in beide Richtungen, `Anrede: Ihr / du` heißt: die Figur sagt Ihr zur Person, die Person sagt du zur Figur. Das Buch zeigt es unter dem Eintrag („Mann · Anrede: Ihr, umgekehrt du“), Szenenblatt und Antwortprüfung lesen es zuerst, auch mit `--ohne-sl` |
| Kurzzeile | eingerückt, ohne `- `: eine Zeile, die in der Liste unter dem Namen steht |
| Posten | `  - Text. (Herkunft, Tag n)`: ein bis zwei Sätze, Zitate in „…“. Herkunft: `gesehen`, `von X`, `gelesen: X`, `laut X` (eine Karte), `Gerücht`, `Gerücht von X`. Tag: der Welttag, an dem die Figur es erfuhr |

Was vor der ersten Rubrik steht, übergeht der Tisch bis auf die Kopfzeile (Hinweise für die Spielleitung). Der Tisch zeigt die Posten nach Tag, jeden mit Herkunft; die Gefahr nur als Zeichen am Namen, dessen Beschriftung die Stufe nennt („jenseits deiner Stufe (eingeschätzt auf Stufe 3)“); die Haltung als Satz der Figur („Die Probefigur hält Jaro Brandt für feindlich.“). Knöpfe: Orte haben **Karte ↗**, Dinge **Gepäck ↗**, Einträge mit `Logbuch:` **Logbuch ↗**. Spielhandlungen (nachfragen, einen Brief schreiben) gibt es im Glossar nicht; sie gehören an den Spieltisch (Regelwerk 5, 17.5).

Node: `node glossar.js --auszug <Name> 02_glossar.md` (Text eines Auszugs), `--json 02_glossar.md` (das gelesene Objekt; Zeilen, die der Tisch nicht versteht, auf stderr), `--text daten.json` (Objekt als Text, zum Umstellen). Zur Not liest der Tisch statt des Textes ein Objekt `var GLOSSAR={…}` mit den Feldern aus `--json`.

## Das Spielerbuch und die Ablage

`seite/buch.html` ist das Spielerbuch einer Figur (Regelwerk 4.7): ein Artefakt auf claude.ai, privat, bis der Spieler es einzelnen Konten zum Lesen teilt. Oben fünf Reiter: Glossar, Logbuch, Gepäck, Karte, Geschichte; die Tische sind dieselben wie im Chat (ohne die Rast), ihre Knöpfe „Glossar … ↗“ blättern im Buch. `#karte`, `#logbuch` (auch `#questlog`), `#gepaeck` (auch `#inventar`), `#geschichte` oder `#<glossar-id>` in der Adresse öffnen einen Teil oder einen Eintrag, wo die App den Anker weitergibt. Das Buch zeigt den Stand des letzten Sitzungsendes.

Seit Spielerbuch 2.0 (Regelwerk 4.2) liegen die Daten nicht mehr in einer Datenbank, sondern als vier Dateien neben der Seite; die Seite lädt sie beim Öffnen:

| Datei | Inhalt |
|---|---|
| `daten/meta.json` | `buch` (`titel`, `stand`, `stufe`, `figur`) und `glossar` (die Kopfdaten des Glossars: `titel`, `stand`, `heute`, `stufe`, `figur`, `anzahl`) |
| `daten/glossar.json` | eine Liste, je Eintrag `id` und `daten` (`reihe`, `name`, `art`, `kurz`, `haltung`, `gefahr`, `namen`, `ort`, `logbuch`, `siehe`, `post`, `wissen[]`, `spieler`) |
| `daten/tische.json` | `karte`, `gepaeck`, `logbuch`: die Objekte von Kartentisch, Gepäck und Logbuch, Felder wie oben |
| `daten/geschichte.json` | „Was bisher geschah“ als Liste, je Abschnitt `id`, `reihe`, `titel` (die Überschrift „Sitzung N, Tag …“) und `text` (Markdown: Punkte, Unterpunkte, Zitate mit `>`, fett, kursiv, Zwischenüberschriften ab `####`). Abschnitte, deren Titel mit „Stand der Dinge“ beginnt, zeigt das Buch als Gruppe „Nachschlagen“ nach der Erzählung, nie von selbst offen (Regelwerk 21.1) |

Was nur die Spielleitung liest, liegt in einem zweiten Artefakt, der **Ablage** (`seite/ablage.html`; Regelwerk 21.1, Werkstatt 21.5). Sie wird nie geteilt; ihre Seite ist ein Deckblatt, das nur Sitzung, Datum und Zahl der Dateien nennt.

| Datei der Ablage | Inhalt |
|---|---|
| `02_spielstand.md`, `03_spielleitung_SPOILER.md` | die Hauptfassung von Spielstand und Spoilerdatei; im Projekt liegt ihre Abschrift |
| `wissensbuch.md`, `einstellungen.md`, `werkbank.md` | das Wissensbuch (unten), die festen Einstellungen der Figur für Würfelkasten, Rastübersicht und Titelbildschirm, Handgriffe nur für diese Figur |
| `uebergabe.md` | die Übergabe eines Zwischenhalts, nur bis zum Sitzungsende |
| `buehnen/<id>.json`, `profile/<figur>.json` | Bühnen und Profile (oben) |
| `archiv/NNN-<name>.md` | je Abschnitt eine Datei: Würfelprotokolle und anderes, das nur noch zum Nachschlagen dient |
| `stand.json` | `{"format": "ablage-stand", "version": 1, "sitzung": …, "geschrieben": "JJJJ-MM-TT", "dateien": {"<pfad>": {"sha256": …, "zeichen": …}}}`; `bauen.js` schreibt sie bei jedem Veröffentlichen neu |

Hinein gehen Dateien mit `publish_files`, heraus mit `read_file` und `paths` (Werkstatt 4.7): Ihr Text läuft nicht durch den Chat. `seite/bauen.js` macht die Handgriffe dazwischen:

- Bauen: `node seite/bauen.js --seite --titel "Probefigurs Buch" > index.html` (`--titel` ist der Titel vor dem Laden, sonst „Spielerbuch“; baut `glossar.js`, `karte.js`, `inventar.js`, `questlog.js` und die Zeichen aus `seite/ikonen.svg`, Tabler Icons, MIT, ein) und `node seite/bauen.js --ablage-seite --titel "Probefigurs Ablage" > index.html`. Veröffentlicht wird je als `index.html`; eine Fähigkeit braucht keine der beiden Seiten. Eine neue Fassung der Tische heißt: neu bauen, in dasselbe Artefakt veröffentlichen.
- Füllen: `node seite/bauen.js --dateien <ordner> [--stand "Stand: Tag 12"] [--stufe 3] [--titel …] 02_glossar.md 02_karte.json 02_inventar.json 02_questlog.json 02_geschichte.md` schreibt die vier Dateien nach `<ordner>/daten/` (die Art jeder Eingabe erkennt es selbst; Karte, Gepäck und Logbuch als `.json` oder als Markdown mit json-Block; die Geschichte in Abschnitten `### Sitzung …` unter `# Was bisher geschah`, in der Reihenfolge der Datei). Auf stdout steht die Liste `files` für `publish_files`, je Datei `as` und `path`. Ein Logbuch, das Regelwerk 11.3 bricht (oben, „Aufträge und Preise“), schreibt es nicht. Wissen der Spielleitung lehnt es ab: Dateien `03_…`, ein Archiv, ein Wissensbuch, ebenso eine Datei, die keine Geschichte ist.
- Zurück: `node seite/bauen.js --zurueck <ordner> <zielordner>` liest die Dateien des Buchs, wie `read_file` sie gespeichert hat (unter beliebigen Namen, erkannt wird am Inhalt), und schreibt `02_glossar.md`, `02_karte.json`, `02_inventar.json`, `02_questlog.json` und `02_geschichte.md` zum Bearbeiten und Prüfen. Hin und zurück ändert nichts (geprüft), mit einer Ausnahme: In `02_geschichte.md` trennt `###` die Abschnitte; steht im Text eines Abschnitts eine Überschrift über `####`, setzt `--zurueck` die Überschriften dieses Textes tiefer und sagt es.
- Ablage holen: `node seite/bauen.js --einordnen <ablage-ordner> <geholte dateien …>` legt geholte Dateien unter ihrem Pfad ab. Welche Datei wohin gehört, sagt `stand.json` (immer mitholen) über die Prüfsumme; so ist jede eingeordnete Datei zugleich geprüft. Eine Datei, die der Stand nicht kennt, nennt man mit `pfad=datei`.
- Ablage veröffentlichen: `node seite/bauen.js --ablage <ablage-ordner> [--sitzung "Sitzung 18"] [--sitzungsende] [--entfernen <pfad> …]` vergleicht den Ordner mit `stand.json`, schreibt sie neu und gibt `{"files": […], "remove": […]}` für `publish_files` aus: nur Neues und Geändertes, dazu `stand.json`. Was der Stand kennt und im Ordner fehlt, gilt als nicht geholt und bleibt. `--sitzungsende` entfernt die Übergabe.
- Umzug: `node seite/bauen.js --umzug <paket.zip | db-ordner> <zielordner>` macht aus einem Buch von vor 4.2 die Dateien für Buch und Ablage (`<zielordner>/buch/daten/`, `<zielordner>/ablage/` samt `stand.json`) und meldet nur Zahlen und Prüfsummen. Das Paket speichert die Seite selbst: Solange `daten/meta.json` fehlt, liest sie weiter die alte Datenbank und zeigt dem Besitzer den Kasten „Umzug“ mit dem Knopf „Umzugspaket speichern“ (`spielerbuch-umzug.zip`; dafür braucht die Seite die Fähigkeiten `db` und `downloads`). Der Ablauf steht in Werkstatt 22.2.
- Kern pflegen (Regelwerk 21.1, Werkstatt 21.7): `node seite/bauen.js --kern messen 02_spielstand.md [--richtwert n]` nennt Zeichen und Anteil je Abschnitt `## …` und die Summe ohne die Stichwortliste, gegen den Richtwert (50.000; bei Spoilerdatei und Wissensbuch 100.000). `node seite/bauen.js --kern kapitel <alt.md> <neu.md> 02_geschichte.md --titel "Stand der Dinge nach Sitzung N (Welttag T)" [--ohne werkbank.md] <Abschnitt> …` schreibt, was die genannten Abschnitte des Kerns verlassen hat (jede Zeile der alten Fassung, die in der neuen nicht mehr wörtlich steht), als Kapitel vor die erste Sitzung der Geschichte, Überschriften ab `####`; Abschnitte nennt man mit dem Anfang ihrer Überschrift, und was in einer Datei hinter `--ohne` steht, hat seinen Ort schon; einen Abschnitt, der für die Spielleitung überschrieben ist, und Dateien der Spielleitung lehnt es ab. `node seite/bauen.js --kern verlust <alt.md> <neu.md> [teile …]` ist die Verlustprobe: Jede Zeile der alten Fassung muss wörtlich in der neuen oder in einem der Teile stehen (`02_geschichte.md` oder `geschichte.json`, `werkbank.md`, `einstellungen.md`, Dateien des Archivs); Überschriftenzeichen zählen nicht, Rückgabe 1, wenn eine fehlt. Bei Spoilerdatei, Wissensbuch und Archiv nennen `messen` und `verlust` nur Nummern und Zeilen, nie Wortlaut.
- Abschrift fürs Projekt in Teilen (Regelwerk 21.1, Werkstatt 21.3 Schritt 11, seit 4.11): `node seite/bauen.js --projekt <ablage>/02_spielstand.md <ordner> [--verzeichnis <altes Verzeichnis>] [--figur "Probefigur"] [--sitzung "Sitzung 18"] [--grenze 20000]` schneidet den Spielstand an seinen Überschriften `## ` in Teile von höchstens 20.000 Zeichen und schreibt `02_spielstand_teil1.md`, `…_teil2.md` und das Verzeichnis `02_spielstand_teile.md` in den Ordner (nie in den der Ablage). Das Verzeichnis nennt Figur, Sitzung, Datum, die Zahl der Teile, Länge und Prüfsumme des Ganzen und je Teil Dokument (`claude/02_spielstand_teilN.md`), erste Zeile, Zeichen und Prüfsumme. Ein Projektdokument lässt sich nur ganz überschreiben und ein langes nicht in einem Zug lesen (geprüft am 29.11.2026); darum die Teile. Mit `--verzeichnis` (dem Verzeichnis der letzten Abschrift, im Projektabbild `claude_02_spielstand_teile.md`) bleibt jeder Abschnitt in dem Teil, in dem er war, solange der Teil unter der Grenze bleibt: So ändert eine Sitzung nur die Teile, in denen sich etwas getan hat, und die Ausgabe nennt je Teil „neu“, „gleich“ oder „geändert“ und zählt, was zu schreiben ist. „gleich“ heißt ein Teil nur, wenn auch der alte Teil, der neben dem Verzeichnis liegt, dieselbe Prüfsumme hat: So wird eine halb geschriebene Abschrift von selbst wieder ganz. Wächst ein Teil über die Grenze, wandert sein letzter Abschnitt in den nächsten; ein Abschnitt, der allein zu groß ist, wird an einer Zeilengrenze geteilt. Braucht der Spielstand weniger Teile als zuvor, nennt die Ausgabe die Dokumente, die mit einer Zeile „Leer seit Sitzung N.“ zu überschreiben sind: Gelöscht wird im Projekt nichts. Aneinandergehängt ergeben die Teile die Datei Zeichen für Zeichen; das prüft der Befehl selbst und `start.sh` beim nächsten Sitzungsbeginn (`test/projekt.test.js`).
- `node glossar.js --liste 02_glossar.md` schreibt die Stichwortliste für den Spielstand (je Eintrag Name, Haltung, Zeichen, Kurzzeile, `auch:`).

Die Befehle `--db`, `--batches`, `--kopie` und `--uebergabe` von vor 2.0 gibt es nicht mehr.

## Spoilerschutz

Kartentisch, Gepäck und Logbuch dürfen nur zeigen, was die Figur weiß. Für die Karte gibt es drei Sperren:

1. **Kartendaten kommen aus dem Spielstand**, nie aus der Spoilerdatei. Alles, was im `KARTE`-Objekt steht, ist im Widget lesbar, auch ohne gezeichnet zu werden. Darum gibt es keine versteckten Felder: Die Prüfung lehnt jedes Feld ab, das die Tabelle oben nicht kennt.
2. **Laufzeitsperre:** `karte.js` zeichnet nur Orte und Wege, deren `bekannt` `gesehen`, `karte` oder `gehoert` ist. Jeder Ort zeigt beim Antippen seine Herkunft: „Selbst gesehen.“, „Aus der Karte des Vogts.“ oder „Vom Hörensagen (Bodo).“
3. **Prüfung vor jeder Änderung:** `node pruefen.js kartendaten.js 02_spielstand.md 03_spielleitung_SPOILER.md` gibt die Daten frei oder sperrt sie. Die Spoilerdatei wird dabei nur gelesen, nie ausgegeben. Gesperrt wird, wenn
   - ein Ortsname (oder eine Schreibweise aus `namen`) nicht im Spielstand steht,
   - ein Wort oder eine Zahl aus Notizen, Beschriftungen, Gebiets- und Küstennamen nicht im Spielstand steht; steht es in der Spoilerdatei, sagt die Meldung das,
   - eine `id` ein Wort enthält, das nur die Spoilerdatei kennt,
   - eine Reisezeit in keiner Spielstandzeile steht, die beide Orte und die Zahl mit Stunden nennt („Rohrdorf – Mühlfurt 3 Stunden“, „vier Stunden“ zählt auch),
   - ein Weg ohne Zeit zwei Orte verbindet, die keine Spielstandzeile verbindet,
   - `gehoert` ohne `quelle` steht oder die Quelle nicht im Spielstand vorkommt,
   - ein Feld, eine Art oder ein Wert nicht erlaubt ist,
   - Spielstand oder Spoilerdatei fehlen.

Die Prüfung läuft nur bei der Spielleitung (Node). Spielstand und Spoilerdatei gehören nie ins Repository und nie ins Widget (`.gitignore`). `test/spoiler.test.js` prüft die Prüfung selbst: echte Daten müssen durchgehen, eingeschleuste Spoiler scheitern.

### Gepäck, Logbuch und Glossar

Dieselbe Prüfung, `node pruefen.js 02_inventar.md …`, `02_questlog.md …` oder `02_glossar.md …`, erkennt die Art an den Daten (`traeger`, `auftraege`; beim Glossar der Text mit seinen Rubriken) und nutzt `wissen.js`. Gesperrt wird, wenn

- ein Wort oder eine Zahl nicht im Spielstand steht oder nur in der Spoilerdatei; ein Feld, eine Art oder ein Wert nicht erlaubt ist (wie bei der Karte),
- ein Name (Ding, Träger) nicht im Spielstand steht; eine Quelle, ein Gegenüber beim Wort oder ein Glossar-Stichwort fehlt (Stichwörter müssen im Glossar stehen: `02_glossar.md` als weitere Datei, sonst der Abschnitt „Glossar“ des Spielstands),
- **Belegprüfung:** ein Satz aus Notiz, Text, Etappe, Termin oder Wort keine Zeile im Spielstand hat, die mindestens 70 % seiner Inhaltswörter trägt (Wortlaut eines Schriftstücks: 90 %). So lässt sich aus verstreuten Wörtern nichts Neues zusammensetzen,
- **Wortpaare:** ein Satz zwei benachbarte Inhaltswörter mit der Spoilerdatei teilt, die der Spielstand nicht in derselben Reihenfolge nah beieinander hat („verrät … Figur“, „versunkene Kapelle“),
- **Aufträge und Preise (Logbuch):** ein offener Auftrag ohne Meilenstein mit Preis, ein Faden oder eine Gefahr mit Meilenstein, ein Preis, der keine ganze Zahl über 0 ist, ein offener Meilenstein ohne Bedingung (Regelwerk 11.3; Abschnitt „Logbuch“). Die Bedingung eines Meilensteins braucht ihren Beleg im Spielstand wie jeder Satz: Der Kern nennt die Meilensteine mit Bedingung und Preis (Regelwerk 21.1),
- **Lore-Check (Logbuch):** ein Termin mit `mond` oder mit „Vollmond“/„Dunkelmond“ im Text nicht auf diese Mondphase fällt, `stand` nicht zu `heute` passt, die Stufengrenze in `ep` nicht Regelwerk 11.1 entspricht, EP, Frist, heute oder ein Termintag nicht im Spielstand stehen (einen Termin, den der Weltkalender festlegt, belegt der Mond).

- **Glossar:** Die Datei ist selbst Spielstand (der Abschnitt „Glossar“ in eigener Datei); darum vergleicht die Maschine hier keine Wörter mit dem übrigen Spielstand, sondern prüft Form, Namen, Lore und Verweise. Gesperrt wird, wenn der Text eine Zeile hat, die der Tisch nicht versteht (Rubrik, Haltung, Feld, Posten ohne Herkunft, Eintrag vor der ersten Rubrik); ein Name, den der übrige Spielstand nicht nennt (auch nicht unter `auch:`), ein Wort trägt, das nur die Spoilerdatei kennt; eine Kurzzeile oder ein Posten ein Wort trägt, das in der Spoilerdatei fett oder in einer Überschrift steht (meist ein Name) und sonst nirgends im Spielstand; eine Quelle (`von X`, `gelesen: X`, `laut X`) weder im übrigen Spielstand noch als Eintrag im Glossar steht; ein Logbuch-Titel nicht im Spielstand vorkommt; Selbstgesehenes eine fremde Quelle nennt; ein Tag nach heute liegt oder es ihn nicht gibt; ein Gefahrzeichen vorkommt, ohne dass der Kopf `Gefahr nach Stufe N` trägt, oder diese Stufe nicht die heutige Stufe der Figur ist (Regelwerk 12.2: nach dem Aufstieg alle Zeichen neu einschätzen und die Stufe im Kopf anpassen); 🎭 bei der eigenen Figur steht oder bei einer, die nicht unter `figuren` in der Weltchronik steht (Figurenliste mitgeben); ein Name doppelt ist; `siehe:` auf sich selbst oder auf etwas zeigt, das es im Glossar nicht gibt; `Ort:` nicht in den Kartendaten oder `Logbuch:` nicht im Logbuch steht (Kartendaten, Gepäck und Logbuch als weitere Dateien mitgeben; ohne sie bleibt das ungeprüft und die Prüfung sagt es); ein Eintrag keinen gültigen Posten hat (der Tisch würde ihn verschweigen).

Hinweise statt Sperren beim Glossar: Namen, die nur im Glossar stehen (Schlüsselwörter, die die Chronik des Spielstands nicht nennt); ein Gefahrzeichen, das sonst nirgends im Spielstand bei diesem Namen steht; ein Ort ohne Stelle auf der Karte, ein Ding ohne Stück im Gepäck; die Stufe der Figur im Spielstand nicht erkannt; eine Liste der Wörter, die außer im Glossar nur in der Spoilerdatei stehen, zum Überfliegen auf verirrte Namen. Was die Maschine nicht kann: einen wahren, aber nicht erlebten Posten erkennen, der mit gewöhnlichen Wörtern umschreibt, was die Spoilerdatei weiß. Das bleibt die Lektüre der Spielleitung vor dem Eintragen (Regelwerk 4.8).

Für Gepäck und Logbuch zählt `02_glossar.md` als Spielstand mit (als weitere Datei mitgeben): Ihre Glossar-Stichwörter müssen dort als Name oder unter `auch:` stehen, und ihre Sätze dürfen sich auf Posten des Glossars stützen.

Aufruf mit Querverweisen: `node pruefen.js 02_glossar.md 02_spielstand.md 03_spielleitung_SPOILER.md 02_geschichte.md 02_karte.json 02_inventar.json 02_questlog.json figuren.json` (`figuren.json`: `["Name", …]` der Figuren aus der Weltchronik); für die anderen Tische `node pruefen.js 02_inventar.json 02_spielstand.md 03_spielleitung_SPOILER.md 02_geschichte.md 02_glossar.md`.

**Teile des Spielstands:** Weitere Markdown-Dateien ohne Daten (etwa `02_geschichte.md`, „Was bisher geschah“ aus dem Spielerbuch) zählen wie der Spielstand selbst: für Wörter, Belege, Namen und Quellen. So bleibt der immer geladene Spielstand klein, und die Prüfung sieht trotzdem alles, was die Figur weiß (`test/teile.test.js`).

### Wissensbuch: Wer weiß was

Das Glossar sagt, was die Figur weiß und woher. Das Wissensbuch sagt dasselbe für die Leute des Reviers, damit kein NPC im Spiel etwas anspricht, das nie zu ihm gelangt ist (etwa ein Gespräch der Figur mit jemand anderem). Es steht als eigene Datei `wissensbuch.md` in der Ablage (seit Regelwerk 4.2) oder als Abschnitt in der Spoilerdatei; beides nie im Repository:

```
## Wer weiß was
*Stand: Tag 9 · Figur: Probefigur*
### Jost
- Die Probefigur fragt nach den Lichtern am Weiher. (erlebt, Tag 4)
### Hilmar
- Die Probefigur fragt nach den Lichtern am Weiher. (von Jost, Tag 6; Treffen in der Kapelle)
- Ein neuer Reisender reitet durch Rohrdorf. (Gerücht, Tag 7; die Fuhrleute reden darüber)
```

(Die erfundene Welt aus `test/wissensbuch.test.js`. Was zu Leben, Handwerk und Ort einer Person gehört, weiß sie ohnehin; von heiklen Dingen weiß sie nur, was in ihrem Abschnitt steht, Regelwerk 5.1.)

Jede Zeile endet mit der Herkunft: `erlebt` (war dabei), `von X` (X hat es erzählt: eine Figur des Buchs oder die Spielerfigur), `Gerücht` (aufgeschnappt; nach `;` steht, woher). Dazu der Welttag; nach `;` darf ein Grund stehen. Wissen von vor Welttag 1 steht auf Tag 1 mit dem Grund „vor dem Auftrag“: `(erlebt, Tag 1; vor dem Auftrag)`. Dieselbe Sache steht in jedem Abschnitt in denselben Worten, denn die Prüfung vergleicht Wörter: Bei kurzen Sätzen müssen alle Inhaltswörter wiederkehren, bei längeren darf je fünf eines fehlen.

In der eigenen Datei darf die Standzeile auch ganz am Anfang stehen, vor „## Wer weiß was“ (seit Wissensbuch 1.1). Eine Standzeile hinter einer anderen Überschrift, etwa der der Spoilerdatei, zählt nicht.

Prüfung: `node pruefen.js wissensbuch.md 02_spielstand.md 03_spielleitung_SPOILER.md 02_geschichte.md 02_glossar.md`; steht das Wissensbuch in der Spoilerdatei, ist sie Daten und Spoilerdatei zugleich: `node pruefen.js 03_spielleitung_SPOILER.md 02_spielstand.md 03_spielleitung_SPOILER.md 02_geschichte.md 02_glossar.md` (das Glossar dazu, damit Wissen der Figur zählt). Gesperrt wird, wenn

- `von X` keine Kette hat: X hat dieselbe Sache nicht in seinem Abschnitt (oder erst später), hat sie der Spielerfigur nicht erzählt (kein Posten „von X“ im Glossar), oder ist die Spielerfigur und wusste sie laut Glossar und Spielstand nicht; X ist niemand (kein Abschnitt, keine Quelle im Glossar, nicht die Figur); die Kette läuft im Kreis,
- ein Gerücht keinen Grund hat, ein Tag nach dem Stand liegt, eine Zeile keine Herkunft hat, eine Figur zwei Abschnitte hat, der Spielstand fehlt.

Hinweise: `erlebt`, ohne dass eine Zeile des Spielstands oder der Spoilerdatei die Figur bei der Sache nennt (war sie dabei?); `von X` zwischen zwei Figuren des Reviers ohne eine Zeile, die beide zusammen nennt, und ohne Grund (wann haben sie gesprochen?); eine Figur, die weder Spielstand noch Spoilerdatei kennt. `test/wissensbuch.test.js` prüft das an der erfundenen Welt.

Die Spielleitung führt das Buch beim Sitzungsende nach: Wer in einer Szene dabei war, bekommt sie als `erlebt`; wer etwas weitererzählt, gibt es mit `von` und Tag weiter. Im Spiel spricht ein NPC heikle Dinge nur an, wenn sie in seinem Abschnitt stehen (Regelwerk 5.1).

Wortvergleich: Wörter werden ohne Umlaute und Groß-/Kleinschreibung verglichen; Beugungen gelten als gleich, wenn Wortanfang und Länge nahe beieinander liegen („überfallen“ und „Überfall“, nicht „Hain“ und „Haken“). Wer einen Begriff neu einführt, trägt ihn zuerst in den Spielstand ein.

### Eigenheiten der Prüfung

Jede dieser Sperren hat schon eine Runde gekostet; wer sie kennt, schreibt gleich so, dass die Prüfung durchgeht.

- **Sätze enden an `.`, `!`, `?` und `;` vor einem Leerzeichen.** Ein Datum mitten im Satz teilt ihn darum: Nach „am 12.“ beginnt für die Belegprüfung ein neuer Satz, und jedes Stück braucht seine eigene Zeile im Spielstand. Umgekehrt endet ein Satz nicht an einem schließenden Anführungszeichen: „Geh.“ und was danach kommt, zählen als ein Satz. Abhilfe: das Datum ausschreiben oder ans Satzende stellen, wörtliche Rede in einen eigenen Satz setzen.
- **Zahlen müssen im Spielstand stehen**, auch die in Texten. Der Tag eines Termins (`termine[].tag`) zählt nur als Zahl, etwa als „Tag 44“ oder „Welttag 44“; ein Kalenderdatum allein („16. Patchwall“) belegt ihn nicht. Ausnahme: Voll- und Dunkelmond mit `mond`.
- **Zahlenfelder sind Zahlen, keine Texte:** `frist`, `heute`, `welttag`, `tag` und `rk` stehen ohne Anführungszeichen (`"frist": 28`, nicht `"frist": "28"`).
- **Jedes Wort eines Textfelds zählt**, auch der Titel eines Tischs und die Schadensart einer Waffe. Was dort steht („Logbuch“, „Hieb“), muss als Wort im Spielstand vorkommen.
- **`figuren.json` prüft nur Glossareinträge mit 🎭.** Hat das Glossar keinen, genügt die eigene Figur in der Liste.
- **Das Wissensbuch als eigene Datei** braucht seine Standzeile (oben), sonst bleiben seine Tage ungeprüft.
- **`--ohne-kern`** (irgendwo im Aufruf) zeigt nach dem Ergebnis, was allein am Kern hängt: die Sätze, die ohne `02_spielstand.md` keinen Beleg mehr hätten, und die Zahl der Namen, Wörter und Zahlen, die nur dort stehen (Regelwerk 21.1, „Schreiben vor Kürzen“). Am Ergebnis ändert der Schalter nichts; sind keine Teile des Spielstands mitgegeben, sagt er nur das.

## Werkzeuge holen

Die Prüfung und das Spielerbuch laufen in der Arbeitsumgebung der Spielleitung (Node), im Stand `tische_stand` aus der Weltchronik. Seit Regelwerk 4.11 ist das der erste Aufruf einer Sitzung (Regelwerk 4.2 und 21.3; seit dem 13.12.2026 mit festem Stand, bevor etwas läuft, und erst, wenn der Spieler die Sitzung beginnt):

```sh
git clone -q --depth 1 https://github.com/MaxwellSilverhammer-mk/wegwart-karte;
git -C wegwart-karte fetch -q --depth 1 origin 47e152402f157b397f628bf3be7298e744bb82c0 \
  && git -C wegwart-karte checkout -q 47e152402f157b397f628bf3be7298e744bb82c0 \
  && sh wegwart-karte/start.sh
```

`start.sh [<Stand>] [--sitzung N] [--tests] [--alle] [--ohne-netz]` liest nur und probiert die Werkzeuge erst mit `--tests` (einmal je Sitzung vor ihrem ersten Gebrauch: `sh wegwart-karte/start.sh --ohne-netz --tests`). Es nimmt den Stand als erstes Argument, sonst liest es ihn aus dem Regelwerk des Projekts (`/mnt/project/…00_regelwerk.md`, die Stelle „`{STAND}` = …“), sonst aus `docs/00_regelwerk.md` im Repository; es holt ihn (`git fetch --depth 1 origin <Stand>`, `git checkout`) und sagt, ob er eingestellt ist. Liegen im Projekt mehrere Regelwerke oder Werkstätten (beim Umstieg die alten neben den neuen), gilt je die höchste Fassung, und `start.sh` nennt die übrigen zum Löschen. Hat das Projektabbild kein Regelwerk, legt `start.sh` Regelwerk und Werkstatt von main (mit `git show` gelesen, nichts davon läuft; ohne Netz aus dem Klon) als `00_regelwerk.md` und `00_werkstatt.md` in den Arbeitsordner, bevor es den Stand einstellt: Der Stand liegt einen Commit vor den Texten und trägt noch die der Fassung davor. Eine neuere Fassung im Arbeitsordner überschreibt es dabei nie. Mit dem Aufruf oben liegt der Stand schon im Ordner, bevor `start.sh` läuft; der alte Aufruf ohne Commit startet die Datei von HEAD, die den Stand danach einstellt. Ist das Projektabbild leer (keine Datei außer `.in_memory`), meldet es Abschrift, Spoilerdatei, Zusagen und Register als UNBEKANNT, nie als „keine“. Sonst meldet es in wenigen Zeilen:

| Zeile | Inhalt |
|---|---|
| `Stand:` | der eingestellte Commit und woher er stammt, oder „NICHT EINGESTELLT“ mit dem Handgriff |
| `Werkzeuge:` | Node; mit `--tests`, wie viele Testdateien bestanden haben (die der Werkzeuge der Spielleitung; mit `--alle` auch die der Tische, rund eine Minute), gescheiterte beim Namen, sonst „nicht probiert“ mit dem Handgriff. Ohne Node: Es gilt die Wortregel |
| `Projekt:` | die Fassungen von Regelwerk und Werkstatt im Projektabbild (es folgt dem Schreiben nicht sicher, und Dateien aus der GitHub-Quelle eines Projekts liegen dort nicht); dazu, wenn es zutrifft: mehrere Fassungen nebeneinander, Regelwerk und Werkstatt verschiedener Fassung, eine neuere Fassung im Repository, oder wo die Texte aus dem Repository im Arbeitsordner liegen |
| `Abschrift:` | setzt die Teile des Spielstands nach dem Verzeichnis zu `./02_spielstand_projekt.md` zusammen und prüft jede Prüfsumme und die des Ganzen: „vollständig“ oder „HALB GESCHRIEBEN ODER VERALTET“ mit dem Teil, an dem es liegt. Liegt der Spielstand noch als ein Dokument im Projekt, sagt es das; liegt das alte Dokument noch neben den Teilen (oder die alte Spoilerdatei neben dem Zeiger), nennt es das zum Löschen |
| `Spoilerdatei:` | ob im Projekt die Datei liegt oder nur der Zeiger (`claude/03_spoiler_zeiger.md`; Regelwerk 21.1) |
| `Zusagen:` | jedes Dokument `claude/zusage_….md` (auch in Unterordnern), dessen erste Zeile nicht mit „Erledigt“ beginnt (Regelwerk 21.3) |
| `Register:` | aus `claude/massnahmen.md` (Werkstatt 21.9) jede Maßnahme und jeder Vorschlag, bei denen unter „Urteil“ oder „Entscheidung“ noch „offen“ steht, mit dem Termin aus der Spalte „… fällig“; „FÄLLIG“, wenn der Termin („SE 19“) die laufende Sitzung erreicht hat. Die Sitzung nimmt es aus dem Kopf des Spielstands („nach Sitzung 18“ heißt: jetzt 19) oder aus `--sitzung` |

Was dort als fehlend steht, sagt die Spielleitung nicht zu. `OERIK_PROJEKT` und `OERIK_ARBEIT` setzen einen anderen Projekt- und Arbeitsordner (für `test/start.test.js`). Von Hand geht es wie bisher:

```sh
curl -sL https://codeload.github.com/MaxwellSilverhammer-mk/wegwart-karte/tar.gz/<STAND> | tar xz   # legt wegwart-karte-<STAND>/ an
# oder: git clone -q https://github.com/MaxwellSilverhammer-mk/wegwart-karte && git -C wegwart-karte checkout -q <STAND>
```

Aus der Shell sind jsDelivr und raw.githubusercontent.com oft gesperrt, GitHub selbst nicht (geprüft am 21.10.2026). Die Widgets im Chat laden dagegen über jsDelivr. Geht keins von beiden, gilt die Wortregel aus Regelwerk 4.8.

In der Arbeitsumgebung der Claude-App antwortet `codeload.github.com` mit 403; `git` geht, auch ohne dass das Repository mit `add_repo` angemeldet ist (geprüft am 29.11.2026; am 29.10.2026 ging es erst nach `add_repo` zum Lesen). Darum erst `git clone`, und `add_repo` nur, wenn das scheitert. Ein `git clone --depth 1` liefert HEAD, nicht den Stand:

```sh
git clone -q --depth 1 https://github.com/MaxwellSilverhammer-mk/wegwart-karte
git -C wegwart-karte fetch -q --depth 1 origin <STAND> && git -C wegwart-karte checkout -q <STAND>
```

`kacheln.js` wird nie von Hand geändert: Die einzige Quelle der Kacheln ist die Seite „Kacheln der Kampfkarte“ (Artefakt des Weltenhüters). Neue Fassung holen (Artifact, `read`, Pfad `index.html`), dann `node kacheln-bauen.js <index.html> > kacheln.js`; die erste Zeile nennt die Prüfsumme der Quelle. Die Probekarten der Seite bleiben dabei weg.

## Versionen

Wie beim Würfelkasten lädt die Spielleitung einen festen Stand (Commit oder Tag). Eine neue Fassung gilt erst, wenn der Weltenhüter sie im Regelwerk einträgt. Kartentisch 1.0, Gepäck 3.0 (Umrisszeichen, Seltenheit und Marke, seit Regelwerk 3.10; 70 Zeichen seit Regelwerk 4.2), Logbuch 1.1 (seit Regelwerk 4.11: Meilensteine mit Preis, Gemeindeaufträge, die Regelprüfung `--pruefe`; davor 1.0), Rast 1.0, Handel 1.0, Glossar 1.0 (seit Regelwerk 4.10 mit Geschlecht und Anrede), Wissensbuch 1.1 (seit Regelwerk 4.2: eigene Datei mit der Standzeile am Anfang), Szenenblatt 1.3 und Antwortprüfung 1.1 (seit Regelwerk 4.10; das Szenenblatt beschlossen mit 4.8), Spielerbuch 2.0 (seit Regelwerk 4.2: Buch und Ablage als Dateien statt Datenbank; davor 1.2 seit Regelwerk 3.16, die Ablage seit 3.5; seit Regelwerk 4.11 schreibt der Buchbinder mit `--projekt` die Abschrift in Teilen), Start 1.0 (`start.sh`, seit Regelwerk 4.11), Titel 1.1 (1.0 seit Regelwerk 3.6, 1.1 mit Bildnis), Kampf 1.11 (1.0 seit Regelwerk 3.15, 1.1 seit 3.17, 1.6 seit 3.19, 1.8 seit 3.20, 1.9 seit 3.21, 1.10 mit `buehne.js` seit 3.22, 1.11 mit den Kachelsets seit 3.23); seit Regelwerk 3.0 gilt ein Stand für alle Dateien. Regelwerk und Werkstatt liegen unter `docs/`, je als Fassung (`regelwerk-<Version>.md`, `werkstatt-<Version>.md`) und seit Regelwerk 4.11 mit demselben Text unter festem Namen (`00_regelwerk.md`, `00_werkstatt.md`): Diese beiden wählt ein Projekt als GitHub-Quelle, und `start.sh` liest aus `00_regelwerk.md` den Stand, wenn das Projekt kein Regelwerk hat. `test/docs.test.js` hält beide gleich. Was sich geändert hat, steht in `docs/aenderungen.md`.
