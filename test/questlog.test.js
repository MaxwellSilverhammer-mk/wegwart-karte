// Logbuch 1.1 (Regelwerk 4.11): Meilensteine mit Preis, Gemeindeaufträge, die Regelprüfung nach 11.3 und 4.5.
// Erfundene Mini-Welt, keine privaten Dateien.
'use strict';
var path = require('path'), assert = require('assert'), fs = require('fs'), os = require('os'), cp = require('child_process');
var WURZEL = path.join(__dirname, '..');
var q = require(path.join(WURZEL, 'questlog.js'));
var wissen = require(path.join(WURZEL, 'wissen.js'));
var n = 0;
function ok(name, f) { f(); n++; console.log('ok  ' + name); }
function gut() {
  return { titel: 'Logbuch', stand: 'Stand: Tag 8', heute: 8, welttag: 8, ep: [3000, 6500, 5], auftraege: [
    { id: 'haupt', titel: 'Der Brief des Vogts', art: 'haupt', status: 'offen', meilensteine: [
      { name: 'Der Brief ist zugestellt', bedingung: 'Bodil in Mühlfurt hält den Brief in der Hand.', stufe: 'klein', ep: 250, status: 'erledigt', welttag: 6 },
      { name: 'Der Fälscher ist gefunden', bedingung: 'Die Probefigur kennt den Namen des Fälschers.', stufe: 'gross', ep: 750, status: 'offen' }],
      etappen: [{ text: 'Nach Mühlfurt reisen', erledigt: true }] },
    { id: 'dorf', titel: 'Mühlfurt im Coldeven', art: 'gemeinde', status: 'offen', meilensteine: [
      { name: 'Coldeven', bedingung: 'Am Monatsende lebt jeder, die Vorräte reichen 28 Tage, der Steg steht.', stufe: 'klein', ep: 250, status: 'offen' }] },
    { id: 'ziel', titel: 'Josts Schuld', art: 'neben', fuer: 'Jost', status: 'offen', meilensteine: [
      { name: 'Die Schuld ist bezahlt', bedingung: 'Jost hat dem Müller das Geld gebracht.', stufe: 'klein', ep: 150, status: 'offen' }] },
    { id: 'alt', titel: 'Das Fass im Keller', art: 'neben', status: 'erledigt' },
    { id: 'faden', titel: 'Wer läutet nachts die Glocke?', art: 'faden', status: 'offen' },
    { id: 'wolf', titel: 'Der Wolf am Pass', art: 'gefahr', status: 'offen' }] };
}
function fehlerVon(aendere) { var D = gut(); aendere(D); return q.regeln(D); }
function hat(liste, teil) { return liste.some(function (x) { return x.indexOf(teil) >= 0; }); }

ok('Version 1.1', function () { assert.strictEqual(q.version, '1.1'); });

ok('Preise je Stufe: Tabelle 12.2 mit Tempo und weicher Grenze (Regelwerk 11.1, 11.3)', function () {
  var soll = { 1: [75, 150, 225], 2: [150, 300, 450], 3: [150, 300, 450], 4: [250, 500, 750], 5: [250, 500, 750], 6: [300, 600, 900],
    7: [350, 750, 1100], 8: [450, 900, 1400], 9: [550, 1100, 1600], 10: [300, 600, 950] };
  Object.keys(soll).forEach(function (s) {
    assert.deepStrictEqual(['klein', 'mittel', 'gross'].map(function (p) { return q.preis(+s, p); }), soll[s], 'Stufe ' + s);
  });
  assert.strictEqual(q.preis(4, 'riesig'), 0);
});

ok('Ein gutes Logbuch: keine Fehler, keine Hinweise', function () {
  var r = q.regeln(gut());
  assert.deepStrictEqual(r.fehler, []);
  assert.deepStrictEqual(r.hinweise, []);
});

ok('Offener Auftrag ohne Meilenstein mit Preis wird abgelehnt', function () {
  var r = fehlerVon(function (D) { delete D.auftraege[1].meilensteine; });
  assert.ok(hat(r.fehler, 'Mühlfurt im Coldeven') && hat(r.fehler, 'kein Meilenstein mit Preis'), r.fehler.join('|'));
  r = fehlerVon(function (D) { D.auftraege.push({ id: 'x', titel: 'Ohne Art', status: 'offen' }); });
  assert.ok(hat(r.fehler, 'Ohne Art'), 'ohne art gilt er als Nebenauftrag');
  r = fehlerVon(function (D) { D.auftraege[1].status = 'ruht'; delete D.auftraege[1].meilensteine; });
  assert.ok(hat(r.fehler, 'kein Meilenstein mit Preis'), 'auch ein ruhender Auftrag behält seinen Preis');
});

ok('Erledigtes von früher bleibt, wie es ist', function () {
  var r = fehlerVon(function (D) { D.auftraege.push({ id: 'y', titel: 'Gescheitert ohne Preis', art: 'neben', status: 'gescheitert' }); });
  assert.deepStrictEqual(r.fehler, []);
});

