const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');
const T={en:{leftN:'left',clear_:'Clear',back:'Back',limits:'Limits',right:'Count is right',fixedB:'Fixed',doneN:'Done',tapHint:'Tap a plant to add a note.',ofDone:'done',nextL:'Next list',d:{inactive:'Inactive in the ERP, but has stock',notcounted:'Has stock, not touched on count day',big:'Count changed a lot',noloc:'Has stock, but no location',locked:'Still locked in the ERP',top20:'Biggest changes, count a second time',zeroed:'Had stock before, now 0'},open_:'Open',tag:'Count day for the Cascade Tropicals team',whoW:'Who is working?',newName:'Type your name',cont:'Continue',noinvS:'The sheet clears the inventory every Friday. Differences show again after the next upload.',switchU:'Switch user',langN:'Español',loading:'Loading…',t_today:'Checklist',t_audits:'Differences',t_imp:'Upload',saved:'Saved',saving:'Saving…',offline:'Offline, will retry',noinv:'No inventory uploaded for this count yet.',impOff:'Upload is not switched on yet. Keep pasting into the sheet, then tap refresh here.',signin:'Sign in with Google',pickName:'Tap your name',refresh:'Refresh',out:'Sign out',noconn:'No connection. Try again.',today:'Today',audits:'Audits',imp:'Import',count:'Count of',demo:'Demo with made-up plants. Nothing is saved.',
huddle:'Morning huddle',huddleS:'Announcements, last week, who counts what',before:'Upload BEFORE inventory',beforeS:'Export from the ERP before counting',a1:'Check inactive items with stock',countS:'Count in the ERP on the tablets',countT:'Count the plants',after:'Upload AFTER inventory',afterS:'Export from the ERP when counting is done',clear:'Clear the differences',close:'End of day',closeS:'Feedback, ID requests, clean up, lock doors',
units:'Units',b:'Before',a:'After',change:'Change',open:'Open',done:'Done',all:'All',left:'to check',
inactive:'Inactive with stock',notcounted:'Not counted',big:'Big differences',noloc:'No location',locked:'Locked items',top20:'Top changes (20+)',zeroed:'Zeroed out',
needs:'Needs the ERP items list. Connected in the next step.',empty:'Nothing here. This one is clear.',who:'Who are you?',pick:'Choose your name first.',
ok:'Recounted, it is right',fixed:'Fixed in the ERP',undo:'Open again',note:'Note (optional)',cancel:'Cancel',countedBy:'Last changed by',
bySize:'By size',sizeRule:'Up to 4in: 10 units · 5 to 7in: 6 units · Any size: $50 or more',dollars:'Cost $',units2:'Units',limit:'Limit',zeros:'Include items that went to or from 0',size:'Size',allSizes:'All sizes',
choose:'Choose file',loadB:'BEFORE inventory',loadA:'AFTER inventory',whenB:'In the morning, before anyone counts',whenA:'When all counting is done',inSheet:'Uploaded today',sendB:'Upload',autoB:'Use last night’s ERP inventory',autoAgain:'Load last night’s ERP inventory again',autoS:'One tap, no file needed. ERP file from',autoN:'Automatic ERP file from',lateBefore2:'This replaces the BEFORE inventory that is already in the sheet. Continue?',sending:'Uploading…',replace:'Upload again and replace',other:'Choose another file',upFail:'Not uploaded',oldAfter:'The newest change in this file is not from today. Is it really the AFTER file?',noBefore:'There is no BEFORE inventory yet. Upload that one first, or every plant shows as a big difference.',lateBefore:'Counting has already started today. This replaces the BEFORE inventory. Are you sure?',beforeIn:'BEFORE inventory is in.',beforeInS:'The differences show after you upload the AFTER inventory.',howT:'If you need a file',how:['In the ERP, open Actual Inventory and download it as CSV.','Come back here and tap <b>Choose file</b>. The file is in Downloads (Android) or Files, Downloads (iPhone, iPad).','Check the number of items, then tap <b>Upload</b>.'],rows:'items read',latest:'latest change',miss:'This file is missing columns: ',
info:'What is on this list',showing:'Showing',of:'of',
r:{inactive:'Items marked inactive in the ERP that still have stock. Goal: 0.',notcounted:'Plants with stock that nobody changed on the count date. Hardgoods are left out. Goal: 0.',big:'Changed on the count date, with a change at or above the limit. By size: up to 4in 10 units, 5 to 7in 6 units, and any size from $50. You can switch to one limit for all sizes. Cost = units changed x ALC30. Hardgoods are left out.',noloc:'Plants with stock and no location. Goal: 0.',locked:'Items with Locked Status = Yes in the AFTER file. Goal: 0.',top20:'The 20 largest unit changes, showing only 20 or more. Sale plant msalpla is left out.',zeroed:'Had stock before, 0 after.'}},
es:{leftN:'pendientes',clear_:'Listo',back:'Atrás',limits:'Límites',right:'Conteo correcto',fixedB:'Corregido',doneN:'Listos',tapHint:'Toca una planta para agregar una nota.',ofDone:'listos',nextL:'Siguiente lista',d:{inactive:'Inactivo en el ERP, pero con existencia',notcounted:'Con existencia, sin tocar el día del conteo',big:'El conteo cambió mucho',noloc:'Con existencia, pero sin ubicación',locked:'Sigue bloqueado en el ERP',top20:'Cambios más grandes, contar otra vez',zeroed:'Tenía existencia antes, ahora 0'},open_:'Abrir',tag:'Día de conteo del equipo de Cascade Tropicals',whoW:'¿Quién está trabajando?',newName:'Escribe tu nombre',cont:'Continuar',noinvS:'La hoja borra el inventario cada viernes. Las diferencias vuelven a salir después de subir el próximo.',switchU:'Cambiar de usuario',langN:'English',loading:'Cargando…',t_today:'Lista del día',t_audits:'Diferencias',t_imp:'Subir',saved:'Guardado',saving:'Guardando…',offline:'Sin conexión, se reintentará',noinv:'Todavía no hay inventario subido para este conteo.',impOff:'Subir archivos todavía no está activado. Sigue pegando en la hoja y después toca actualizar aquí.',signin:'Entrar con Google',pickName:'Toca tu nombre',refresh:'Actualizar',out:'Cerrar sesión',noconn:'Sin conexión. Intenta otra vez.',today:'Hoy',audits:'Auditorías',imp:'Importar',count:'Conteo del',demo:'Demostración con plantas inventadas. No se guarda nada.',
huddle:'Junta de la mañana',huddleS:'Anuncios, la semana pasada, quién cuenta qué',before:'Subir inventario de ANTES',beforeS:'Exportar del ERP antes de contar',a1:'Revisar artículos inactivos con existencia',countS:'Contar en el ERP con las tabletas',countT:'Contar las plantas',after:'Subir inventario de DESPUÉS',afterS:'Exportar del ERP al terminar de contar',clear:'Resolver las diferencias',close:'Fin del día',closeS:'Comentarios, plantas por identificar, limpiar, cerrar puertas',
units:'Unidades',b:'Antes',a:'Después',change:'Cambio',open:'Pendientes',done:'Listos',all:'Todos',left:'por revisar',
inactive:'Inactivos con existencia',notcounted:'Sin contar',big:'Diferencias grandes',noloc:'Sin ubicación',locked:'Artículos bloqueados',top20:'Cambios mayores (20+)',zeroed:'Quedaron en cero',
needs:'Necesita la lista de artículos del ERP. Se conecta en el siguiente paso.',empty:'No hay nada. Esta lista está limpia.',who:'¿Quién eres?',pick:'Primero elige tu nombre.',
ok:'Recontado, está bien',fixed:'Corregido en el ERP',undo:'Volver a abrir',note:'Nota (opcional)',cancel:'Cancelar',countedBy:'Último cambio por',
bySize:'Por tamaño',sizeRule:'Hasta 4in: 10 unidades · 5 a 7in: 6 unidades · Cualquier tamaño: $50 o más',dollars:'Costo $',units2:'Unidades',limit:'Límite',zeros:'Incluir los que pasaron a 0 o salieron de 0',size:'Tamaño',allSizes:'Todos los tamaños',
choose:'Elegir archivo',loadB:'Inventario de ANTES',loadA:'Inventario de DESPUÉS',whenB:'En la mañana, antes de que alguien cuente',whenA:'Cuando ya se contó todo',inSheet:'Subido hoy',sendB:'Subir',autoB:'Usar el inventario del ERP de anoche',autoAgain:'Cargar otra vez el inventario de anoche',autoS:'Un toque, sin archivo. Archivo del ERP del',autoN:'Archivo automático del ERP del',lateBefore2:'Esto reemplaza el inventario de ANTES que ya está en la hoja. ¿Continuar?',sending:'Subiendo…',replace:'Subir otra vez y reemplazar',other:'Elegir otro archivo',upFail:'No se subió',oldAfter:'El último cambio en este archivo no es de hoy. ¿Seguro que es el archivo de DESPUÉS?',noBefore:'Todavía no hay inventario de ANTES. Sube ese primero, o todas las plantas salen como diferencia grande.',lateBefore:'Hoy ya se empezó a contar. Esto reemplaza el inventario de ANTES. ¿Seguro?',beforeIn:'El inventario de ANTES ya está.',beforeInS:'Las diferencias salen después de subir el inventario de DESPUÉS.',howT:'Si necesitas un archivo',how:['En el ERP, abre Actual Inventory y descárgalo como CSV.','Regresa aquí y toca <b>Elegir archivo</b>. El archivo está en Descargas (Android) o en Archivos, Descargas (iPhone, iPad).','Revisa el número de artículos y toca <b>Subir</b>.'],rows:'artículos leídos',latest:'último cambio',miss:'A este archivo le faltan columnas: ',
info:'Qué hay en esta lista',showing:'Mostrando',of:'de',
r:{inactive:'Artículos inactivos en el ERP que todavía tienen existencia. Meta: 0.',notcounted:'Plantas con existencia que nadie cambió en la fecha del conteo. Sin hardgoods. Meta: 0.',big:'Cambiados en la fecha del conteo, con un cambio igual o mayor que el límite. Por tamaño: hasta 4in 10 unidades, 5 a 7in 6 unidades, y cualquier tamaño desde $50. Puedes usar un solo límite para todos los tamaños. Costo = unidades x ALC30. Sin hardgoods.',noloc:'Plantas con existencia y sin ubicación. Meta: 0.',locked:'Artículos con Locked Status = Yes en el archivo de DESPUÉS. Meta: 0.',top20:'Los 20 cambios más grandes en unidades, solo de 20 o más. Sin la planta de oferta msalpla.',zeroed:'Tenían existencia antes, 0 después.'}}};
const LISTS=['inactive','notcounted','big','noloc','locked','top20','zeroed'];
let S={lang:store.get('lang','en'),view:'today',list:'inactive',inList:false,lim:false,showDone:false,who:store.get('who',''),items:[],inactive:[],checks:[],names:[],countDate:'',importOn:false,beforeRows:0,auto:null,sending:'',demo:{},
  set:{mode:'size',usd:50,qty:10,zeros:false,size:'all',top:20},files:{},status:'',ready:false,signedOut:false};
