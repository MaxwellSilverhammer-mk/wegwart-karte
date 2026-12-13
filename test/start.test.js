// start.sh, der erste Aufruf einer Sitzung (Regelwerk 4.2 und 21.3, seit 4.11): Stand, Projekt, Abschrift, Zusagen, Register.
// Erfundenes Projekt in einem Temp-Ordner; --ohne-netz, damit nichts geholt wird. Die Werkzeuge probiert start.sh
// seit dem 13.12.2026 nur mit --tests; --ohne-tests bleibt erlaubt und ändert nichts.
'use strict';
var path = require('path'), assert = require('assert'), fs = require('fs'), os = require('os'), cp = require('child_process');
var WURZEL = path.join(__dirname, '..'), START = path.join(WURZEL, 'start.sh');
var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'start-')), proj = path.join(dir, 'projekt'), arbeit = path.join(dir, 'arbeit');
fs.mkdirSync(proj); fs.mkdirSync(arbeit);
var n = 0;
function ok(name, f) { f(); n++; console.log('ok  ' + name); }
function schreib(name, text) { fs.writeFileSync(path.join(proj, name), text); }
function lauf(args, projekt, ordner) {
  var r = cp.spawnSync('sh', [START, '--ohne-netz', '--ohne-tests'].concat(args || []), { encoding: 'utf8', cwd: ordner || arbeit, env: Object.assign({}, process.env, { OERIK_PROJEKT: projekt || proj, OERIK_ARBEIT: ordner || arbeit }) });
  return r.stdout + r.stderr;
}
function regelwerk(fassung, stand) { return '# Oerik – Regelwerk der geteilten Welt\n\n**Version ' + fassung + ' · 1. Dezember 2026 · Weltenhüter: Max**\n\n- `{STAND}` ist der feste Commit. Seit ' + fassung + ': `{STAND}` = `' + stand + '`.\n'; }
function werkstatt(fassung) { return '# Oerik – Werkstatt der Spielleitung\n\n**Zum Regelwerk ' + fassung + ' · 1. Dezember 2026 · Weltenhüter: Max**\n'; }
var STAND = '0123456789abcdef0123456789abcdef01234567';
schreib('00_regelwerk.md', '# Oerik – Regelwerk der geteilten Welt\n\n**Version 4.11 · 1. Dezember 2026 · Weltenhüter: Max**\n\n- `{STAND}` ist der feste Commit. Seit 4.11 (Logbuch 1.1): `{STAND}` = `' + STAND + '`; davor seit 4.10 `a1c317e393e3b3edbcdb595c3ab59adc3462f248`.\n');
schreib('claude_00_werkstatt.md', '# Oerik – Werkstatt der Spielleitung\n\n**Zum Regelwerk 4.11 · 1. Dezember 2026 · Weltenhüter: Max**\n');

// Abschrift in Teilen, gebaut mit dem Buchbinder
var kern = '# Spielstand der Probefigur nach Sitzung 18\n\nAdresse des Spielerbuchs: (erfunden)\n\n## Jetzt\n- Die Probefigur steht in Mühlfurt.\n\n## Inventar\n- Wanderstab 1 kg.\n- Brief des Vogts.\n\n## Karte\n- Mühlfurt, eine Stunde bis zur Furt.\n';
var ablage = path.join(dir, 'ablage'), teile = path.join(dir, 'teile'); fs.mkdirSync(ablage);
fs.writeFileSync(path.join(ablage, '02_spielstand.md'), kern);
var b = cp.spawnSync(process.execPath, [path.join(WURZEL, 'seite', 'bauen.js'), '--projekt', path.join(ablage, '02_spielstand.md'), teile, '--grenze', '120'], { encoding: 'utf8' });
assert.strictEqual(b.status, 0, b.stderr);
fs.readdirSync(teile).forEach(function (f) { fs.copyFileSync(path.join(teile, f), path.join(proj, 'claude_' + f)); });
var anzahl = fs.readdirSync(teile).length - 1;
schreib('claude_03_spoiler_zeiger.md', 'Die Spoilerdatei dieser Figur liegt nur in der Ablage.\n');
schreib('claude_zusage_2026-11-30_nachtrag.md', '# Zusage: 250 EP für das Haus in der Welle nachtragen\n- Datum: 2026-11-30\n');
schreib('claude_zusage_2026-11-28_alt.md', 'Erledigt: Sitzung 18, im Kern unter EP\n\n# Zusage: Berichtigung des Datums\n');
schreib('claude_massnahmen.md', '# Register · Probefigur\n\n## Maßnahmen\n\n' +
  '| Nr | Feststellung | Grundursache | Maßnahmen | Ebene | Verantw. | Fällig | Nachweis | Wirksam wenn | Prüfung fällig | Urteil |\n|---|---|---|---|---|---|---|---|---|---|---|\n' +
  '| R4 | Fehler ab Antwort 45 | Kontextlänge | Absprung ab 40 | Regelwerk | Spielleitung | 4.11 | Zähler | kein Chat über 40 | SE 19 | offen |\n' +
  '| R5 | Zusage vergessen | kein Ort | Zusagen als Dokumente | Regelwerk | Spielleitung | 4.11 | Datei | 0 offene Zusagen | SE 18 | wirksam, 2026-11-29 |\n\n' +
  '## Vorschläge\n\n| Nr | Vorschlag | offen seit | Entscheidung fällig | Entscheidung |\n|---|---|---|---|---|\n| V1 | Richtwert der Werkbank | S18 | SE 25 | offen |\n');