ok('Faden und Gefahr tragen keinen Meilenstein', function () {
  var m = [{ name: 'x', bedingung: 'y', stufe: 'klein', ep: 250, status: 'offen' }];
  var r = fehlerVon(function (D) { D.auftraege[4].meilensteine = m; });
  assert.ok(hat(r.fehler, 'Faden „Wer läutet nachts die Glocke?“') && hat(r.fehler, 'Ein Faden bringt keine EP'), r.fehler.join('|'));
  r = fehlerVon(function (D) { D.auftraege[5].meilensteine = m; });
  assert.ok(hat(r.fehler, 'Eine Gefahr bringt keine EP'), r.fehler.join('|'));
});

ok('Jeder Meilenstein braucht einen Preis und, solange er offen ist, eine Bedingung', function () {
  var r = fehlerVon(function (D) { D.auftraege[0].meilensteine[1].ep = 0; });
  assert.ok(hat(r.fehler, 'ganze Zahl über 0'), r.fehler.join('|'));
  r = fehlerVon(function (D) { D.auftraege[0].meilensteine[1].ep = 12.5; });
  assert.ok(hat(r.fehler, 'ganze Zahl über 0'));
  r = fehlerVon(function (D) { delete D.auftraege[0].meilensteine[1].bedingung; });
  assert.ok(hat(r.fehler, 'die Bedingung fehlt'), r.fehler.join('|'));
  r = fehlerVon(function (D) { delete D.auftraege[0].meilensteine[0].bedingung; });
  assert.deepStrictEqual(r.fehler, [], 'ein erledigter Meilenstein darf ohne Bedingung stehen');
});

ok('Hinweise: Preis passt zu keiner Stufe, ein genannter Preis von früher bleibt, mehr als fünf Aufträge', function () {
  var r = fehlerVon(function (D) { D.auftraege[1].meilensteine[0].ep = 300; });
  assert.ok(r.fehler.length === 0 && hat(r.hinweise, '300 EP') && hat(r.hinweise, 'auf Stufe 4 sind es 250'), r.hinweise.join('|'));
  r = fehlerVon(function (D) { D.auftraege[1].meilensteine[0].ep = 150; });
  assert.deepStrictEqual(r.hinweise, [], '150 war auf Stufe 2 und 3 der kleine Preis: genannt ist genannt');
  r = fehlerVon(function (D) {
    for (var i = 0; i < 5; i++) D.auftraege.push({ id: 'n' + i, titel: 'Nebenauftrag ' + i, art: 'neben', status: 'offen', meilensteine: [{ name: 'm', bedingung: 'b', stufe: 'klein', ep: 250, status: 'offen' }] });
  });
  assert.ok(hat(r.hinweise, '6 offene Aufträge mit Preis'), r.hinweise.join('|'));
  r = fehlerVon(function (D) { D.auftraege[0].fuer = 'Jost'; });
  assert.ok(hat(r.hinweise, '„fuer“ steht nur bei einem Nebenauftrag'));
});

ok('Das Logbuch zeigt Meilensteine mit Preis, Gemeindeaufträge und für wen ein Ziel zählt', function () {
  var h = q.zeichne(gut());
  assert.ok(h.indexOf('Gemeindeauftrag') >= 0, 'Gruppe Gemeindeauftrag');
  assert.ok(h.indexOf('class="lbE lbM"') >= 0 && h.indexOf('+250 EP') >= 0 && h.indexOf('+750 EP') >= 0, 'Preise');
  assert.ok(h.indexOf('für Jost') >= 0, 'fuer');
  assert.ok(h.indexOf('Bodil in Mühlfurt hält den Brief') >= 0, 'Bedingung');
  assert.ok(h.indexOf(', erfüllt') >= 0 && h.indexOf('Nach Mühlfurt reisen') >= 0, 'Stand und Etappe');
  var D = gut(); D.auftraege[4].meilensteine = [{ name: 'Heimlich', ep: 250 }];
  assert.ok(q.zeichne(D).indexOf('Heimlich') < 0, 'ein Faden zeigt keinen Meilenstein');
});

ok('Jedes Zeichen, das das Logbuch setzt, steht im Sprite des Spielerbuchs', function () {
  var D = gut();
  D.termine = [{ tag: 11, text: 'Vollmond', mond: 'voll' }];
  D.auftraege[0].meilensteine.push({ name: 'Verfallen', bedingung: 'b', stufe: 'klein', ep: 250, status: 'verfallen' });
  D.auftraege[0].etappen.push({ text: 'offen' }, { text: 'gescheitert', gescheitert: true });
  D.wort = ['offen', 'gehalten', 'eingeloest', 'gebrochen'].map(function (s) { return { an: 'Jost', text: 'Wort ' + s, status: s }; });
  var sprite = fs.readFileSync(path.join(WURZEL, 'seite', 'ikonen.svg'), 'utf8'), namen = {};
  (q.zeichne(D).match(/ti ti-[a-z0-9-]+/g) || []).forEach(function (k) { namen[k.slice(3)] = true; });
  assert.ok(namen['ti-flag'] && namen['ti-check'] && namen['ti-x'] && namen['ti-square'], Object.keys(namen).join(' '));
  Object.keys(namen).forEach(function (k) { assert.ok(sprite.indexOf('id="' + k + '"') >= 0, k + ' fehlt in seite/ikonen.svg'); });
});

