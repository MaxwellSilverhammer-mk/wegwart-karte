// Abschrift in Teilen (Regelwerk 21.1 und Werkstatt 21.3 Schritt 11, seit 4.11): seite/bauen.js --projekt.
// Erfundene Mini-Welt, keine privaten Dateien. Mit --grenze 400 statt 20.000 Zeichen, damit die Fälle klein bleiben.
'use strict';
var path = require('path'), assert = require('assert'), fs = require('fs'), os = require('os'), cp = require('child_process'), crypto = require('crypto');
var BAUEN = path.join(__dirname, '..', 'seite', 'bauen.js');
var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'projekt-'));
var n = 0;
function ok(name, f) { f(); n++; console.log('ok  ' + name); }
function sha(t) { return crypto.createHash('sha256').update(t, 'utf8').digest('hex'); }
function zeilen(wort, anzahl) { var a = []; for (var i = 1; i <= anzahl; i++) a.push('- ' + wort + ' ' + i + ': ein Satz über die Probefigur und Mühlfurt.'); return a.join('\n') + '\n'; }
function kern(inventar, liste) {
  return '# Spielstand der Probefigur nach Sitzung 3\n\nAdresse des Spielerbuchs: (erfunden)\n\n' +
    '## Jetzt\n' + zeilen('Lage', 3) + '\n## Figur\n' + zeilen('Wert', 3) + '\n## Inventar\n' + zeilen('Ding', inventar) +
    '\n## Karte\n' + zeilen('Ort', 3) + '\n## Stichwortliste\n' + zeilen('Bodil | Wirtin', liste);
}
function lauf(text, ziel, mehr) {
  var ablage = path.join(dir, 'ablage'); fs.mkdirSync(ablage, { recursive: true });
  var datei = path.join(ablage, '02_spielstand.md'); fs.writeFileSync(datei, text);
  var r = cp.spawnSync(process.execPath, [BAUEN, '--projekt', datei, ziel, '--grenze', '400', '--figur', 'Probefigur', '--sitzung', 'Sitzung 3'].concat(mehr || []), { encoding: 'utf8' });
  return { r: r, datei: datei };
}
function teile(ziel) {
  var v = fs.readFileSync(path.join(ziel, '02_spielstand_teile.md'), 'utf8'), aus = [];
  var anz = +/^Teile: (\d+)/m.exec(v)[1];
  for (var i = 1; i <= anz; i++) aus.push(fs.readFileSync(path.join(ziel, '02_spielstand_teil' + i + '.md'), 'utf8'));
  return { v: v, teile: aus, anzahl: anz };
}