var aus = lauf();
ok('Stand: aus dem Regelwerk im Projekt, und ehrlich, wenn er nicht eingestellt ist', function () {
  assert.ok(aus.indexOf('== Start (wegwart-karte) ==') === 0, aus);
  assert.ok(aus.indexOf(STAND) >= 0 && aus.indexOf('aus: Regelwerk im Projekt') >= 0, aus);
  assert.ok(aus.indexOf('Stand: NICHT EINGESTELLT') >= 0, 'der erfundene Commit liegt nicht auf der Platte');
  var kopf = cp.spawnSync('git', ['-C', WURZEL, 'rev-parse', 'HEAD'], { encoding: 'utf8' });
  if (kopf.status === 0 && /^[0-9a-f]{40}$/.test(kopf.stdout.trim())) {
    var mit = lauf([kopf.stdout.trim()]);
    assert.ok(mit.indexOf('Stand: ' + kopf.stdout.trim() + ' eingestellt (aus: Argument)') >= 0, mit);
  }
});

ok('Projekt: Fassungen von Regelwerk und Werkstatt', function () {
  assert.ok(aus.indexOf('Projekt: Regelwerk 4.11, Werkstatt 4.11') >= 0, aus);
});

ok('Abschrift: vollständig, zusammengesetzt und gleich der Hauptfassung', function () {
  assert.ok(aus.indexOf('Abschrift: ' + anzahl + ' Teile, vollständig') >= 0, aus);
  assert.strictEqual(fs.readFileSync(path.join(arbeit, '02_spielstand_projekt.md'), 'utf8'), kern);
  assert.ok(aus.indexOf('Spoilerdatei: nur in der Ablage') >= 0, aus);
});

ok('Zusagen: Offene stehen da, Erledigte nicht', function () {
  assert.ok(aus.indexOf('Zusagen: 1 OFFEN') >= 0 && aus.indexOf('claude_zusage_2026-11-30_nachtrag.md: # Zusage: 250 EP') >= 0, aus);
  assert.ok(aus.indexOf('claude_zusage_2026-11-28_alt.md') < 0, aus);
});

ok('Register: Offenes mit Termin; fällig ist, was bis zur laufenden Sitzung ansteht', function () {
  assert.ok(aus.indexOf('Register: 2 offen, davon 1 fällig (Sitzung 19)') >= 0, aus);
  assert.ok(aus.indexOf('- Maßnahme R4: SE 19 · FÄLLIG') >= 0 && aus.indexOf('- Vorschlag V1: SE 25') >= 0 && aus.indexOf('V1: SE 25 · FÄLLIG') < 0, aus);
  assert.ok(aus.indexOf('R5') < 0, 'eine geschlossene Maßnahme steht nicht da');
  var spaeter = lauf(['--sitzung', '30']);
  assert.ok(spaeter.indexOf('Register: 2 offen, davon 2 fällig (Sitzung 30)') >= 0, spaeter);
});

