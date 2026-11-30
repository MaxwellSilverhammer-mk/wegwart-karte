#!/bin/sh
# start.sh – der erste Aufruf jedes Chats (Regelwerk 4.2 und 21.3, seit 4.11)
#
#   git clone -q --depth 1 https://github.com/MaxwellSilverhammer-mk/wegwart-karte; sh wegwart-karte/start.sh
#
# Stellt den gültigen Stand der Tische ein, probiert die Werkzeuge und meldet in wenigen Zeilen, was dieser Chat kann,
# ob die Abschrift des Spielstands im Projekt vollständig ist, welche Zusagen offen sind und was aus dem Register
# fällig ist. Was hier steht, gilt: Die Spielleitung sagt nichts zu, was fehlt.
#
# Gestartet wird immer die Datei von HEAD (der Clone holt HEAD); erst danach stellt sie den Stand ein. Liegen im
# Projekt mehrere Regelwerke, gilt die höchste Fassung; hat das Projektabbild keins, kommen Regelwerk und Werkstatt
# von HEAD als 00_regelwerk.md und 00_werkstatt.md in den Arbeitsordner.
#
#   sh start.sh [<Stand>] [--sitzung N] [--alle] [--ohne-netz] [--ohne-tests]
#     <Stand>       der Commit (40 Zeichen); sonst aus dem Regelwerk im Projekt, sonst aus dem im Repository
#     --sitzung N   die laufende Sitzung; sonst aus dem Kopf des Spielstands („nach Sitzung N“ heißt: jetzt N+1)
#     --alle        alle Tests laufen lassen, auch die der Tische (rund eine Minute)
#     --ohne-netz   nichts holen: der Stand bleibt, wie er auf der Platte liegt
#     --ohne-tests  die Werkzeuge nicht probieren (nur für den Test dieses Skripts)
#   Umgebung: OERIK_PROJEKT (sonst /mnt/project), OERIK_ARBEIT (sonst der Ordner, aus dem gerufen wird)
#
# Alles steht in einer Funktion, damit das Skript ganz gelesen ist, bevor es den Stand wechselt.

summe() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -c1-64
  else shasum -a 256 "$1" | cut -c1-64; fi
}

# fassung <Datei> <Wort der Kopfzeile>: „4.11“ aus „**Version 4.11 · …“ oder „**Zum Regelwerk 4.11 · …“
fassung() { sed -n "s/^\*\*$2 \([0-9][0-9]*\.[0-9][0-9]*\).*/\1/p" "$1" 2>/dev/null | head -1; }
# rang <Fassung>: eine Zahl zum Vergleichen (4.9 vor 4.10)
rang() { echo "${1:-0.0}" | awk -F. '{ printf "%d", $1 * 10000 + $2 }'; }
# beste <Namensmuster> <Wort der Kopfzeile>: unter mehreren Dateien des Projekts die mit der höchsten Fassung.
# Beim Umstieg liegen alte und neue nebeneinander, bis der Spieler die alten löscht (Werkstatt 22.5).
beste() {
  BESTE=""; BESTE_V=""; BESTE_ALLE=""; BESTE_N=0; _bk=-1
  find "$PROJ" -maxdepth 3 -name "$1" 2>/dev/null | sort > "$ARBEIT/.start_dateien.$$"
  while IFS= read -r _f; do
    _v=$(fassung "$_f" "$2"); _k=$(rang "$_v")
    BESTE_N=$((BESTE_N + 1)); BESTE_ALLE="${BESTE_ALLE:+$BESTE_ALLE, }${_v:-ohne Fassung}"
    if [ "$_k" -gt "$_bk" ]; then _bk=$_k; BESTE="$_f"; BESTE_V="$_v"; fi
  done < "$ARBEIT/.start_dateien.$$"
  rm -f "$ARBEIT/.start_dateien.$$"
}