const today_=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());
const t=k=>T[S.lang][k];
// Latest entry wins. Marks belong to a count date, ticks to today (Pacific).
const last=(type,day,list,code)=>{for(let n=S.checks.length-1;n>=0;n--){const c=S.checks[n];if(c.type===type&&c.day===day&&c.list===list&&c.code===code)return c.value?c:null}return null};
const markOf=(l,i)=>last('mark',S.countDate,l,i.code);
const ticked=id=>!!last('tick',today_(),'day',id);
function record(type,day,list,code,value,note){const op={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),type,day,list,code,value,note:note||'',who:S.who};S.checks.push(op);if(!LIVE)store.set('checks',S.checks);push(op)}
const listOf=(A,l)=>l==='inactive'?S.inactive:A[l];
const openN=(A,l)=>listOf(A,l).filter(i=>!markOf(l,i)).length;
const noData=l=>!S.items.length&&l!=='inactive';
const badge=n=>n===null?'<span class="badge na">–</span>':`<span class="badge ${n?'':'ok'}">${n?fmt(n):'✓'}</span>`;
const CHECK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const ICON={today:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a3 2 0 0 1 6 0M8.5 13l2.5 2.5 4.5-5"/>',audits:'<path d="M7 4v16M3.5 7.5L7 4l3.5 3.5M17 20V4M13.500 16.500L17 20l3.500-3.500"/>',imp:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>'};
const dateTxt=()=>!countDay(S.items)?'–':new Date(countDay(S.items)).toLocaleDateString(S.lang==='es'?'es-US':'en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function render(){
  document.documentElement.lang=S.lang;
  const locked=LIVE&&(S.signedOut||!S.who||!S.ready);
  $('#app').hidden=locked;$('#login').hidden=!locked;
  if(locked){$('#menu').hidden=true;return gate()}
  $('#nameStep').innerHTML='';
  const A=audits(S.items,{...S.set,size:'all'}), total=LISTS.reduce((s,l)=>s+openN(A,l),0);
  $('#whoami').textContent=S.items.length?t('count')+' '+dateTxt():S.who;
  $('#demo').textContent=t('demo');$('#demo').hidden=LIVE;
  $('#st').hidden=!LIVE;pill(S.status);
  $('#syncBtn').setAttribute('aria-label',t('refresh'));$('#syncBtn').hidden=!LIVE;
  $('#userInit').textContent=S.who?S.who[0].toUpperCase():'?';$('#userBtn').setAttribute('aria-label',S.who||t('whoW'));
  $('#tabs').innerHTML=['today','audits','imp'].map(v=>`<button class="tab" data-view="${v}" ${S.view===v?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[v]}</svg><span>${t('t_'+v)}</span>${v==='audits'&&total?`<b class="cnt">${total>99?'99+':total}</b>`:''}</button>`).join('');
  $('main').className=S.view==='audits'?'wide':'';
  $('main').innerHTML=({today,audits:auditView,imp:importView})[S.view](A);
}
function pill(x){$('#stText').textContent=t(x||'saved');$('#st').className='pill '+(x||'')}
function menu(){
  const m=$('#menu');if(!m.hidden){m.hidden=true;return}
  m.innerHTML=`<div class="info">${esc(S.who||t('whoW'))}</div><button id="switch">${t('switchU')}</button><button id="lang">${t('langN')}</button>${LIVE?`<button id="out">${t('out')}</button>`:''}`;m.hidden=false;
}
// Names: who counted, who used the app before, who used this tablet. Typing a name always works (the sheet is empty from Friday on).
const names=()=>[...new Set([...S.names,...S.checks.map(c=>c.who),...store.get('names',[]),S.who].filter(Boolean))].sort();
const nameList=()=>names().map(n=>`<button class="btn" data-name="${esc(n)}">${esc(n)}</button>`).join('')+`<input id="newname" maxlength="30" autocomplete="off" autocapitalize="words" placeholder="${t('newName')}" aria-label="${t('newName')}"><button class="btn primary" id="addname">${t('cont')}</button>`;
function setWho(n){n=n.trim().replace(/\s+/g,' ');if(!n)return;S.who=n;store.set('who',n);store.set('names',[...new Set([...store.get('names',[]),n])].slice(-12));if($('dialog').open)$('dialog').close();render()}
function today(A){
  const u=k=>S.items.reduce((s,i)=>s+i[k],0), d=u('after')-u('before');
  const steps=[['huddle','huddle','huddleS'],['before','before','beforeS'],['a1','a1',''],['count','countT','countS'],['after','after','afterS'],['audit','clear',''],['close','close','closeS']];
  return `<h2 class="sect">${t('t_today')}</h2><div class="rows">`+steps.map(([id,h,s])=>`<div class="row ${ticked(id)?'done':''}"><button class="cbx" role="checkbox" aria-checked="${ticked(id)}" data-tick="${id}" aria-label="${t(h)}"><i>${ticked(id)?CHECK:''}</i></button><div class="nm"><b>${t(h)}</b>${s?`<small>${t(s)}</small>`:''}</div>${id==='before'||id==='after'?`<button class="btn sm" data-view="imp">${t('t_imp')}</button>`:''}${id==='a1'?`<button class="btn sm" data-list="inactive">${t('open_')}</button>`:''}${id==='audit'?`<button class="btn sm" data-view="audits">${t('open_')}</button>`:''}</div>`).join('')+
  `</div>`+(S.items.length?`<h2 class="sect">${t('units')}</h2><div class="stats">${[['b',fmt(u('before'))],['a',fmt(u('after'))],['change',(d>0?'+':'')+fmt(d)]].map(([k,v])=>`<div><b>${v}</b>${t(k)}</div>`).join('')}</div>`:`<div class="warn" style="margin-top:14px"><b>${t(S.beforeRows?'beforeIn':'noinv')}</b><br>${t(S.beforeRows?'beforeInS':'noinvS')}</div>`)+`<h2 class="sect">${t('t_audits')}</h2><div class="rows">${LISTS.map(l=>`<button class="row" data-list="${l}"><span class="nm"><b>${t(l)}</b></span>${badge(noData(l)?null:openN(A,l))}</button>`).join('')}</div>`;
}
// Lists about the count itself get two answers; the others are only "fixed in the ERP".
const COUNTY=['big','top20','zeroed'];
function auditView(A){
  const l=S.list,s=S.set,all=listOf(A,l),sized=all.filter(i=>s.size==='all'||i.size===s.size),openI=sized.filter(i=>!markOf(l,i)),doneI=sized.filter(i=>markOf(l,i));
  const side=LISTS.map((x,n)=>{const c=noData(x)?null:openN(A,x);return `<button class="row aud" data-list="${x}" ${x===l?'aria-current="true"':''}><span class="stepn ${c===0?'ok':''}">${c===0?CHECK:n<6?n+1:'+'}</span><span class="nm"><b>${t(x)}</b><small>${t('d')[x]}</small></span><span class="left ${c?'':'zero'}">${c===null?'–':c?`<b>${fmt(c)}</b> ${t('leftN')}`:t('clear_')}</span></button>`}).join('');
  const sizes=[...new Set(all.map(i=>i.size))].filter(Boolean).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  const sizeSel=sizes.length>1||s.size!=='all'?`<select id="size" aria-label="${t('size')}"><option value="all">${t('allSizes')}</option>${[...new Set([...sizes,...(s.size==='all'?[]:[s.size])])].map(z=>`<option ${z===s.size?'selected':''}>${esc(z)}</option>`).join('')}</select>`:'';
  const limits=l!=='big'||!S.lim?'':`<div class="box lim"><div class="tools" style="margin:0">${[['size','bySize'],['usd','dollars'],['qty','units2']].map(([m,k])=>`<button class="chip" data-mode="${m}" aria-pressed="${s.mode===m}">${t(k)}</button>`).join('')}${s.mode==='size'?'':`<label>${t('limit')} <input id="limit" type="number" min="0" inputmode="numeric" style="width:90px" value="${s.mode==='usd'?s.usd:s.qty}"></label>`}<label><input id="zeros" type="checkbox" ${s.zeros?'checked':''}> ${t('zeros')}</label></div>${s.mode==='size'?`<p class="mute" style="margin:0">${t('sizeRule')}</p>`:''}</div>`;
  const row=i=>{const m=markOf(l,i),d=i.after-i.before;return `<div class="row item ${m?'done':''}"><button class="tap" data-item="${esc(i.code)}"><span class="loc ${i.loc?'':'none'}">${esc(i.loc||'?')}</span><span class="nm"><b>${esc(i.name)}</b><small>${esc([i.size,i.form,i.code].filter(Boolean).join(' · '))}${m?` · ✓ ${esc(m.who)}${m.note?' · '+esc(m.note):''}`:i.by?' · '+esc(i.by):''}</small></span><span class="num">${COUNTY.includes(l)?`<b class="dif ${d<0?'neg':'pos'}">${d>0?'+':d<0?'−':''}${fmt(Math.abs(d))}</b><small>${fmt(i.before)} → ${fmt(i.after)}</small>`:`<b class="dif">${fmt(i.after)}</b><small>${t('units2').toLowerCase()}</small>`}</span></button>${m?'':`<span class="acts">${COUNTY.includes(l)?`<button class="btn sm ok" data-mark="ok" data-code="${esc(i.code)}">${t('right')}</button>`:''}<button class="btn sm" data-mark="fixed" data-code="${esc(i.code)}">${t('fixedB')}</button></span>`}</div>`};
  const nx=LISTS.find(x=>x!==l&&!noData(x)&&openN(A,x)>0);
  const body=noData(l)?`<div class="rows"><div class="empty"><b>${t(S.beforeRows?'beforeIn':'noinv')}</b>${t(S.beforeRows?'beforeInS':'noinvS')}</div></div>`:
    (openI.length?`<div class="rows">${openI.map(row).join('')}</div>`:`<div class="rows"><div class="empty">${CHECK}${t('empty')}${nx?`<div style="margin-top:14px"><button class="btn primary" data-list="${nx}">${t('nextL')}: ${t(nx)}</button></div>`:''}</div></div>`)+
    (doneI.length?`<details class="donebox" ${S.showDone?'open':''}><summary>${t('doneN')} (${fmt(doneI.length)})</summary><div class="rows">${doneI.map(row).join('')}</div></details>`:'');
  return `<div class="split ${S.inList?'inlist':''}"><aside><h2 class="sect">${t('t_audits')}</h2><div class="rows">${side}</div></aside><section><div class="lhead"><button class="icon-btn backb" data-back aria-label="${t('back')}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${t(l)}</h2><button class="info-btn" data-info aria-label="${t('info')}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg></button><span class="grow"></span>${noData(l)?'':sizeSel}${l==='big'&&!noData(l)?`<button class="btn sm" data-lim aria-expanded="${!!S.lim}">${t('limits')}</button>`:''}</div>
  ${sized.length&&!noData(l)?`<div class="prog"><i style="width:${Math.round(100*doneI.length/sized.length)}%"></i></div><p class="mute">${fmt(doneI.length)} ${t('of')} ${fmt(sized.length)} ${t('ofDone')}. ${t('tapHint')}</p>`:''}${limits}${body}</section></div>`;
}
// Newest upload of this file today (Pacific), from the shared App checks tab.
const upToday=k=>last('upload',today_(),k,'');
function importView(){
  const card=(k,n)=>{const f=S.files[k],u=upToday(k),bad=f?.missing,w=f&&!bad?fileWarn(k,f):'';
    return `<div class="box up"><div class="uh"><span class="stepn ${u?'ok':''}">${u?CHECK:n}</span><div><b>${t(k==='before'?'loadB':'loadA')}</b><small>${t(k==='before'?'whenB':'whenA')}</small></div></div>
    ${u?`<div class="good">${t('inSheet')}: ${esc(u.note)}<br>${esc(u.value)} ${t('rows')} · ${esc(u.who)}${u.at?' · '+esc(u.at.slice(11,16)):''}</div>`:''}
    ${bad?`<div class="warn bad">${t('miss')}${esc(f.missing.join(', '))}</div>`:''}
    ${f&&!bad?`<div class="picked"><b>${esc(f.fname)}</b><br>${fmt(f.n)} ${t('rows')} · ${t('latest')} ${new Date(f.latest).toLocaleDateString('en-US')}</div>${w?`<div class="warn">${w}</div>`:''}<button class="btn primary" data-send="${k}" ${S.sending||(LIVE&&!S.importOn)?'disabled':''}>${S.sending===k?t('sending'):u?t('replace'):t('sendB')}</button>`:''}
    ${k==='before'&&!f&&S.auto?.fresh?`<button class="btn ${u?'':'primary'}" data-auto ${S.sending?'disabled':''}>${S.sending==='auto'?t('sending'):t(u?'autoAgain':'autoB')}</button><small class="cap">${t('autoS')} ${esc(S.auto.at)}</small>`:''}
    <label class="btn ${S.sending?'off':''}">${f?t('other'):t('choose')}<input type="file" accept=".csv,.xlsx,.xls,text/csv,text/comma-separated-values,text/plain,application/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" data-file="${k}"></label></div>`};
  return `<h2 class="sect">${t('t_imp')}</h2>${S.importOn||!LIVE?'':`<div class="warn">${t('impOff')}</div>`}<div class="two">${card('before',1)}${card('after',2)}</div><div class="box how"><b>${t('howT')}</b><ol>${t('how').map(x=>`<li>${x}</li>`).join('')}</ol></div>`;
}
// Keep every value exactly as in the file: long barcodes must not turn into 8.6E+11.
function fileRows(buf){
  const h=new Uint8Array(buf,0,2),excel=(h[0]===0x50&&h[1]===0x4b)||(h[0]===0xd0&&h[1]===0xcf); // else it is text: read as UTF-8 like the sheet's import
  const wb=excel?XLSX.read(buf,{cellDates:false}):XLSX.read(new TextDecoder().decode(buf),{type:'string',raw:true}),sh=wb.Sheets[wb.SheetNames[0]];
  for(const k in sh)if(k[0]!=='!'){const c=sh[k];if(c.t==='n'&&(!c.z||c.z==='General'))c.w=String(c.v)}
  return XLSX.utils.sheet_to_json(sh,{header:1,raw:false,defval:''});
}
// Plain checks against the usual mix-ups. They warn, they do not block.
function fileWarn(k,f){
  const now=day(new Date().toLocaleDateString('en-US',{timeZone:'America/Los_Angeles'}));
  if(k==='after'&&f.latest<now)return t('oldAfter');
  if(k==='after'&&!upToday('before')&&!S.beforeRows)return t('noBefore');
  if(k==='before'&&S.countDate&&day(S.countDate)===now)return t('lateBefore');
  return '';
}
async function sendAuto(){
  if(S.sending)return;S.sending='auto';render();
  try{const j=await call('importAuto',{});record('upload',today_(),'before','',fmt(j.n),t('autoN')+' '+j.at);if(!ticked('before'))record('tick',today_(),'day','before','1');
    S.sending='';await load();render()}
  catch(e){S.sending='';render();dialog(`<h2>${t('upFail')}</h2><div class="warn bad">${esc(e.message)}</div><form method="dialog" class="tools"><button class="btn">OK</button></form>`)}
}
async function send(k){
  const f=S.files[k];if(!f||S.sending)return;S.sending=k;render();
  try{if(LIVE)await call('import',{which:k,rows:f.rows});else demoImport(k,f);
    record('upload',today_(),k,'',fmt(f.n),f.fname);if(!ticked(k))record('tick',today_(),'day',k,'1');
    delete S.files[k];S.sending='';if(LIVE)await load();render()}
  catch(e){S.sending='';render();dialog(`<h2>${t('upFail')}</h2><div class="warn bad">${esc(e.message)}</div><form method="dialog" class="tools"><button class="btn">OK</button></form>`)}
}
function demoImport(k,f){S.demo={...S.demo,[k]:f};const b=S.demo.before,a=S.demo.after;S.beforeRows=1;if(b&&a){S.items=merge(b,a);S.countDate=new Date(countDay(S.items)).toLocaleDateString('en-US')}}
document.addEventListener('toggle',e=>{if(e.target.classList?.contains('donebox'))S.showDone=e.target.open},true);
function dialog(html){const d=$('dialog');d.innerHTML=html;d.showModal()}
document.addEventListener('click',e=>{
  const inUser=e.target.closest('#userBtn');if(inUser)return menu();if(!e.target.closest('#menu .info'))$('#menu').hidden=true;
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(d.view){S.view=d.view;S.inList=false;$('#scroll').scrollTop=0}
  else if(d.list){S.list=d.list;S.view='audits';S.inList=true;S.showDone=false;S.set.size='all';$('#scroll').scrollTop=0}
  else if(d.back!==undefined){S.inList=false;$('#scroll').scrollTop=0}
  else if(d.lim!==undefined)S.lim=!S.lim;
  else if(d.mode)S.set.mode=d.mode;
  else if(d.tick)record('tick',today_(),'day',d.tick,ticked(d.tick)?'':'1');
  else if(b.id==='out'){store.set('token','');S.signedOut=true;S.ready=false}
  else if(b.id==='lang'||d.lang){S.lang=d.lang||(S.lang==='en'?'es':'en');store.set('lang',S.lang)}
  else if(b.id==='syncBtn'){load();return}
  else if(b.id==='switch'){dialog(`<h2>${t('whoW')}</h2><div class="namestep">${nameList()}</div><div class="tools"><button class="btn" data-close>${t('cancel')}</button></div>`);return}
  else if(d.send){send(d.send);return}
  else if(d.auto!==undefined){if(upToday('before')||S.items.length){dialog(`<p>${t('lateBefore2')}</p><div class="tools"><button class="btn primary" data-autoyes>${t('replace')}</button><button class="btn" data-close>${t('cancel')}</button></div>`);return}sendAuto();return}
  else if(d.autoyes!==undefined){$('dialog').close();sendAuto();return}
  else if(d.info!==undefined){dialog(`<h2>${t(S.list)}</h2><p>${t('r')[S.list]}</p><form method="dialog" class="tools"><button class="btn">OK</button></form>`);return}
  else if(d.item){if(!S.who){dialog(`<h2>${t('whoW')}</h2><div class="namestep">${nameList()}</div>`);return}
    const i=[...(S.list==='inactive'?S.inactive:S.items)].find(x=>x.code===d.item),m=markOf(S.list,i);
    dialog(`<h2>${esc(i.name)}</h2><p class="mute">${esc(i.code)} · ${esc(i.size)} · ${t('countedBy')}: ${esc(i.by||'–')} ${esc(i.date)}</p><p class="qty">${fmt(i.before)} → ${fmt(i.after)}</p>
    <input id="note" style="width:100%" maxlength="200" placeholder="${t('note')}" value="${esc(m?.note||'')}"><div class="tools">${m?`<button class="btn" data-mark="" data-code="${esc(i.code)}">${t('undo')}</button>`:(COUNTY.includes(S.list)?`<button class="btn primary" data-mark="ok" data-code="${esc(i.code)}">${t('ok')}</button>`:'')+`<button class="btn" data-mark="fixed" data-code="${esc(i.code)}">${t('fixed')}</button>`}<button class="btn" data-close>${t('cancel')}</button></div>`);return}
  else if(d.mark!==undefined){
    if(Date.now()-(S.lastMark||0)<600)return; S.lastMark=Date.now(); // the next plant moves up: a double tap must not mark it
    record('mark',S.countDate,S.list,d.code,d.mark,$('dialog').open?$('#note').value:'');if($('dialog').open)$('dialog').close()}
  else if(d.close!==undefined){$('dialog').close();return}
  else return;
  render();
});
document.addEventListener('change',async e=>{
  const x=e.target;
  if(x.id==='limit')S.set[S.set.mode]=Math.max(0,+x.value||0);
  else if(x.id==='size')S.set.size=x.value;
  else if(x.id==='zeros')S.set.zeros=x.checked;
  else if(x.dataset.file){const f=x.files[0];if(!f)return;let r;
    try{r=readExport(fileRows(await f.arrayBuffer()),x.dataset.file==='after')}catch(err){r={missing:[String(err.message)]}}
    S.files[x.dataset.file]={...r,fname:f.name,rows:r.rows}}
  else return;
  render();
});
let gLang='';
function gate(){
  const signed=store.get('token','')&&!S.signedOut, pick=signed&&S.ready;
  $('#loginSub').textContent=t('tag');
  document.querySelectorAll('.langsw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang));
  $('#gbox').hidden=!!signed;$('#nameStep').hidden=!signed;$('#retry').hidden=!(signed&&!pick&&S.status==='offline');$('#retry').textContent=t('refresh');
  if(signed){$('#loginErr').textContent=!pick&&S.status==='offline'?t('noconn'):'';$('#nameStep').innerHTML=pick?`<b>${t('whoW')}</b>${nameList()}`:S.status==='offline'?'':`<b>${t('loading')}</b>`;return}
  if(!window.google||gLang===S.lang)return; // draw Google's button once per language
  gLang=S.lang;$('#gbtn').textContent='';
  google.accounts.id.initialize({client_id:CONFIG.CLIENT_ID,auto_select:false,callback:async r=>{$('#loginErr').textContent='';
    try{const j=await call('login',{idToken:r.credential});store.set('token',j.token);S.signedOut=false;S.status='';render();await load()}catch(e){$('#loginErr').textContent=e.message||t('noconn')}}});
  google.accounts.id.renderButton($('#gbtn'),{theme:'outline',size:'large',width:300,text:'signin_with',locale:S.lang});
}
async function load(){
  if(!LIVE){Object.assign(S,demoData(),{ready:true,checks:store.get('checks',[])});return render()}
  if(!store.get('token','')){S.signedOut=true;return render()}
  try{const j=await call('load',{});const mine=queue.slice();
    Object.assign(S,{items:j.items,inactive:j.inactive,names:j.names,countDate:j.countDate,importOn:j.importOn,beforeRows:j.beforeRows||0,auto:j.auto||null,checks:j.checks.concat(mine),ready:true,status:''})}
  catch(e){if(e.auth){store.set('token','');S.signedOut=true;S.ready=false}else S.status='offline'}
  if(!$('dialog').open&&!['limit','note','newname'].includes(document.activeElement?.id))render();
}
onStatus=x=>{S.status=x||'';pill(S.status)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.name){setWho(b.dataset.name)}else if(b.id==='addname'){setWho(b.parentElement.querySelector('#newname').value)}else if(b.id==='retry'){S.status='';render();load()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='newname')setWho(e.target.value)});
addEventListener('online',flush);
setInterval(()=>{if(LIVE&&S.ready&&!document.hidden&&!Object.keys(S.files).length&&!S.sending){flush();load()}},30000);
if(LIVE)render(); // show the card at once, not a blank page
load();flush();