ok('Eine halb geschriebene Abschrift fällt auf', function () {
  var p = path.join(proj, 'claude_02_spielstand_teil2.md'), alt = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, alt + '- nachträglich geändert\n');
  var kaputt = lauf();
  fs.writeFileSync(p, alt);
  assert.ok(kaputt.indexOf('Abschrift: HALB GESCHRIEBEN ODER VERALTET') >= 0 && kaputt.indexOf('Teil 2 passt nicht zum Verzeichnis') >= 0, kaputt);
});

ok('Mitten im Umstieg: Die alten Dokumente neben Teilen und Zeiger nennt es zum Löschen', function () {
  assert.ok(aus.indexOf('Daneben liegt noch') < 0, aus);
  schreib('02_spielstand.md', kern); schreib('03_spielleitung_SPOILER.md', '# SPOILER\n');
  var beides = lauf();
  fs.unlinkSync(path.join(proj, '02_spielstand.md')); fs.unlinkSync(path.join(proj, '03_spielleitung_SPOILER.md'));
  assert.ok(beides.indexOf('Abschrift: ' + anzahl + ' Teile, vollständig') >= 0, beides);
  assert.ok(beides.indexOf('Daneben liegt noch das alte Dokument 02_spielstand.md') >= 0 && beides.indexOf('Daneben liegt noch das alte Dokument 03_spielleitung_SPOILER.md') >= 0, beides);
});

ok('Ohne Teile: ein Dokument; ohne Projekt: sagt es', function () {
  var eins = path.join(dir, 'projekt-alt'); fs.mkdirSync(eins);
  fs.writeFileSync(path.join(eins, '02_spielstand.md'), kern);
  fs.writeFileSync(path.join(eins, '03_spielleitung_SPOILER.md'), '# SPOILER\n');
  var a = lauf([], eins);
  assert.ok(a.indexOf('Abschrift: ein Dokument (02_spielstand.md') >= 0 && a.indexOf('noch nicht in Teilen') >= 0, a);
  assert.ok(a.indexOf('Spoilerdatei: im Projekt, kein Zeiger') >= 0 && a.indexOf('Zusagen: keine offen') >= 0 && a.indexOf('Register: keins') >= 0, a);
  var ohne = lauf([], path.join(dir, 'gibt-es-nicht'));
  assert.ok(ohne.indexOf('gibt es nicht') >= 0 && ohne.indexOf('Abschrift:') < 0, ohne);
});

ok('Beim Umstieg liegen alte und neue Texte nebeneinander: Es gilt die höchste Fassung, und start.sh sagt es', function () {
  var zwei = path.join(dir, 'projekt-zwei'), ordner = path.join(dir, 'arbeit-zwei'); fs.mkdirSync(zwei); fs.mkdirSync(ordner);
  var ALT = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', NEU = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
  fs.writeFileSync(path.join(zwei, '00_regelwerk.md'), regelwerk('4.9', ALT));          // der Name sortiert vor dem neuen
  fs.writeFileSync(path.join(zwei, 'claude_00_werkstatt.md'), werkstatt('4.9'));
  fs.writeFileSync(path.join(zwei, 'docs_00_regelwerk.md'), regelwerk('4.10', NEU));     // 4.10 ist höher als 4.9
  fs.writeFileSync(path.join(zwei, 'docs_00_werkstatt.md'), werkstatt('4.10'));
  var a = lauf([], zwei, ordner);
  assert.ok(a.indexOf(NEU) >= 0 && a.indexOf(ALT) < 0 && a.indexOf('aus: Regelwerk im Projekt') >= 0, a);
  assert.ok(a.indexOf('Projekt: Regelwerk 4.10, Werkstatt 4.10') >= 0, a);
  assert.ok(a.indexOf('Im Projekt liegen 2 Regelwerke (4.9, 4.10): Es gilt 4.10') >= 0 && a.indexOf('Im Projekt liegen 2 Werkstätten (4.9, 4.10): Es gilt 4.10') >= 0, a);
  assert.ok(!fs.existsSync(path.join(ordner, '00_regelwerk.md')), 'mit Regelwerk im Projekt kommt nichts in den Arbeitsordner');
});