ok('Felder: meilensteine und fuer sind erlaubt, eine falsche Preisstufe nicht; die Regeln laufen in pruefen.js mit', function () {
  var stand = 'Spielstand Tag 8. Der Brief des Vogts ist zugestellt: Bodil in Mühlfurt hält den Brief in der Hand, Tag 6. Der Fälscher ist gefunden, sobald die Probefigur den Namen des Fälschers kennt. ' +
    'Mühlfurt im Coldeven: Am Monatsende lebt jeder, die Vorräte reichen 28 Tage, der Steg steht. Josts Schuld: Die Schuld ist bezahlt, wenn Jost dem Müller das Geld gebracht hat. ' +
    'Das Fass im Keller. Wer läutet nachts die Glocke? Der Wolf am Pass. Nach Mühlfurt reisen. 3000 EP.';
  var r = wissen.pruefe(gut(), q.SCHEMA, { spielstand: stand, spoiler: 'x' }, q.zusatz);
  assert.ok(!hat(r.fehler, 'gibt es nicht'), r.fehler.join('|'));
  var D = gut(); D.auftraege[1].meilensteine[0].stufe = 'riesig';
  r = wissen.pruefe(D, q.SCHEMA, { spielstand: stand, spoiler: 'x' }, q.zusatz);
  assert.ok(hat(r.fehler, '„riesig“ ist nicht erlaubt'), r.fehler.join('|'));
  D = gut(); delete D.auftraege[1].meilensteine;
  r = wissen.pruefe(D, q.SCHEMA, { spielstand: stand, spoiler: 'x' }, q.zusatz);
  assert.ok(hat(r.fehler, 'kein Meilenstein mit Preis'), 'zusatz ruft die Regeln');
});

ok('Aufruf: node questlog.js --pruefe nimmt json, md mit json-Block und tische.json', function () {
  var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'questlog-'));
  function lauf(datei) { return cp.spawnSync(process.execPath, [path.join(WURZEL, 'questlog.js'), '--pruefe', datei], { encoding: 'utf8' }); }
  var a = path.join(dir, '02_questlog.json'), b = path.join(dir, '02_questlog.md'), c = path.join(dir, 'tische.json'), d = path.join(dir, 'schlecht.json');
  fs.writeFileSync(a, JSON.stringify(gut()));
  fs.writeFileSync(b, '# Logbuch\n```json\n' + JSON.stringify(gut()) + '\n```\n');
  fs.writeFileSync(c, JSON.stringify({ logbuch: gut() }));
  var schlecht = gut(); delete schlecht.auftraege[1].meilensteine; fs.writeFileSync(d, JSON.stringify(schlecht));
  [a, b, c].forEach(function (f) { var r = lauf(f); assert.strictEqual(r.status, 0, f + ': ' + r.stdout + r.stderr); assert.ok(r.stdout.indexOf('IN ORDNUNG') >= 0); });
  var r = lauf(d);
  assert.strictEqual(r.status, 1);
  assert.ok(r.stdout.indexOf('ABGELEHNT') >= 0 && r.stdout.indexOf('FEHLER: Auftrag „Mühlfurt im Coldeven“') >= 0, r.stdout);
  assert.strictEqual(cp.spawnSync(process.execPath, [path.join(WURZEL, 'questlog.js')], { encoding: 'utf8' }).status, 2, 'ohne Argumente');
});

ok('Der Buchbinder schreibt kein Logbuch, das die Regel bricht', function () {
  var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'questlog-buch-'));
  var datei = path.join(dir, '02_questlog.json'), aus = path.join(dir, 'buch');
  var schlecht = gut(); delete schlecht.auftraege[1].meilensteine; fs.writeFileSync(datei, JSON.stringify(schlecht));
  var r = cp.spawnSync(process.execPath, [path.join(WURZEL, 'seite', 'bauen.js'), '--dateien', aus, datei], { encoding: 'utf8' });
  assert.strictEqual(r.status, 1, r.stdout + r.stderr);
  assert.ok(r.stderr.indexOf('Regelwerk 11.3') >= 0 && !fs.existsSync(path.join(aus, 'daten', 'tische.json')), r.stderr);
  fs.writeFileSync(datei, JSON.stringify(gut()));
  r = cp.spawnSync(process.execPath, [path.join(WURZEL, 'seite', 'bauen.js'), '--dateien', aus, datei], { encoding: 'utf8' });
  assert.strictEqual(r.status, 0, r.stderr);
  assert.ok(fs.existsSync(path.join(aus, 'daten', 'tische.json')));
});

console.log(n + ' Prüfungen bestanden.');
