/** Count Cycle app backend. Never creates tabs or triggers. */
var CC = {
  book: '1I1pqK8_aWjufItCzqGjQj6vF6vkMoQrMIR-BOjWwgcI',
  before: {tab: 'Inv(before counting)', header: 5},
  after: {tab: 'Inv(after counting)', header: 3, width: 23}, // B to X only: column Y (Locally Grown) is protected there and nothing reads it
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
    if (q.action === 'login') return out_(login_(q.idToken)); // the answer already contains the data
    var email = checkToken_(q.token);
    if (!email) return out_({ok: false, error: 'auth'});
    if (q.action === 'load') return out_(load_());
    if (q.action === 'save') return out_(save_(q.ops, email));
    if (q.action === 'import') return out_(upload_(q.which, q.rows, q.ageMin));
    if (q.action === 'importAuto') { checkBefore_(); return out_(importAuto_()); }
    if (q.action === 'feedback') return out_(feedback_(q, email));
    return out_({ok: false, error: 'unknown action'});
  } catch (err) { console.error(err.stack || err); return out_({ok: false, error: String(err.message || err)}); }
}
/* ---- sign in ---- */
function accessList_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('acl');
  if (hit) return JSON.parse(hit);
  try {
    var v = read_(CC.access.wb, ["'" + CC.access.tab + "'!A1:AZ"])[0];
    var head = v[CC.access.header - 1] || [], col = head.indexOf(CC.access.app), list = {};
    if (col < 0) throw new Error('No column ' + CC.access.app);
    for (var r = CC.access.header; r < v.length; r++) {
      var mail = String(v[r][0]).trim().toLowerCase();
      if (mail && v[r][col] === 'TRUE') list[mail] = 1;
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
  var res2 = {ok: true, token: body + '.' + sign_(body)};
  try { res2.data = load_(); } catch (err) { console.error(err.stack || err); } // the app loads again by itself
  return res2;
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
/* Speed: one request for everything, through the Sheets API service (Services > Google Sheets API).
   SpreadsheetApp needed 6 to 8 s for the same data because it reads tab by tab and waits for formulas. */
function read_(id, ranges) {
  return Sheets.Spreadsheets.Values.batchGet(id, {ranges: ranges, valueRenderOption: 'FORMATTED_VALUE'}).valueRanges.map(function (v) { return v.values || []; });
}
function readBook_() {
  var e = CC.erp.header + 1, v = read_(CC.book, [
    "'" + CC.before.tab + "'!B" + CC.before.header + ':Y', "'" + CC.after.tab + "'!B" + CC.after.header + ':Y', "'" + CC.checks + "'!A5:J",
    "'" + CC.erp.tab + "'!W" + e + ':W', "'" + CC.erp.tab + "'!AT" + e + ':AT']);
  return {before: v[0].length ? v[0] : [[]], after: v[1].length ? v[1] : [[]], checks: v[2], active: v[3], hasStock: v[4]};
}
function byCode_(rows) {
  var head = rows[0], col = function (n) { return head.lastIndexOf(n); }, map = {};
  for (var r = 1; r < rows.length; r++) {
    var v = function (n) { var i = col(n); return i < 0 || rows[r][i] == null ? '' : String(rows[r][i]).trim(); };
    var code = v('Item Code');
    if (code) map[code] = {code: code, name: v('Sales Name'), size: v('Size'), form: v('Plant Form'), cat: v('Category'), loc: v('Location'),
      cost: num_(v('ALC30')), qty: num_(v('Quantity on Hand')), date: v('Amended At Date'), by: v('Amended by'), locked: v('Locked Status') === 'Yes' ? 1 : 0};
  }
  return map;
}
function time_(d) { var p = String(d).split('/'); return p.length === 3 ? new Date(+p[2], p[0] - 1, +p[1]).getTime() : 0; }
function load_() {
  var book = readBook_(), morning = '';
  var before = byCode_(book.before), after = byCode_(book.after), hasB = Object.keys(before).length > 0, hasA = Object.keys(after).length > 0;
  if (morningDue_(hasB, hasA)) {
    morning = morningBefore_();
    if (!morning) { book = readBook_(); before = byCode_(book.before); after = byCode_(book.after); }
  }
  var countDate = '', max = 0;
  Object.keys(after).forEach(function (c) { var t = time_(after[c].date); if (t > max) { max = t; countDate = after[c].date; } });
  var items = [], names = {};
  Object.keys(after).forEach(function (c) {
    var a = after[c], b = before[c] ? before[c].qty : 0, today = a.date === countDate;
    if (today && a.by) names[a.by.split(' ')[0]] = 1;
    if (!(b > 0 || a.qty > 0 || a.locked || today)) return; // nothing any audit could show
    items.push({code: c, name: a.name, size: a.size, form: a.form, cat: a.cat, loc: a.loc, cost: a.cost, before: b, after: a.qty, date: a.date, by: a.by, locked: a.locked});
  });
  return {ok: true, items: items, countDate: countDate, inactive: inactive_(book), names: Object.keys(names).sort(), checks: checksOf_(book.checks), beforeRows: Object.keys(before).length,
    toCount: Object.keys(before).filter(function (c) { return before[c].qty > 0 && before[c].cat.toLowerCase() !== 'hardgoods'; }).length, // same rule as the list Not counted
    auto: hasA ? null : autoCached_(), morning: morning, importOn: CC.importOn};
}
// Same rule as tab '#1 onhand+inactive': column AT = "Yes" and column W (Active) blank.
function inactive_(book) {
  var rows = [], n = Math.max(book.active.length, book.hasStock.length), v = function (c, i) { return c[i] && c[i][0] != null ? String(c[i][0]) : ''; };
  for (var i = 0; i < n; i++) if (v(book.hasStock, i) === 'Yes' && v(book.active, i) === '') rows.push(CC.erp.header + 1 + i);
  if (!rows.length) return [];
  return read_(CC.book, rows.slice(0, 200).map(function (r) { return "'" + CC.erp.tab + "'!A" + r + ':AG' + r; })).map(function (x) {
    var r = x[0] || [], g = function (i) { return r[i] == null ? '' : String(r[i]); };
    return {code: g(1), name: g(2), size: g(19), form: g(32), loc: g(6), cost: 0, before: 0, after: 0, date: g(28), by: ''};
  });
}
/* ---- check marks, ticks, notes: one row each, newest last ---- */
function checks_(ss) {
  var s = ss.getSheetByName(CC.checks);
  if (!s || s.getLastRow() < 5) return [];
  return checksOf_(s.getRange(5, 1, s.getLastRow() - 4, 10).getDisplayValues());
}
function checksOf_(rows) {
  var keep = rows.slice(-2000), old = rows.slice(0, -2000);
  for (var i = old.length - 1; i >= 0; i--) if (old[i][3] === 'team') { keep.unshift(old[i]); break; } // names stay known, however long ago they were set
  return keep.map(function (r) {
    var g = function (i) { return r[i] == null ? '' : String(r[i]); };
    return {at: g(0), id: g(1), day: g(2).replace(/^'/, ''), type: g(3), list: g(4), code: g(5), value: g(6), note: g(7), who: g(8)};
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
    var rows = ops.filter(function (o) { return ['mark', 'tick', 'note', 'upload', 'team'].indexOf(o.type) >= 0 && !seen[o.id]; }).map(function (o) {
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
/* Rules for files people upload. Checked here too, so an old tablet or a second tab cannot get around them. */
var MAX_AGE = 15; // minutes since the AFTER file was downloaded
function stamp_(d, t) { var p = String(t || '').split(':'); return time_(d) + ((+p[0] || 0) * 60 + (+p[1] || 0)) * 6e4; }
function newest_(rows, h) {
  var d = rows[h].indexOf('Amended At Date'), t = rows[h].indexOf('Amended At Time'), m = 0;
  rows.slice(h + 1).forEach(function (r) { m = Math.max(m, stamp_(r[d], t < 0 ? '' : r[t])); });
  return m;
}
function sheetHas_(ss, cfg) { return ss.getSheetByName(cfg.tab).getRange(cfg.header + 1, 4).getDisplayValues()[0][0] !== ''; }
// BEFORE is locked: AFTER is in the sheet, today's BEFORE is in and it is 7:00 or later (counts start at 7), or the count step is ticked.
function started_(ss) {
  if (sheetHas_(ss, CC.after)) return true;
  var today = pacific_('yyyy-MM-dd'), done = false;
  if (Number(pacific_('H')) >= 7 && PropertiesService.getScriptProperties().getProperty('BEFORE_DAY') === today && sheetHas_(ss, CC.before)) return true;
  checks_(ss).forEach(function (c) { if (c.type === 'tick' && c.day === today && c.code === 'count') done = c.value !== ''; });
  return done;
}
function checkBefore_() {
  if (started_(SpreadsheetApp.openById(CC.book))) throw new Error('Counting has started. The inventory before counting is locked.');
}
function upload_(which, file, ageMin) {
  var h = file && file[0] && file[0].indexOf('Amended At Date') >= 0 ? 0 : -1;
  if (h < 0) throw new Error('This is not an inventory export');
  if (which === 'before') {
    checkBefore_();
    var today = time_(pacific_('M/d/yyyy')), d = file[0].indexOf('Amended At Date'), t = file[0].indexOf('Amended At Time'), n = 0;
    file.forEach(function (r) { if (time_(r[d]) >= today && parseInt(r[t], 10) >= 7) n++; });
    if (n >= 10) throw new Error('This file already has ' + n + ' counted items from today, so it is not an inventory from before counting.');
  }
  if (which === 'after') {
    if (!(ageMin >= 0 && ageMin <= MAX_AGE)) throw new Error('This file is older than ' + MAX_AGE + ' minutes. Please download a new one from the ERP.');
    var ss = SpreadsheetApp.openById(CC.book), day = PropertiesService.getScriptProperties().getProperty('BEFORE_DAY'), max = newest_(file, 0);
    if (!sheetHas_(ss, CC.before)) throw new Error('The inventory before counting is not uploaded yet.');
    if (day) { var p = day.split('-'); if (max < new Date(+p[0], p[1] - 1, +p[2]).getTime()) throw new Error('Nothing in this file was changed since the inventory before counting. It is an old file.'); }
    if (sheetHas_(ss, CC.after) && max < newest_(table_(ss, CC.after), 0)) throw new Error('The inventory after counting in the sheet is newer than this file.');
  }
  return import_(which, file);
}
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
    var width = cfg.width || COLS.length;
    sheet.getRange(cfg.header, 2, room, width).setValues(rows.map(function (r) { return r.slice(0, width); }));
    SpreadsheetApp.flush();
    if (which === 'before') PropertiesService.getScriptProperties().setProperty('BEFORE_DAY', pacific_('yyyy-MM-dd'));
    return {ok: true};
  } finally { lock.releaseLock(); }
}
/* BEFORE from last night's automatic ERP file: no download needed. */
function autoCached_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('auto');
  if (hit) return JSON.parse(hit);
  var a = autoInfo_(); cache.put('auto', JSON.stringify(a), 300); return a;
}
function autoInfo_() {
  try {
    var t = DriveApp.getFileById(CC.autoFile).getLastUpdated();
    return {at: Utilities.formatDate(t, 'America/Los_Angeles', 'MM/dd/yyyy h:mm a'), fresh: Date.now() - t.getTime() < 30 * 36e5};
  } catch (err) { console.error(err); return null; }
}
function pacific_(f) { return Utilities.formatDate(new Date(), 'America/Los_Angeles', f); }
/* ---- BEFORE inventory loads by itself every morning ----
   Runs when anyone opens the app (from 4:00 Pacific), and from a daily timer on morningBefore() if one is set in the editor.
   Never replaces BEFORE while a count is open:
   - AFTER is in the sheet: keep both until the sheet clears them on Friday (differences, and the totals saved Monday 1:00).
   - The new ERP file already contains a finished count but AFTER was not uploaded yet: keep the BEFORE of that count.
   Returns '' when BEFORE is fine, else why it was not loaded: 'old', 'count', 'today' (the file already has changes from today) or 'error'. */
var COUNT_SIZE = 400; // items changed in one day; a count changes 600 to 1,200, a normal day about 100
function morningBefore() { console.log('morningBefore: ' + (morningBefore_() || 'ok')); }
// Quick look first, so a normal load does not open the big file or the sheet a second time.
function morningDue_(hasBefore, hasAfter) {
  if (!CC.importOn || hasAfter || Number(pacific_('H')) < 4) return false;
  return !(hasBefore && PropertiesService.getScriptProperties().getProperty('BEFORE_DAY') === pacific_('yyyy-MM-dd'));
}
function morningBefore_() {
  if (!CC.importOn || Number(pacific_('H')) < 4) return '';
  var cache = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties(), today = pacific_('yyyy-MM-dd');
  try {
    var ss = SpreadsheetApp.openById(CC.book), has = function (cfg) { return sheetHas_(ss, cfg); };
    var before = has(CC.before), day = props.getProperty('BEFORE_DAY') || '';
    if (has(CC.after) || (before && day === today)) return '';
    var known = cache.get('morning'); // do not open the big file again on every refresh
    if (known) return known === 'busy' ? '' : known;
    if (started_(ss)) return ''; // counting is going on
    cache.put('morning', 'busy', 120);
    var why = '', info = autoInfo_();
    if (!info || !info.fresh) why = 'old';
    else {
      var file = autoRows_();
      var since = day || Utilities.formatDate(new Date(Date.now() - 6 * 864e5), 'America/Los_Angeles', 'yyyy-MM-dd'); // day unknown: BEFORE came from the sheet's own menu
      if (before && biggestDay_(file, since) >= COUNT_SIZE) why = 'count';
      else if (hasToday_(file)) why = 'today';
      else {
        var res = importAuto_(file, info);
        if (!res.ok) throw new Error(res.error);
        log_([['upload', 'before', '', res.n.toLocaleString('en-US'), 'Automatic ERP file from ' + res.at]]);
      }
    }
    if (why) cache.put('morning', why, 600); else cache.remove('morning');
    return why;
  } catch (err) { console.error(err.stack || err); cache.put('morning', 'error', 600); return 'error'; }
}
function biggestDay_(file, since) {
  var d = file.rows[file.h].indexOf('Amended At Date'), p = since.split('-'), from = new Date(+p[0], p[1] - 1, +p[2]).getTime(), n = {}, max = 0;
  file.rows.slice(file.h + 1).forEach(function (r) { if (time_(r[d]) >= from) max = Math.max(max, n[r[d]] = (n[r[d]] || 0) + 1); });
  return max;
}
function log_(rows) {
  var s = SpreadsheetApp.openById(CC.book).getSheetByName(CC.checks), now = pacific_('yyyy-MM-dd HH:mm:ss'), day = pacific_('yyyy-MM-dd');
  s.getRange(Math.max(s.getLastRow(), 4) + 1, 1, rows.length, 10).setValues(rows.map(function (r) { return [now, Utilities.getUuid(), "'" + day, r[0], r[1], r[2], r[3], r[4], 'Automatic', 'automatic']; }));
}
function autoRows_() {
  var rows = Utilities.parseCsv(DriveApp.getFileById(CC.autoFile).getBlob().getDataAsString('UTF-8').replace(/^\uFEFF/, ''));
  var other = {'Code': 'Item Code', 'Cost Price': 'Price'}; // this file names two columns differently and has no Plant Form
  for (var h = 0; h < Math.min(rows.length, 10); h++) if (rows[h].indexOf('Quantity on Hand') >= 0) { rows[h] = rows[h].map(function (n) { return other[n] || n; }); break; }
  if (h >= Math.min(rows.length, 10)) throw new Error('The automatic ERP file looks different than usual. Please choose a file.');
  return {rows: rows, h: h};
}
// Same limit as the check in the BEFORE tab: changes from 6:00 on count day mean counting may have started.
function hasToday_(file) {
  var today = time_(pacific_('M/d/yyyy')), d = file.rows[file.h].indexOf('Amended At Date'), c = file.rows[file.h].indexOf('Amended At Time');
  return file.rows.slice(file.h + 1).some(function (r) { return time_(r[d]) >= today && parseInt(r[c], 10) >= 6; });
}
function importAuto_(file, info) {
  info = info || autoInfo_();
  if (!info) throw new Error('The automatic ERP file cannot be opened. Please choose a file.');
  if (!info.fresh) throw new Error('The automatic ERP file is old (' + info.at + '). Please choose a file.');
  file = file || autoRows_();
  var rows = file.rows, h = file.h;
  if (hasToday_(file)) throw new Error('The automatic ERP file already has changes from today. Please choose a file from before the count.');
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
/* ---- feedback: one row in the central FEEDBACK tab of Tech Projects, pictures in the shared folder 'App feedback photos', one mail. Same columns and rules as the CT App. ---- */
var FB = {app: 'Count Cycle', book: '1yAnIV-9kSs0bNdCszVfXqQInZZMVT9tjtexDld_p3Ek', tab: 'FEEDBACK', folder: '1f17hipCzoXABH-nZGObDUgttr0SkQlqu', mail: 'cttechsupportdev@gmail.com', perMonth: 300, photos: 3, photoChars: 1100000};
function plain_(x, n) { return String(x == null ? '' : x).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, n); }
function feedback_(q, email) {
  var kind = plain_(q.kind, 20), text = plain_(q.text, 500), where = plain_(q.where, 200), who = plain_(q.who, 30);
  if (['Problem', 'Idea', 'Confusing'].indexOf(kind) < 0) return {ok: false, error: 'KIND'};
  if (text.length < 3) return {ok: false, error: 'SHORT'};
  var day = pacific_('yyyy-MM-dd'), round = day.slice(0, 7), by = who ? who + ' (' + email + ')' : email, note = '[' + kind + '] ' + text + (where ? '\nWhere: ' + where : '');
  var cache = CacheService.getScriptCache(), key = 'fb' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, by + note));
  if (cache.get(key)) return {ok: true}; // a second tap or a retry
  var lock = LockService.getScriptLock(), links = [], lost = 0; lock.waitLock(20000);
  try {
    var s = SpreadsheetApp.openById(FB.book).getSheetByName(FB.tab), last = Math.max(s.getLastRow(), 4), n = 0;
    if (last > 4) s.getRange(5, 2, last - 4, 4).getDisplayValues().forEach(function (r) { if (r[0] === FB.app && r[3] === round) n++; });
    if (n >= FB.perMonth) return {ok: false, error: 'FULL'};
    (q.photos || []).slice(0, FB.photos).forEach(function (p, i) {
      try {
        if (String(p).length > FB.photoChars) throw new Error('too big');
        var b = Utilities.base64Decode(p);
        if ((b[0] & 255) !== 255 || (b[1] & 255) !== 216) throw new Error('no JPEG');
        links.push(DriveApp.getFolderById(FB.folder).createFile(Utilities.newBlob(b, 'image/jpeg', 'CountCycle_' + day + '_' + Utilities.getUuid().slice(0, 8) + '_' + (i + 1) + '.jpg')).getUrl());
      } catch (err) { console.error(err); lost++; }
    });
    if (lost) note += '\n(' + lost + ' picture could not be saved)'; // the words are never lost because of a picture
    s.getRange(last + 1, 1, 1, 19).setValues([[day, FB.app, plain_(q.version, 20), q.lang === 'es' ? 'es' : 'en', "'" + round, '', 'ease', '', '', 'helps', '', '', note, '', 'New', '', '', links.join('\n'), clean_(by)]]);
    SpreadsheetApp.flush(); cache.put(key, '1', 120);
  } finally { lock.releaseLock(); }
  try { MailApp.sendEmail(FB.mail, '[' + FB.app + '] Feedback: [' + kind + '] ' + text.slice(0, 60).replace(/\n/g, ' '), 'Sent by: ' + by + '\nDate (Pacific): ' + day + '\nVersion: ' + plain_(q.version, 20) + '\n\n' + note + (links.length ? '\n\nPictures:\n' + links.join('\n') : '')); } catch (err) { console.error(err); }
  return {ok: true};
}
/** Run in the editor: read-only check that everything opens, and how long it takes. */
function selfTest() {
  var t = Date.now(), lap = function () { var x = ((Date.now() - t) / 1000).toFixed(1) + ' s'; t = Date.now(); return x; };
  var b = readBook_(), t1 = lap(), n = inactive_(b).length, t2 = lap(), ok = accessList_(), t3 = lap(), a = autoInfo_(), t4 = lap();
  console.log('feedback tab ' + (SpreadsheetApp.openById(FB.book).getSheetByName(FB.tab) ? 'ok' : 'MISSING') + ', picture folder ' + DriveApp.getFolderById(FB.folder).getName() + ', mails left today ' + MailApp.getRemainingDailyQuota());
  console.log('sheet ' + t1 + ', inactive ' + n + ' ' + t2 + ', access list ' + (ok ? Object.keys(ok).length + ' people' : 'NOT readable') + ' ' + t3 + ', ERP file ' + (a ? a.at : 'NOT readable') + ' ' + t4 +
    ', before ' + Object.keys(byCode_(b.before)).length + ', after ' + Object.keys(byCode_(b.after)).length + ', checks ' + b.checks.length);
}