ok('Regelwerk und Werkstatt verschiedener Fassung fallen auf', function () {
  var schief = path.join(dir, 'projekt-schief'), ordner = path.join(dir, 'arbeit-schief'); fs.mkdirSync(schief); fs.mkdirSync(ordner);
  fs.writeFileSync(path.join(schief, '00_regelwerk.md'), regelwerk('4.11', STAND));
  fs.writeFileSync(path.join(schief, 'claude_00_werkstatt.md'), werkstatt('4.10'));
  assert.ok(lauf([], schief, ordner).indexOf('REGELWERK UND WERKSTATT PASSEN NICHT ZUSAMMEN (4.11 und 4.10)') >= 0);
});

ok('Ohne Regelwerk im Projekt: Die Texte des Repositorys kommen in den Arbeitsordner, nie eine ältere über eine neuere', function () {
  var docs = path.join(WURZEL, 'docs');
  if (!fs.existsSync(path.join(docs, '00_regelwerk.md')) || !fs.existsSync(path.join(docs, '00_werkstatt.md'))) { console.log('    (docs/00_regelwerk.md liegt in diesem Stand noch nicht: übersprungen)'); return; }
  var ohne = path.join(dir, 'projekt-ohne'), ordner = path.join(dir, 'arbeit-ohne'); fs.mkdirSync(ohne); fs.mkdirSync(ordner);
  fs.writeFileSync(path.join(ohne, 'claude_02_notiz.md'), 'nur damit es den Ordner gibt\n');
  var a = lauf([], ohne, ordner), text = fs.readFileSync(path.join(docs, '00_regelwerk.md'), 'utf8');
  assert.ok(a.indexOf('aus: Regelwerk im Repository') >= 0 && a.indexOf('Projekt: Regelwerk fehlt, Werkstatt fehlt') >= 0, a);
  assert.ok(a.indexOf('Im Projektabbild liegt kein Regelwerk.') >= 0 && a.indexOf('aus dem Repository liegen im Arbeitsordner') >= 0, a);
  assert.strictEqual(fs.readFileSync(path.join(ordner, '00_regelwerk.md'), 'utf8'), text);
  assert.strictEqual(fs.readFileSync(path.join(ordner, '00_werkstatt.md'), 'utf8'), fs.readFileSync(path.join(docs, '00_werkstatt.md'), 'utf8'));
  // Ein zweiter Lauf, bei dem im Arbeitsordner schon eine neuere Fassung liegt: Sie bleibt, und ihr Stand gilt
  var NEUER = 'cccccccccccccccccccccccccccccccccccccccc';
  fs.writeFileSync(path.join(ordner, '00_regelwerk.md'), regelwerk('99.1', NEUER));
  var b = lauf([], ohne, ordner);
  assert.ok(b.indexOf(NEUER) >= 0 && b.indexOf('aus: Regelwerk im Arbeitsordner') >= 0, b);
  assert.ok(fs.readFileSync(path.join(ordner, '00_regelwerk.md'), 'utf8').indexOf('Version 99.1') >= 0, 'die neuere Fassung im Arbeitsordner ist überschrieben worden');
});

ok('Ist das Repository weiter als das Projekt, sagt start.sh es', function () {
  var docs = path.join(WURZEL, 'docs', '00_regelwerk.md');
  if (!fs.existsSync(docs)) { console.log('    (docs/00_regelwerk.md liegt in diesem Stand noch nicht: übersprungen)'); return; }
  var altes = path.join(dir, 'projekt-altes'), ordner = path.join(dir, 'arbeit-altes'); fs.mkdirSync(altes); fs.mkdirSync(ordner);
  fs.writeFileSync(path.join(altes, '00_regelwerk.md'), regelwerk('1.0', STAND));
  fs.writeFileSync(path.join(altes, 'claude_00_werkstatt.md'), werkstatt('1.0'));
  var a = lauf([], altes, ordner);
  assert.ok(/Im Repository liegt Regelwerk \d+\.\d+, im Projekt 1\.0: dem Spieler sagen/.test(a), a);
});

