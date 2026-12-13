// Regelwerk und Werkstatt im Repository (Werkstatt 24, „Eine neue Fassung veröffentlichen“; seit 4.11):
// Die Texte unter festem Namen gleichen den Fassungen, das Regelwerk nennt einen Stand, und start.sh findet ihn.
'use strict';
var path = require('path'), fs = require('fs'), assert = require('assert'), cp = require('child_process'), os = require('os');
var WURZEL = path.join(__dirname, '..'), DOCS = path.join(WURZEL, 'docs');
var n = 0;
function ok(name, f) { f(); n++; console.log('ok  ' + name); }
function lies(p) { return fs.readFileSync(path.join(DOCS, p), 'utf8'); }
var dateien = fs.readdirSync(DOCS);
var rw = dateien.filter(function (f) { return /^regelwerk-\d+\.\d+\.md$/.test(f); });
var ws = dateien.filter(function (f) { return /^werkstatt-\d+\.\d+\.md$/.test(f); });
var fassung = '', stand = '';

ok('Genau eine Fassung von Regelwerk und Werkstatt, beide mit derselben Nummer', function () {
  assert.strictEqual(rw.length, 1, 'Regelwerke: ' + rw.join(', '));
  assert.strictEqual(ws.length, 1, 'Werkstätten: ' + ws.join(', '));
  fassung = /^regelwerk-(\d+\.\d+)\.md$/.exec(rw[0])[1];
  assert.strictEqual(ws[0], 'werkstatt-' + fassung + '.md');
});

ok('Die Texte unter festem Namen gleichen den Fassungen Zeichen für Zeichen', function () {
  assert.ok(lies('00_regelwerk.md') === lies(rw[0]), 'docs/00_regelwerk.md weicht von ' + rw[0] + ' ab');
  assert.ok(lies('00_werkstatt.md') === lies(ws[0]), 'docs/00_werkstatt.md weicht von ' + ws[0] + ' ab');
});

ok('Die Kopfzeilen nennen die Fassung der Dateinamen und dasselbe Datum', function () {
  var r = /^\*\*Version (\d+\.\d+) · ([^·]+) · /m.exec(lies(rw[0])), w = /^\*\*Zum Regelwerk (\d+\.\d+) · ([^·]+) · /m.exec(lies(ws[0]));
  assert.ok(r && w, 'Kopfzeile fehlt');
  assert.strictEqual(r[1], fassung); assert.strictEqual(w[1], fassung);
  assert.strictEqual(r[2], w[2], 'Regelwerk und Werkstatt nennen verschiedene Tage');
  assert.ok(/^\d{1,2}\. [A-ZÄÖÜ][a-zäöü]+ \d{4}$/.test(r[2].trim()), 'Datum: ' + r[2]);
});

ok('Das Regelwerk nennt einen Stand von 40 Zeichen, und kein Platzhalter ist stehen geblieben', function () {
  var m = /`\{STAND\}` = `([0-9a-f]{40})`/.exec(lies(rw[0]));
  assert.ok(m, 'die Stelle „`{STAND}` = `<Commit>`“ fehlt (Regelwerk 4.2)');
  stand = m[1];
  [rw[0], ws[0], 'vorlage-projektanweisungen.md'].forEach(function (f) {
    assert.ok(!/\{NEUER_STAND\}|@@[A-Z]+@@/.test(lies(f)), f + ' trägt noch einen Platzhalter');
  });
});

ok('Die Änderungsliste beginnt mit dieser Fassung und nennt denselben Stand', function () {
  var a = lies('aenderungen.md'), kopf = /^## Regelwerk (\d+\.\d+) \(([^)]+)\)$/m.exec(a);
  assert.ok(kopf, 'kein Abschnitt „## Regelwerk …“');
  assert.strictEqual(kopf[1], fassung, 'der erste Abschnitt der Änderungsliste');
  assert.strictEqual(kopf[2], /^\*\*Version \d+\.\d+ · ([^·]+) · /m.exec(lies(rw[0]))[1].trim(), 'Datum der Änderungsliste');
  var ende = a.indexOf('\n## Regelwerk ', kopf.index + 5), abschnitt = a.slice(kopf.index, ende < 0 ? a.length : ende);
  assert.ok(abschnitt.indexOf(stand) >= 0, 'der Abschnitt nennt den Stand ' + stand + ' nicht');
  assert.ok(a.indexOf('`' + rw[0] + '`') >= 0 && a.indexOf('`' + ws[0] + '`') >= 0, 'der Kopf der Liste nennt die Dateien dieser Fassung nicht');
});

ok('Was Regelwerk 4.2 und die Vorlage als Werkzeug nennen, gibt es', function () {
  ['pruefen.js', 'glossar.js', 'szene.js', 'antwort.js', 'buehne.js', 'kacheln.js', 'questlog.js', 'seite/bauen.js', 'start.sh'].forEach(function (f) {
    assert.ok(fs.existsSync(path.join(WURZEL, f)), f + ' fehlt');
  });
  // Seit dem 13.12.2026 stellt der Aufruf den Stand ein, bevor etwas läuft: Regelwerk und Vorlage nennen ihn mit {STAND}
  var aufruf = 'git clone -q --depth 1 https://github.com/MaxwellSilverhammer-mk/wegwart-karte; git -C wegwart-karte fetch -q --depth 1 origin ' + stand +
    ' && git -C wegwart-karte checkout -q ' + stand + ' && sh wegwart-karte/start.sh';
  assert.ok(lies(rw[0]).indexOf(aufruf) >= 0, 'das Regelwerk nennt den ersten Aufruf mit dem Stand ' + stand.slice(0, 12) + ' nicht');
  assert.ok(lies('vorlage-projektanweisungen.md').indexOf(aufruf) >= 0, 'die Vorlage nennt den ersten Aufruf mit dem Stand ' + stand.slice(0, 12) + ' nicht');
});

ok('start.sh findet den Stand im Regelwerk des Repositorys, wenn das Projekt keins hat', function () {
  var leer = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-'));
  var r = cp.spawnSync('sh', [path.join(WURZEL, 'start.sh'), '--ohne-netz', '--ohne-tests'], { encoding: 'utf8', cwd: leer,
    env: Object.assign({}, process.env, { OERIK_PROJEKT: path.join(leer, 'kein-projekt'), OERIK_ARBEIT: leer }) });
  var aus = r.stdout + r.stderr;
  assert.ok(aus.indexOf(stand) >= 0 && aus.indexOf('aus: Regelwerk im Repository') >= 0, aus);
});

ok('Der Stand trägt die Werkzeuge, die das Regelwerk verlangt (wo git ihn kennt)', function () {
  function git(args) { return cp.spawnSync('git', ['-C', WURZEL].concat(args), { encoding: 'utf8' }); }
  if (git(['cat-file', '-e', stand + '^{commit}']).status !== 0) { console.log('    (der Commit ' + stand.slice(0, 12) + ' liegt nicht in diesem Clone: übersprungen)'); return; }
  ['start.sh', 'questlog.js', 'seite/bauen.js', 'pruefen.js', 'szene.js', 'antwort.js'].forEach(function (f) {
    assert.strictEqual(git(['cat-file', '-e', stand + ':' + f]).status, 0, f + ' fehlt im Stand ' + stand.slice(0, 12));
  });
});

console.log(n + ' Prüfungen bestanden.');
