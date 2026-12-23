/** Count Cycle app backend. Never creates tabs or triggers. */
var CC = {
  book: '1I1pqK8_aWjufItCzqGjQj6vF6vkMoQrMIR-BOjWwgcI',
  before: {tab: 'Inv(before counting)', header: 5},
  after: {tab: 'Inv(after counting)', header: 3},
  erp: {tab: 'ERP(ITEMS EXPORT)', header: 4},
  checks: 'App checks',
  importOn: false, // stays off until compared with the sheet's own Inventory Import script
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
    if (q.action === 'import') return out_(import_(q.before, q.after));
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
  return {ok: true, items: items, countDate: countDate, inactive: inactive_(ss), history: history_(ss), names: Object.keys(names).sort(), checks: checks_(ss), importOn: CC.importOn};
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
    return {id: r[1], day: r[2].replace(/^'/, ''), type: r[3], list: r[4], code: r[5], value: r[6], note: r[7], who: r[8]};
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
    var rows = ops.filter(function (o) { return ['mark', 'tick', 'note'].indexOf(o.type) >= 0 && !seen[o.id]; }).map(function (o) {
      return [now, clean_(o.id), "'" + String(o.day).slice(0, 10), o.type, clean_(o.list), clean_(o.code), clean_(o.value), clean_(o.note), clean_(o.who), email];
    });
    if (rows.length) s.getRange(Math.max(s.getLastRow(), 4) + 1, 1, rows.length, 10).setValues(rows);
    return {ok: true};
  } finally { lock.releaseLock(); }
}
/* ---- import (off until checked) ---- */
function import_(before, after) {
  if (!CC.importOn) return {ok: false, error: 'Import is switched off'};
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var ss = SpreadsheetApp.openById(CC.book);
    var jobs = [[CC.before, before], [CC.after, after]].map(function (j) { return prepare_(ss, j[0], j[1]); }); // check both before writing either
    jobs.forEach(function (j) {
      var old = j.sheet.getLastRow() - j.header;
      if (old > 0) j.sheet.getRange(j.header + 1, 1, old, j.width).clearContent();
      j.sheet.getRange(j.header + 1, 1, j.rows.length, j.width).setValues(j.rows);
    });
    return {ok: true};
  } finally { lock.releaseLock(); }
}
function prepare_(ss, cfg, file) {
  if (!file || file.length < 1001 || file.length > 8000) throw new Error('File has an unexpected number of rows');
  var sheet = ss.getSheetByName(cfg.tab);
  var head = sheet.getRange(cfg.header, 1, 1, 25).getDisplayValues()[0], src = file[0];
  ['Item Code', 'Quantity on Hand', 'Location', 'ALC30', 'Amended At Date'].forEach(function (n) { if (src.indexOf(n) < 0) throw new Error('File is missing column ' + n); });
  var rows = file.slice(1).filter(function (r) { return r[src.lastIndexOf('Item Code')]; }).map(function (r, i) {
    return head.map(function (name, c) {
      if (c === 0) return '=D' + (cfg.header + 1 + i);
      var at = src.lastIndexOf(name), x = at < 0 ? '' : String(r[at] == null ? '' : r[at]);
      return /^[=+@]/.test(x) ? "'" + x : x;
    });
  });
  return {sheet: sheet, header: cfg.header, width: head.length, rows: rows};
}
/** Run once in the editor: read-only check that all tabs open. */
function selfTest() { var r = load_(); console.log(r.countDate, r.items.length, r.inactive.length, r.history.length, accessList_() ? 'access list ok' : 'access list NOT readable'); }