var z1 = path.join(dir, 'lauf1'), text1 = kern(3, 3), erster;
ok('Erstes Mal: Teile unter der Grenze, geschnitten an „## “, aneinandergehängt gleich der Datei', function () {
  var x = lauf(text1, z1);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  erster = teile(z1);
  assert.ok(erster.anzahl >= 2, 'mehrere Teile');
  erster.teile.forEach(function (t, i) { assert.ok(Array.from(t).length <= 400, 'Teil ' + (i + 1) + ' hat ' + Array.from(t).length); if (i) assert.ok(/^## /.test(t), 'Teil ' + (i + 1) + ' beginnt mit einer Überschrift'); });
  assert.strictEqual(erster.teile.join(''), text1);
  assert.ok(x.r.stdout.indexOf('Zu schreiben: ' + erster.anzahl + ' Teile und das Verzeichnis') >= 0, x.r.stdout);
});

ok('Das Verzeichnis nennt Figur, Sitzung, Zahl der Teile und die Prüfsummen', function () {
  assert.ok(/^# Spielstand in Teilen · Probefigur · Sitzung 3 · \d{4}-\d\d-\d\d$/m.test(erster.v), erster.v.split('\n')[0]);
  assert.ok(erster.v.indexOf('Ganz: ' + Array.from(text1).length + ' Zeichen · sha256 ' + sha(text1)) >= 0, 'das Ganze');
  erster.teile.forEach(function (t, i) { assert.ok(erster.v.indexOf('| ' + (i + 1) + ' | claude/02_spielstand_teil' + (i + 1) + '.md | ') >= 0 && erster.v.indexOf(sha(t)) >= 0, 'Zeile für Teil ' + (i + 1)); });
});

ok('Mit dem alten Verzeichnis: Eine Änderung trifft nur ihren Teil', function () {
  var text2 = text1.replace('- Ort 2:', '- Ort 2 (neu vermessen):'), z2 = path.join(dir, 'lauf2');
  var x = lauf(text2, z2, ['--verzeichnis', path.join(z1, '02_spielstand_teile.md')]);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  var zweiter = teile(z2), anders = 0;
  assert.strictEqual(zweiter.anzahl, erster.anzahl);
  zweiter.teile.forEach(function (t, i) { if (t !== erster.teile[i]) anders++; });
  assert.strictEqual(anders, 1, 'genau ein Teil ist anders');
  assert.strictEqual(zweiter.teile.join(''), text2);
  assert.ok((x.r.stdout.match(/· gleich/g) || []).length === erster.anzahl - 1 && x.r.stdout.indexOf('· geändert') >= 0 && x.r.stdout.indexOf('Zu schreiben: 1 Teil und das Verzeichnis;') >= 0, x.r.stdout);
});

ok('Nichts geändert: kein Teil zu schreiben', function () {
  var x = lauf(text1, path.join(dir, 'lauf2b'), ['--verzeichnis', path.join(z1, '02_spielstand_teile.md')]);
  assert.ok(x.r.status === 0 && x.r.stdout.indexOf('Kein Teil hat sich geändert') >= 0, x.r.stdout);
});

ok('Wächst ein Teil über die Grenze, wandert sein letzter Abschnitt weiter', function () {
  var text3 = kern(5, 3), z3 = path.join(dir, 'lauf3');
  var x = lauf(text3, z3, ['--verzeichnis', path.join(z1, '02_spielstand_teile.md')]);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  var d = teile(z3);
  d.teile.forEach(function (t, i) { assert.ok(Array.from(t).length <= 400, 'Teil ' + (i + 1)); });
  assert.strictEqual(d.teile.join(''), text3);
});

var z4 = path.join(dir, 'lauf4'), text4 = kern(3, 12), vierter;
ok('Ein Abschnitt, der allein zu groß ist, wird an einer Zeilengrenze geteilt', function () {
  var x = lauf(text4, z4);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  vierter = teile(z4);
  vierter.teile.forEach(function (t, i) { assert.ok(Array.from(t).length <= 400, 'Teil ' + (i + 1)); assert.ok(/\n$/.test(t), 'Teil ' + (i + 1) + ' endet an einer Zeilengrenze'); });
  assert.strictEqual(vierter.teile.join(''), text4);
  assert.ok(vierter.teile.some(function (t) { return /^- Bodil/.test(t); }), 'ein Teil beginnt mitten in der Stichwortliste');
  assert.ok(vierter.v.indexOf('| - Bodil ¦ Wirtin') >= 0, 'der senkrechte Strich im Verzeichnis ist ersetzt');
});

ok('Auch die Fortsetzung eines geteilten Abschnitts bleibt beim nächsten Mal, wo sie war', function () {
  var text5 = text4.replace('- Lage 1:', '- Lage 1 (am Abend):'), z5 = path.join(dir, 'lauf5');
  var x = lauf(text5, z5, ['--verzeichnis', path.join(z4, '02_spielstand_teile.md')]);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  var f = teile(z5), anders = 0;
  assert.strictEqual(f.anzahl, vierter.anzahl);
  f.teile.forEach(function (t, i) { if (t !== vierter.teile[i]) anders++; });
  assert.strictEqual(anders, 1, 'nur Teil 1 ist anders');
});

ok('Wird der Kern kürzer, entfallen Teile: Die Ausgabe nennt sie', function () {
  var x = lauf(kern(3, 3), path.join(dir, 'lauf6'), ['--verzeichnis', path.join(z4, '02_spielstand_teile.md')]);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  assert.ok(/Teil \d+ entfällt: claude\/02_spielstand_teil\d+\.md mit der Zeile „Leer seit Sitzung 3\.“ überschreiben/.test(x.r.stdout), x.r.stdout);
});

ok('Entfällt nur das Ende, ist trotzdem das Verzeichnis zu schreiben', function () {
  var kurz = erster.teile.slice(0, erster.anzahl - 1).join('');
  var x = lauf(kurz, path.join(dir, 'lauf9'), ['--verzeichnis', path.join(z1, '02_spielstand_teile.md')]);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  assert.ok(x.r.stdout.indexOf('Kein Teil hat sich geändert') < 0 && x.r.stdout.indexOf('Zu schreiben: das Verzeichnis, dazu 1 entfallener Teil;') >= 0, x.r.stdout);
  assert.ok(x.r.stdout.indexOf('Teil ' + erster.anzahl + ' entfällt') >= 0, x.r.stdout);
});

ok('Halb geschriebene Abschrift: Steht im Projekt ein anderer Teil, als das Verzeichnis sagt, wird er neu geschrieben', function () {
  var halb = path.join(dir, 'halb'); fs.mkdirSync(halb);
  fs.readdirSync(z1).forEach(function (f) { fs.copyFileSync(path.join(z1, f), path.join(halb, 'claude_' + f)); });
  fs.appendFileSync(path.join(halb, 'claude_02_spielstand_teil2.md'), '- von einer abgebrochenen Sitzung\n');
  fs.unlinkSync(path.join(halb, 'claude_02_spielstand_teil1.md'));
  var x = lauf(text1, path.join(dir, 'lauf10'), ['--verzeichnis', path.join(halb, 'claude_02_spielstand_teile.md')]);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  assert.ok(/Teil 1 · .* · geändert \(der alte Teil fehlt neben dem Verzeichnis\)/.test(x.r.stdout), x.r.stdout);
  assert.ok(/Teil 2 · .* · geändert \(im Projekt steht ein anderer Stand, als das Verzeichnis sagt\)/.test(x.r.stdout), x.r.stdout);
  assert.ok(x.r.stdout.indexOf('Zu schreiben: 2 Teile und das Verzeichnis;') >= 0, x.r.stdout);
});

ok('Die Fortsetzung eines geteilten Abschnitts beginnt nie mit einer leeren Zeile', function () {
  var luftig = '# Kopf\n\n## Liste\n';
  for (var i = 1; i <= 30; i++) luftig += '- Eintrag ' + i + ': ein Satz über Mühlfurt.\n\n';
  var z = path.join(dir, 'lauf11'), x = lauf(luftig, z);
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  var d = teile(z);
  assert.ok(d.anzahl >= 3, 'mehrere Teile');
  d.teile.forEach(function (t, i) { assert.ok(t.split('\n')[0].trim(), 'Teil ' + (i + 1) + ' beginnt mit einer leeren Zeile'); });
  assert.strictEqual(d.teile.join(''), luftig);
  var y = lauf(luftig.replace('Eintrag 1:', 'Eintrag 1 (neu):'), path.join(dir, 'lauf12'), ['--verzeichnis', path.join(z, '02_spielstand_teile.md')]);
  assert.ok(y.r.stdout.indexOf('Zu schreiben: 1 Teil und das Verzeichnis;') >= 0, y.r.stdout);
});

ok('Abgelehnt: Zielordner gleich dem Ordner der Ablage, eine Zeile über der Grenze, ein falsches Verzeichnis', function () {
  var x = lauf(text1, path.join(dir, 'ablage'));
  assert.ok(x.r.status === 1 && x.r.stderr.indexOf('nie in den Ordner der Ablage') >= 0, x.r.stderr);
  var lang = '# Kopf\n## Abschnitt\n' + new Array(60).join('zehn Wort ') + '\n';
  x = lauf(lang, path.join(dir, 'lauf7'));
  assert.ok(x.r.status === 1 && x.r.stderr.indexOf('eine einzelne Zeile ist länger') >= 0, x.r.stderr);
  var falsch = path.join(dir, 'kein-verzeichnis.md'); fs.writeFileSync(falsch, '# Etwas anderes\n');
  x = lauf(text1, path.join(dir, 'lauf8'), ['--verzeichnis', falsch]);
  assert.ok(x.r.status === 1 && x.r.stderr.indexOf('ist kein Verzeichnis der Teile') >= 0, x.r.stderr);
});

console.log(n + ' Prüfungen bestanden.');