main() {
  HIER=$(cd "$(dirname "$0")" && pwd)
  ARBEIT=${OERIK_ARBEIT:-$(pwd)}
  PROJ=${OERIK_PROJEKT:-/mnt/project}
  STAND=""; SITZUNG=""; ALLE=0; NETZ=1; TESTS=1
  while [ $# -gt 0 ]; do
    case "$1" in
      --sitzung) SITZUNG="$2"; shift; [ $# -gt 0 ] && shift ;;
      --alle) ALLE=1; shift ;;
      --ohne-netz) NETZ=0; shift ;;
      --ohne-tests) TESTS=0; shift ;;
      *) if echo "$1" | grep -Eq '^[0-9a-f]{40}$'; then STAND="$1"; else echo "start.sh: unbekanntes Argument „$1“" >&2; fi; shift ;;
    esac
  done
  echo "== Start (wegwart-karte) =="

  # ---- Projektdateien
  REGEL=""; WERK=""; RV=""; WV=""; RN=0; WN=0; RALLE=""; WALLE=""
  if [ -d "$PROJ" ]; then
    beste '*00_regelwerk.md' 'Version'; REGEL=$BESTE; RV=$BESTE_V; RN=$BESTE_N; RALLE=$BESTE_ALLE
    beste '*00_werkstatt.md' 'Zum Regelwerk'; WERK=$BESTE; WV=$BESTE_V; WN=$BESTE_N; WALLE=$BESTE_ALLE
  fi
  # Die Texte im Repository gehören zu HEAD: Der Stand liegt einen Commit davor und trägt noch die alten. Darum
  # jetzt lesen, bevor der Stand eingestellt wird. Hat das Projektabbild kein Regelwerk (etwa weil es aus der
  # GitHub-Quelle kommt und dort nicht als Datei liegt), kommen beide Texte in den Arbeitsordner, nie eine ältere
  # Fassung über eine neuere.
  RREPO=""; ARBREGEL="$ARBEIT/00_regelwerk.md"; ARBWERK="$ARBEIT/00_werkstatt.md"; GEHOLT=0
  [ -f "$HIER/docs/00_regelwerk.md" ] && RREPO=$(fassung "$HIER/docs/00_regelwerk.md" 'Version')
  if [ -z "$REGEL" ] && [ -n "$RREPO" ] && [ -f "$HIER/docs/00_werkstatt.md" ]; then
    if [ ! -f "$ARBREGEL" ] || [ "$(rang "$RREPO")" -ge "$(rang "$(fassung "$ARBREGEL" 'Version')")" ]; then
      cp "$HIER/docs/00_regelwerk.md" "$ARBREGEL" && cp "$HIER/docs/00_werkstatt.md" "$ARBWERK" && GEHOLT=1
    fi
  fi

  # ---- Stand: Argument, sonst Regelwerk im Projekt, sonst das aus dem Repository (im Arbeitsordner oder unter docs/)
  WOHER="Argument"
  muster='`{STAND}` = `[0-9a-f]\{40\}`'
  if [ -z "$STAND" ] && [ -n "$REGEL" ]; then
    STAND=$(grep -o "$muster" "$REGEL" | head -1 | grep -o '[0-9a-f]\{40\}'); WOHER="Regelwerk im Projekt"
  fi
  if [ -z "$STAND" ] && [ -z "$REGEL" ] && [ -f "$ARBREGEL" ]; then
    STAND=$(grep -o "$muster" "$ARBREGEL" | head -1 | grep -o '[0-9a-f]\{40\}')
    if [ "$GEHOLT" = 1 ]; then WOHER="Regelwerk im Repository"; else WOHER="Regelwerk im Arbeitsordner"; fi
  fi
  if [ -z "$STAND" ] && [ -f "$HIER/docs/00_regelwerk.md" ]; then
    STAND=$(grep -o "$muster" "$HIER/docs/00_regelwerk.md" | head -1 | grep -o '[0-9a-f]\{40\}'); WOHER="Regelwerk im Repository"
  fi
  IST=""
  if command -v git >/dev/null 2>&1 && [ -d "$HIER/.git" ]; then
    IST=$(git -C "$HIER" rev-parse HEAD 2>/dev/null)
    if [ -n "$STAND" ] && [ "$IST" != "$STAND" ] && [ "$NETZ" = 1 ]; then
      git -C "$HIER" fetch -q --depth 1 origin "$STAND" 2>/dev/null && git -C "$HIER" checkout -q "$STAND" 2>/dev/null
      IST=$(git -C "$HIER" rev-parse HEAD 2>/dev/null)
    fi
  fi
  if [ -z "$STAND" ]; then echo "Stand: nicht gefunden (kein Regelwerk mit {STAND}); es liegt ${IST:-kein Commit} vor. In meta/welt nachsehen (tische_stand)."
  elif [ "$IST" = "$STAND" ]; then echo "Stand: $STAND eingestellt (aus: $WOHER)"
  else echo "Stand: NICHT EINGESTELLT. Gewollt $STAND (aus: $WOHER), auf der Platte ${IST:-kein Commit}. Mit „git fetch --depth 1 origin <Stand>“ und „git checkout <Stand>“ nachholen."
  fi

  # ---- Werkzeuge
  if [ "$TESTS" = 0 ]; then echo "Werkzeuge: nicht probiert (--ohne-tests)"
  elif command -v node >/dev/null 2>&1; then
    if [ "$ALLE" = 1 ]; then LISTE=$(cd "$HIER/test" && ls *.test.js | sed 's/\.test\.js$//' | grep -v '^start$')
    else LISTE="glossar spoiler wissen wissensbuch teile questlog projekt buehne buch szene antwort"; fi
    GUT=0; SCHLECHT=""
    for t in $LISTE; do
      [ -f "$HIER/test/$t.test.js" ] || continue
      if (cd "$HIER" && node "test/$t.test.js" >/dev/null 2>&1); then GUT=$((GUT + 1)); else SCHLECHT="$SCHLECHT $t"; fi
    done
    if [ -z "$SCHLECHT" ]; then echo "Werkzeuge: Node $(node --version), $GUT Testdateien bestanden"
    else echo "Werkzeuge: Node $(node --version), $GUT Testdateien bestanden, GESCHEITERT:$SCHLECHT. Diese Werkzeuge nicht benutzen, dem Spieler sagen."; fi
  else
    echo "Werkzeuge: KEIN NODE. Prüfung, Szenenblatt, Antwortprüfung und Buchbinder laufen nicht; es gilt die Wortregel (Werkstatt 4.8)."
  fi

  # ---- Projekt: Fassungen, Abschrift, Spoilerdatei
  if [ ! -d "$PROJ" ]; then
    echo "Projekt: $PROJ gibt es nicht. Projektdateien mit project_read lesen; Abschrift, Zusagen und Register sind hier nicht prüfbar."
    [ -f "$ARBREGEL" ] && echo "  Regelwerk $(fassung "$ARBREGEL" 'Version') und Werkstatt aus dem Repository liegen im Arbeitsordner: $ARBREGEL, $ARBWERK."
  else
    echo "Projekt: Regelwerk ${RV:-fehlt}, Werkstatt ${WV:-fehlt} (Abbild des Projekts; es folgt dem Schreiben nicht sicher)"
    [ "$RN" -gt 1 ] && echo "  Im Projekt liegen $RN Regelwerke ($RALLE): Es gilt $RV; die älteren löscht der Spieler (Werkstatt 22.5)."
    [ "$WN" -gt 1 ] && echo "  Im Projekt liegen $WN Werkstätten ($WALLE): Es gilt $WV; die älteren löscht der Spieler (Werkstatt 22.5)."
    [ -n "$RV" ] && [ -n "$WV" ] && [ "$RV" != "$WV" ] && echo "  REGELWERK UND WERKSTATT PASSEN NICHT ZUSAMMEN ($RV und $WV): dem Spieler sagen, beide gehören zur selben Fassung."
    if [ -z "$REGEL" ] && [ -f "$ARBREGEL" ]; then
      echo "  Im Projektabbild liegt kein Regelwerk. Regelwerk $(fassung "$ARBREGEL" 'Version') und Werkstatt aus dem Repository liegen im Arbeitsordner: $ARBREGEL, $ARBWERK."
    elif [ -n "$RV" ] && [ -n "$RREPO" ] && [ "$(rang "$RREPO")" -gt "$(rang "$RV")" ]; then
      echo "  Im Repository liegt Regelwerk $RREPO, im Projekt $RV: dem Spieler sagen (Regelwerk 18); in der GitHub-Quelle des Projekts „Sync now“ (Regelwerk 22)."
    fi

    VERZ=$(find "$PROJ" -maxdepth 3 -name '*02_spielstand_teile.md' 2>/dev/null | head -1)
    EINS=$(find "$PROJ" -maxdepth 3 -name '*02_spielstand.md' 2>/dev/null | head -1)
    KOPF=""
    if [ -n "$VERZ" ]; then
      ANZ=$(sed -n 's/^Teile: *\([0-9][0-9]*\).*/\1/p' "$VERZ" | head -1)
      GANZ=$(sed -n 's/^Ganz:.*sha256 *\([0-9a-f]\{64\}\).*/\1/p' "$VERZ" | head -1)
      ZIEL="$ARBEIT/02_spielstand_projekt.md"; : > "$ZIEL"; FEHL=""; N=0
      awk -F'|' '/^\| *[0-9]+ *\|/ { for (i = 2; i < NF; i++) gsub(/^ +| +$/, "", $i); print $2 "\t" $3 "\t" $(NF-1) }' "$VERZ" > "$ARBEIT/.start_teile.$$"
      while IFS="$(printf '\t')" read -r NR DOK SOLL; do
        [ -n "$ANZ" ] && [ "$NR" -gt "$ANZ" ] && continue
        DATEI="$PROJ/$(echo "$DOK" | tr '/' '_')"
        [ -f "$DATEI" ] || DATEI=$(find "$PROJ" -maxdepth 3 -name "*$(basename "$DOK")" 2>/dev/null | head -1)
        if [ -z "$DATEI" ] || [ ! -f "$DATEI" ]; then FEHL="$FEHL Teil $NR fehlt;"; continue; fi
        [ "$(summe "$DATEI")" = "$SOLL" ] || FEHL="$FEHL Teil $NR passt nicht zum Verzeichnis;"
        cat "$DATEI" >> "$ZIEL"; N=$((N + 1))
        [ "$NR" = 1 ] && KOPF=$(head -5 "$DATEI")
      done < "$ARBEIT/.start_teile.$$"
      rm -f "$ARBEIT/.start_teile.$$"
      [ -n "$GANZ" ] && [ "$(summe "$ZIEL")" != "$GANZ" ] && FEHL="$FEHL das Ganze passt nicht zur Prüfsumme;"
      if [ -z "$FEHL" ] && [ "$N" -gt 0 ]; then echo "Abschrift: $N Teile, vollständig, sha256 $(summe "$ZIEL" | cut -c1-12)… Zusammengesetzt als $ZIEL"
      else echo "Abschrift: HALB GESCHRIEBEN ODER VERALTET:${FEHL:- keine Teile im Verzeichnis.} Es gilt die Ablage; das nächste Sitzungsende schreibt neu (Werkstatt 21.3, Schritt 11)."; fi
      [ -n "$EINS" ] && echo "  Daneben liegt noch das alte Dokument $(basename "$EINS"): Es gilt nicht mehr, der Spieler löscht es (Werkstatt 22.5)."
    elif [ -n "$EINS" ]; then
      KOPF=$(head -5 "$EINS")
      echo "Abschrift: ein Dokument ($(basename "$EINS"), sha256 $(summe "$EINS" | cut -c1-12)…), noch nicht in Teilen (Werkstatt 22.5)"
    else
      echo "Abschrift: kein Spielstand im Projekt. Erste Sitzung, oder der Spielstand liegt nur in der Ablage."
    fi
    ALTSP=$(find "$PROJ" -maxdepth 3 -name '*03_spielleitung_SPOILER.md' 2>/dev/null | head -1)
    if [ -n "$(find "$PROJ" -maxdepth 3 -name '*03_spoiler_zeiger.md' 2>/dev/null | head -1)" ]; then
      echo "Spoilerdatei: nur in der Ablage (Zeiger im Projekt). Ohne Ablage keine Szene (Regelwerk 21.1)."
      [ -n "$ALTSP" ] && echo "  Daneben liegt noch das alte Dokument $(basename "$ALTSP"): Es gilt nicht mehr, der Spieler löscht es (Werkstatt 22.5)."
    elif [ -n "$ALTSP" ]; then echo "Spoilerdatei: im Projekt, kein Zeiger"; fi

    # ---- Sitzung: Argument, sonst aus dem Kopf des Spielstands
    if [ -z "$SITZUNG" ] && [ -n "$KOPF" ]; then
      LETZTE=$(echo "$KOPF" | sed -n 's/.*nach Sitzung \([0-9][0-9]*\).*/\1/p' | head -1)
      [ -n "$LETZTE" ] && SITZUNG=$((LETZTE + 1))
    fi

    # ---- Zusagen (Regelwerk 21.3)
    OFFEN=0; ZEILEN=""
    for f in "$PROJ"/*zusage_*.md; do
      [ -f "$f" ] || continue
      ERSTE=$(grep -m1 . "$f" | cut -c1-110)
      case "$ERSTE" in Erledigt*|"# Erledigt"*) continue ;; esac
      OFFEN=$((OFFEN + 1)); ZEILEN="$ZEILEN
  - $(basename "$f"): $ERSTE"
    done
    if [ "$OFFEN" = 0 ]; then echo "Zusagen: keine offen"; else echo "Zusagen: $OFFEN OFFEN, vor dem Spiel lesen, beim Sitzungsende abarbeiten:$ZEILEN"; fi

    # ---- Register (Werkstatt 21.9)
    REG=$(find "$PROJ" -maxdepth 3 -name '*massnahmen.md' 2>/dev/null | head -1)
    if [ -z "$REG" ]; then echo "Register: keins (claude/massnahmen.md)"
    else
      awk -F'|' -v sitzung="${SITZUNG:-0}" '
        function trim(s) { gsub(/^[ \t]+|[ \t]+$/, "", s); return s }
        /^## / { art = ($0 ~ /Vorschl/) ? "Vorschlag" : "Maßnahme"; kopf = 0; next }
        /^\|/ {
          if (!kopf) { cf = 0; cu = 0; for (i = 2; i < NF; i++) { n = trim($i); if (n ~ /fällig$/ && n != "Fällig") cf = i; if (n == "Urteil" || n == "Entscheidung") cu = i } kopf = 1; next }
          if ($2 ~ /^[ :-]+$/) next
          if (!cu || trim($cu) != "offen") next
          offen++; wann = cf ? trim($cf) : ""; z = wann; gsub(/[^0-9]/, "", z)
          faellig = (sitzung > 0 && z != "" && z + 0 <= sitzung + 0)
          if (faellig) reif++
          printf "  - %s %s: %s%s\n", art, trim($2), (wann == "" ? "ohne Termin" : wann), (faellig ? " · FÄLLIG" : "")
        }
        END { printf "%d %d\n", offen, reif }' "$REG" > "$ARBEIT/.start_register.$$"
      ZAHL=$(tail -1 "$ARBEIT/.start_register.$$")
      echo "Register: ${ZAHL% *} offen, davon ${ZAHL#* } fällig$( [ -n "$SITZUNG" ] && echo " (Sitzung $SITZUNG)" || echo " (Sitzung unbekannt: mit --sitzung N aufrufen)")"
      sed '$d' "$ARBEIT/.start_register.$$"
      rm -f "$ARBEIT/.start_register.$$"
    fi
  fi
  echo "Sonst: Dateiweg zu den Artefakten, Datenbank und Hilfsagent stehen in der Werkzeugliste des Chats (Werkstatt 4.7)."
}

# Aufruf und Ende in einer Zeile: Die Shell liest sie ganz, bevor main den Stand wechselt.
main "$@"; exit $?