ok('Ohne --tests probiert start.sh nichts und sagt, wie es geht (seit 13.12.2026)', function () {
  var r = cp.spawnSync('sh', [START, '--ohne-netz'], { encoding: 'utf8', cwd: arbeit, env: Object.assign({}, process.env, { OERIK_PROJEKT: proj, OERIK_ARBEIT: arbeit }) });
  var a = r.stdout + r.stderr;
  assert.ok(/Werkzeuge: (Node .*, nicht probiert\. Vor dem ersten Gebrauch in der Sitzung: sh wegwart-karte\/start\.sh --ohne-netz --tests|KEIN NODE)/.test(a), a);
  assert.ok(a.indexOf('Testdateien bestanden') < 0, a);
  assert.ok(aus.indexOf('unbekanntes Argument') < 0, '--ohne-tests ist weiter erlaubt');
});

ok('Ein leeres Projektabbild meldet „unbekannt“, nie „keine“ (seit 13.12.2026)', function () {
  [['projekt-leer', []], ['projekt-merk', ['.in_memory']]].forEach(function (fall) {
    var leer = path.join(dir, fall[0]), ordner = path.join(dir, 'arbeit-' + fall[0]); fs.mkdirSync(leer); fs.mkdirSync(ordner);
    fall[1].forEach(function (f) { fs.writeFileSync(path.join(leer, f), ''); });
    var a = lauf([], leer, ordner);
    assert.ok(a.indexOf('ist leer') >= 0 && a.indexOf('UNBEKANNT') >= 0, a);
    ['Abschrift:', 'Zusagen: keine', 'Register: keins', 'kein Spielstand'].forEach(function (falsch) { assert.ok(a.indexOf(falsch) < 0, fall[0] + ': „' + falsch + '“ in\n' + a); });
  });
});

ok('Zusagen werden auch in Unterordnern gefunden, wie alles andere (seit 13.12.2026)', function () {
  var tief = path.join(dir, 'projekt-tief'), ordner = path.join(dir, 'arbeit-tief'); fs.mkdirSync(path.join(tief, 'claude'), { recursive: true }); fs.mkdirSync(ordner);
  fs.writeFileSync(path.join(tief, '02_spielstand.md'), kern);
  fs.writeFileSync(path.join(tief, 'claude', 'zusage_2026-12-13_tief.md'), '# Zusage: im Unterordner\n');
  var a = lauf([], tief, ordner);
  assert.ok(a.indexOf('Zusagen: 1 OFFEN') >= 0 && a.indexOf('zusage_2026-12-13_tief.md: # Zusage: im Unterordner') >= 0, a);
});

ok('Hat der Aufruf den Stand eingestellt (losgelöster HEAD), wechselt start.sh ihn nicht (seit 13.12.2026)', function () {
  function git(args) { return cp.spawnSync('git', ['-C', WURZEL].concat(args), { encoding: 'utf8' }); }
  var kopf = git(['rev-parse', 'HEAD']);
  if (kopf.status !== 0) { console.log('    (kein git-Klon: übersprungen)'); return; }
  var baum = path.join(dir, 'losgeloest');
  if (git(['worktree', 'add', '-q', '--detach', baum, 'HEAD']).status !== 0) { console.log('    (kein Arbeitsbaum möglich: übersprungen)'); return; }
  try {
    fs.copyFileSync(START, path.join(baum, 'start.sh'));   // die Fassung, die geprüft wird, nicht die des Commits
    var r = cp.spawnSync('sh', [path.join(baum, 'start.sh')], { encoding: 'utf8', cwd: arbeit, env: Object.assign({}, process.env, { OERIK_PROJEKT: proj, OERIK_ARBEIT: arbeit }) });
    var a = r.stdout + r.stderr, ist = kopf.stdout.trim();
    assert.ok(a.indexOf('Stand: ' + ist + ' eingestellt (vom Aufruf). Das Regelwerk (Regelwerk im Projekt) nennt ' + STAND) >= 0, a);
    assert.strictEqual(cp.spawnSync('git', ['-C', baum, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).stdout.trim(), ist, 'der Stand ist gewechselt worden');
  } finally { git(['worktree', 'remove', '--force', baum]); }
});

console.log(n + ' Prüfungen bestanden.');
