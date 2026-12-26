/** Count Cycle app backend. Never creates tabs or triggers. */
var CC = {
  book: '1I1pqK8_aWjufItCzqGjQj6vF6vkMoQrMIR-BOjWwgcI',
  before: {tab: 'Inv(before counting)', header: 5},
  after: {tab: 'Inv(after counting)', header: 3},
  erp: {tab: 'ERP(ITEMS EXPORT)', header: 4},
  checks: 'App checks',
  importOn: true, // gives the same result as the sheet's own Inventory Import menu (checked 2026-12-26)
  autoFile: '12w-tOUAs7GKD6YiRQLurU1UqxT2X9yTN', // inventory.csv, saved to Drive every night by GrowFlo
  clientId: '796335216653-im30hq9jmqe028l7fsjapeqnu5ptrqt6.apps.googleusercontent.com',
  access: {wb: '1AXuyYBAw2yviN_e6IwaQrdhB5KOu4ubrdN9ti7MW9HU', tab: 'APP ACCESS', header: 7, app: 'Count Cycle'}
};
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doPost(e) {
  try {
    var q = JSON.parse(e.postData.contents);
    if (q.action === 'login') return out_(login_(q.idToken));
    var email = checkToken_(q.token);
    if (!email) return out_({ok: false, error: 'auth'});
    if (q.action === 'load') return out_(load_());
    if (q.action === 'save') return out_(save_(q.ops, email));
    if (q.action === 'import') return out_(import_(q.which, q.rows));
    if (q.action === 'importAuto') return out_(importAuto_());
    return out_({ok: false, error: 'unknown action'});
  } catch (err) { console.error(err.stack || err); return out_({ok: false, error: String(err.message || err)}); }
}
/* ---- sign in ---- */
function accessList_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('acl');
  if (hit) return JSON.parse(hit);
  try {
    var v = SpreadsheetApp.openById(CC.access.wb).getSheetByName(CC.access.tab).getDataRange().getValues();
    var head = v[CC.access.header - 1], col = head.indexOf(CC.access.app), list = {};
    if (col < 0) throw new Error('No column ' + CC.access.app);
    for (var r = CC.access.header; r < v.length; r++) {
      var mail = String(v[r][0]).trim().toLowerCase();
      if (mail && v[r][col] === true) list[mail] = 1;
    }
    cache.put('acl', JSON.stringify(list), 120);
    cache.put('acl_last', JSON.stringify(list), 21600);
    return list;
  } catch (err) { console.error(err); var last = cache.get('acl_last'); return last ? JSON.parse(last) : null; }
}
function secret_() {
  var p = PropertiesService.getScriptProperties(), s = p.getProperty('SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('SECRET', s); }
  return s;
}
function sign_(text) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(text, secret_())); }
function login_(idToken) {
  var res = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken), {muteHttpExceptions: true});
  var j = res.getResponseCode() === 200 ? JSON.parse(res.getContentText()) : {};
  if (j.aud !== CC.clientId || String(j.email_verified) !== 'true' || Number(j.exp) * 1000 < Date.now()) return {ok: false, error: 'Sign-in failed. Try again.'};
  var email = String(j.email).toLowerCase(), list = accessList_();
  if (!list || !list[email]) return {ok: false, error: 'This Google account is not allowed to use the app. Ask your manager to add it.'};
  var body = Utilities.base64EncodeWebSafe(JSON.stringify({e: email, x: Date.now() + 30 * 864e5}));
  return {ok: true, token: body + '.' + sign_(body)};
}
function checkToken_(token) {
  var p = String(token || '').split('.');
  if (p.length !== 2 || sign_(p[0]) !== p[1]) return null;
  var j = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(p[0])).getDataAsString());
  var list = accessList_();
  return j.x > Date.now() && list && list[j.e] ? j.e : null;
}
/* ---- read ---- */
function table_(ss, cfg) {
  var s = ss.getSheetByName(cfg.tab), n = s.getLastRow() - cfg.header + 1;
  return n < 1 ? [[]] : s.getRange(cfg.header, 1, n, s.getLastColumn()).getDisplayValues();
}
function num_(x) { return Number(String(x).replace(/[$,]/g, '')) || 0; }
function byCode_(rows) {
  var head = rows[0], col = function (n) { return head.lastIndexOf(n); }, map = {};
  for (var r = 1; r < rows.length; r++) {
    var v = function (n) { var i = col(n); return i < 0 ? '' : String(rows[r][i]).trim(); };
    var code = v('Item Code');
    if (code) map[code] = {code: code, name: v('Sales Name'), size: v('Size'), form: v('Plant Form'), cat: v('Category'), loc: v('Location'),
      cost: num_(v('ALC30')), qty: num_(v('Quantity on Hand')), date: v('Amended At Date'), by: v('Amended by'), locked: v('Locked Status') === 'Yes' ? 1 : 0};
  }
  return map;
}
function time_(d) { var p = String(d).split('/'); return p.length === 3 ? new Date(+p[2], p[0] - 1, +p[1]).getTime() : 0; }
function load_() {
  var ss = SpreadsheetApp.openById(CC.book);
  var before = byCode_(table_(ss, CC.before)), after = byCode_(table_(ss, CC.after));
  var countDate = '', max = 0;
  Object.keys(after).forEach(function (c) { var t = time_(after[c].date); if (t > max) { max = t; countDate = after[c].date; } });
  var items = [], names = {};
  Object.keys(after).forEach(function (c) {
    var a = after[c], b = before[c] ? before[c].qty : 0, today = a.date === countDate;
    if (today && a.by) names[a.by.split(' ')[0]] = 1;
    if (!(b > 0 || a.qty > 0 || a.locked || today)) return; // nothing any audit could show
    items.push({code: c, name: a.name, size: a.size, form: a.form, cat: a.cat, loc: a.loc, cost: a.cost, before: b, after: a.qty, date: a.date, by: a.by, locked: a.locked});
  });
  return {ok: true, items: items, countDate: countDate, inactive: inactive_(ss), history: history_(ss), names: Object.keys(names).sort(), checks: checks_(ss), beforeRows: Object.keys(before).length, auto: autoInfo_(), importOn: CC.importOn};
}
// Same rule as tab '#1 onhand+inactive': column AT = "Yes" and column W (Active) blank.
function inactive_(ss) {
  var s = ss.getSheetByName(CC.erp.tab), n = s.getLastRow() - CC.erp.header;
  if (n < 1) return [];
  return s.getRange(CC.erp.header + 1, 1, n, 46).getDisplayValues().filter(function (r) { return r[45] === 'Yes' && r[22] === ''; })
    .map(function (r) { return {code: r[1], name: r[2], size: r[19], form: r[32], loc: r[6], cost: 0, before: 0, after: 0, date: r[28], by: ''}; });
}
function history_(ss) {
  return ss.getSheetByName('total units').getRange(4, 1, 12, 10).getDisplayValues().filter(function (r) { return r[0] && num_(r[1]) > 0; })
    .map(function (r) { return {date: r[0], before: r[1], after: r[2], lines: r[3], hours: r[7], people: r[8], sec: r[9]}; });
}
/* ---- check marks, ticks, notes: one row each, newest last ---- */
function checks_(ss) {
  var s = ss.getSheetByName(CC.checks);
  if (!s || s.getLastRow() < 5) return [];
  var from = Math.max(5, s.getLastRow() - 1999);
  return s.getRange(from, 1, s.getLastRow() - from + 1, 10).getDisplayValues().map(function (r) {
    return {at: r[0], id: r[1], day: r[2].replace(/^'/, ''), type: r[3], list: r[4], code: r[5], value: r[6], note: r[7], who: r[8]};
  });
}
function clean_(x) { var s = String(x == null ? '' : x).replace(/[\u0000-\u001f]/g, ' ').slice(0, 500); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function save_(ops, email) {
  if (!ops || !ops.length || ops.length > 20) return {ok: false, error: 'bad request'};
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = SpreadsheetApp.openById(CC.book).getSheetByName(CC.checks);
    if (!s) return {ok: false, error: 'Tab "App checks" is missing'};
    var seen = {};
    if (s.getLastRow() >= 5) s.getRange(5, 2, s.getLastRow() - 4, 1).getDisplayValues().forEach(function (r) { seen[r[0]] = 1; });
    var now = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'yyyy-MM-dd HH:mm:ss');
    var rows = ops.filter(function (o) { return ['mark', 'tick', 'note', 'upload'].indexOf(o.type) >= 0 && !seen[o.id]; }).map(function (o) {
      return [now, clean_(o.id), "'" + String(o.day).slice(0, 10), o.type, clean_(o.list), clean_(o.code), clean_(o.value), clean_(o.note), clean_(o.who), email];
    });
    if (rows.length) s.getRange(Math.max(s.getLastRow(), 4) + 1, 1, rows.length, 10).setValues(rows);
    return {ok: true};
  } finally { lock.releaseLock(); }
}
/* ---- upload: one file at a time (BEFORE in the morning, AFTER when counting is done) ----
   Same result as the sheet's own menu 'Inventory Import': header row and data go to B:Y, nothing else is touched. */
var COLS = ['Quantity Available', 'Quantity on Hand', 'Item Code', 'Sales Name', 'Plant Form', 'Size', 'Category', 'Common Name', 'Botanical Name', 'Barcode', 'ALC30', 'Price',
  'Location', 'Exclude from Online', 'Avl.', 'Amended At Date', 'Amended At Time', 'Amended by', 'Last In Date', 'Last In Time', 'Last Out Date', 'Last Out Time', 'Locked Status', 'Locally Grown'];
var MUST = ['Item Code', 'Quantity on Hand', 'Sales Name', 'Size', 'Category', 'Location', 'ALC30', 'Amended At Date', 'Amended by'];
function import_(which, file) {
  if (!CC.importOn) return {ok: false, error: 'Import is switched off'};
  var cfg = which === 'before' ? CC.before : which === 'after' ? CC.after : null;
  if (!cfg) return {ok: false, error: 'bad request'};
  var rows = prepare_(file, which === 'after' ? MUST.concat('Locked Status') : MUST); // checks everything before anything is cleared
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var sheet = SpreadsheetApp.openById(CC.book).getSheetByName(cfg.tab), room = sheet.getMaxRows() - cfg.header + 1;
    if (rows.length > room) throw new Error('The file has more rows than the sheet tab');
    while (rows.length < room) rows.push(COLS.map(function () { return ''; })); // one write: new data and empty rest, never a half-empty tab
    sheet.getRange(cfg.header, 2, room, COLS.length).setValues(rows);
    SpreadsheetApp.flush();
    return {ok: true};
  } finally { lock.releaseLock(); }
}
/* BEFORE from last night's automatic ERP file: no download needed. */
function autoInfo_() {
  try {
    var t = DriveApp.getFileById(CC.autoFile).getLastUpdated();
    return {at: Utilities.formatDate(t, 'America/Los_Angeles', 'MM/dd/yyyy h:mm a'), fresh: Date.now() - t.getTime() < 30 * 36e5};
  } catch (err) { console.error(err); return null; }
}
function importAuto_() {
  var info = autoInfo_();
  if (!info) throw new Error('The automatic ERP file cannot be opened. Please choose a file.');
  if (!info.fresh) throw new Error('The automatic ERP file is old (' + info.at + '). Please choose a file.');
  var rows = Utilities.parseCsv(DriveApp.getFileById(CC.autoFile).getBlob().getDataAsString('UTF-8').replace(/^\uFEFF/, ''));
  var other = {'Code': 'Item Code', 'Cost Price': 'Price'}; // this file names two columns differently and has no Plant Form
  for (var h = 0; h < Math.min(rows.length, 10); h++) if (rows[h].indexOf('Quantity on Hand') >= 0) { rows[h] = rows[h].map(function (n) { return other[n] || n; }); break; }
  if (h >= Math.min(rows.length, 10)) throw new Error('The automatic ERP file looks different than usual. Please choose a file.');
  var today = time_(Utilities.formatDate(new Date(), 'America/Los_Angeles', 'M/d/yyyy')), d = rows[h].indexOf('Amended At Date'), c = rows[h].indexOf('Amended At Time');
  // Same limit as the check in the BEFORE tab: changes from 6:00 on count day mean counting may have started.
  if (rows.slice(h + 1).some(function (r) { return time_(r[d]) >= today && parseInt(r[c], 10) >= 6; })) throw new Error('The automatic ERP file already has changes from today. Please choose a file from before the count.');
  var res = import_('before', rows);
  if (res.ok) { res.n = rows.length - h - 1; res.at = info.at; }
  return res;
}
function prepare_(file, must) {
  var h = -1;
  for (var r = 0; file && r < Math.min(file.length, 10); r++) if (file[r].indexOf('Item Code') >= 0 && file[r].indexOf('Quantity on Hand') >= 0) { h = r; break; }
  if (h < 0) throw new Error('This is not an inventory export');
  var src = file[h], code = src.lastIndexOf('Item Code');
  must.forEach(function (n) { if (src.indexOf(n) < 0) throw new Error('The file is missing column ' + n); });
  var data = file.slice(h + 1).filter(function (x) { return String(x[code] == null ? '' : x[code]).trim(); });
  if (data.length < 1000) throw new Error('The file has only ' + data.length + ' items. Is it the full inventory?');
  return [COLS.slice()].concat(data.map(function (x) {
    return COLS.map(function (n) { var at = src.lastIndexOf(n), v = at < 0 || x[at] == null ? '' : String(x[at]); return /^[=+@]/.test(v) ? "'" + v : v; });
  }));
}
/** Run once in the editor: read-only check that all tabs open. */
function selfTest() { var r = load_(); console.log(r.countDate, r.items.length, r.inactive.length, r.history.length, accessList_() ? 'access list ok' : 'access list NOT readable', r.auto ? 'ERP file ' + r.auto.at : 'ERP file NOT readable'); }
