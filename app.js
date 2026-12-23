const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');
const T={en:{score:'Scorecard',saved:'Saved',saving:'Saving…',offline:'Offline, will retry',noinv:'No inventory imported for this count yet.',impOff:'Import is switched off until it is checked against the sheet. Import in the sheet, then refresh here.',impAsk:'This replaces the BEFORE and AFTER inventory in the sheet. Continue?',yes:'Yes, import',noteT:'End of day notes',challenge:'Problem during the count',idreq:'Plant needs ID',setup:'Item needs setup',add:'Add note',signin:'Sign in with Google',pickName:'Tap your name',refresh:'Refresh',out:'Sign out',noconn:'No connection. Try again.',h_date:'Count date',h_before:'Units before',h_after:'Units after',h_lines:'Items counted',h_hours:'Hours',h_people:'People',h_sec:'Seconds per unit',today:'Today',audits:'Audits',imp:'Import',more:'More',count:'Count of',demo:'Demo with made-up plants. Nothing is saved.',
huddle:'Morning huddle',huddleS:'Announcements, last week, who counts what',before:'Import BEFORE inventory',beforeS:'Export from the ERP before counting',a1:'Check inactive items with stock',countS:'Count in the ERP on the tablets',countT:'Count the plants',after:'Import AFTER inventory',afterS:'Export from the ERP when counting is done',clear:'Clear the audits',close:'End of day',closeS:'Feedback, ID requests, clean up, lock doors',
units:'Units',b:'Before',a:'After',change:'Change',open:'Open',done:'Done',all:'All',left:'to check',
inactive:'Inactive with stock',notcounted:'Not counted',big:'Big differences',noloc:'No location',locked:'Locked items',top20:'Top changes (20+)',zeroed:'Zeroed out',
needs:'Needs the ERP items list. Connected in the next step.',empty:'Nothing here. This one is clear.',who:'Who are you?',pick:'Choose your name first.',
ok:'Recounted, it is right',fixed:'Fixed in the ERP',undo:'Open again',note:'Note (optional)',cancel:'Cancel',countedBy:'Last changed by',
dollars:'Cost $',units2:'Units',limit:'Limit',zeros:'Include items that went to or from 0',size:'Size',allSizes:'All sizes',
choose:'Choose file',loadB:'BEFORE file',loadA:'AFTER file',rows:'items read',latest:'latest change',miss:'This file is missing columns: ',same:'Both files are identical. Did you pick the same file twice?',order:'The AFTER file is older than the BEFORE file. Check you did not swap them.',use:'Run audits on these files',need:'Load both files. Excel or CSV export from the ERP.',
info:'What is on this list',showing:'Showing',of:'of',next:'Coming next',nextS:'Scorecard, calendar and team, labor hours, hardgoods, feedback with photos.',
r:{inactive:'Items marked inactive in the ERP that still have stock. Goal: 0.',notcounted:'Plants with stock that nobody changed on the count date. Hardgoods are left out. Goal: 0.',big:'Changed on the count date, with a change at or above your limit. Cost = units changed x ALC30. Hardgoods are left out.',noloc:'Plants with stock and no location. Goal: 0.',locked:'Items with Locked Status = Yes in the AFTER file. Goal: 0.',top20:'The 20 largest unit changes, showing only 20 or more. Sale plant msalpla is left out.',zeroed:'Had stock before, 0 after.'}},
es:{score:'Scorecard',saved:'Guardado',saving:'Guardando…',offline:'Sin conexión, se reintentará',noinv:'Todavía no hay inventario importado para este conteo.',impOff:'La importación está apagada hasta compararla con la hoja. Importa en la hoja y después actualiza aquí.',impAsk:'Esto reemplaza el inventario de ANTES y DESPUÉS en la hoja. ¿Continuar?',yes:'Sí, importar',noteT:'Notas del final del día',challenge:'Problema durante el conteo',idreq:'Planta por identificar',setup:'Artículo por dar de alta',add:'Agregar nota',signin:'Entrar con Google',pickName:'Toca tu nombre',refresh:'Actualizar',out:'Cerrar sesión',noconn:'Sin conexión. Intenta otra vez.',h_date:'Fecha del conteo',h_before:'Unidades antes',h_after:'Unidades después',h_lines:'Artículos contados',h_hours:'Horas',h_people:'Personas',h_sec:'Segundos por unidad',today:'Hoy',audits:'Auditorías',imp:'Importar',more:'Más',count:'Conteo del',demo:'Demostración con plantas inventadas. No se guarda nada.',
huddle:'Junta de la mañana',huddleS:'Anuncios, la semana pasada, quién cuenta qué',before:'Importar inventario de ANTES',beforeS:'Exportar del ERP antes de contar',a1:'Revisar artículos inactivos con existencia',countS:'Contar en el ERP con las tabletas',countT:'Contar las plantas',after:'Importar inventario de DESPUÉS',afterS:'Exportar del ERP al terminar de contar',clear:'Resolver las auditorías',close:'Fin del día',closeS:'Comentarios, plantas por identificar, limpiar, cerrar puertas',
units:'Unidades',b:'Antes',a:'Después',change:'Cambio',open:'Pendientes',done:'Listos',all:'Todos',left:'por revisar',
inactive:'Inactivos con existencia',notcounted:'Sin contar',big:'Diferencias grandes',noloc:'Sin ubicación',locked:'Artículos bloqueados',top20:'Cambios mayores (20+)',zeroed:'Quedaron en cero',
needs:'Necesita la lista de artículos del ERP. Se conecta en el siguiente paso.',empty:'No hay nada. Esta lista está limpia.',who:'¿Quién eres?',pick:'Primero elige tu nombre.',
ok:'Recontado, está bien',fixed:'Corregido en el ERP',undo:'Volver a abrir',note:'Nota (opcional)',cancel:'Cancelar',countedBy:'Último cambio por',
dollars:'Costo $',units2:'Unidades',limit:'Límite',zeros:'Incluir los que pasaron a 0 o salieron de 0',size:'Tamaño',allSizes:'Todos los tamaños',
choose:'Elegir archivo',loadB:'Archivo de ANTES',loadA:'Archivo de DESPUÉS',rows:'artículos leídos',latest:'último cambio',miss:'A este archivo le faltan columnas: ',same:'Los dos archivos son iguales. ¿Elegiste el mismo dos veces?',order:'El archivo de DESPUÉS es más antiguo que el de ANTES. Revisa que no estén al revés.',use:'Hacer las auditorías con estos archivos',need:'Carga los dos archivos. Exportación del ERP en Excel o CSV.',
info:'Qué hay en esta lista',showing:'Mostrando',of:'de',next:'Lo que sigue',nextS:'Scorecard, calendario y equipo, horas de trabajo, hardgoods, comentarios con fotos.',
r:{inactive:'Artículos inactivos en el ERP que todavía tienen existencia. Meta: 0.',notcounted:'Plantas con existencia que nadie cambió en la fecha del conteo. Sin hardgoods. Meta: 0.',big:'Cambiados en la fecha del conteo, con un cambio igual o mayor que tu límite. Costo = unidades x ALC30. Sin hardgoods.',noloc:'Plantas con existencia y sin ubicación. Meta: 0.',locked:'Artículos con Locked Status = Yes en el archivo de DESPUÉS. Meta: 0.',top20:'Los 20 cambios más grandes en unidades, solo de 20 o más. Sin la planta de oferta msalpla.',zeroed:'Tenían existencia antes, 0 después.'}}};
const LISTS=['inactive','notcounted','big','noloc','locked','top20','zeroed'];
let S={lang:store.get('lang','en'),view:'today',list:'big',filter:'open',who:store.get('who',''),items:[],inactive:[],checks:[],history:[],names:[],countDate:'',importOn:false,
  set:{mode:'usd',usd:50,qty:10,zeros:false,size:'all',top:20},files:{},status:'',ready:false,signedOut:false};
const today_=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());
const t=k=>T[S.lang][k];
// Latest entry wins. Marks belong to a count date, ticks to today (Pacific).
const last=(type,day,list,code)=>{for(let n=S.checks.length-1;n>=0;n--){const c=S.checks[n];if(c.type===type&&c.day===day&&c.list===list&&c.code===code)return c.value?c:null}return null};
const markOf=(l,i)=>last('mark',S.countDate,l,i.code);
const ticked=id=>!!last('tick',today_(),'day',id);
function record(type,day,list,code,value,note){const op={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),type,day,list,code,value,note:note||'',who:S.who};S.checks.push(op);if(!LIVE)store.set('checks',S.checks);push(op)}
const listOf=(A,l)=>l==='inactive'?S.inactive:A[l];
const openN=(A,l)=>listOf(A,l).filter(i=>!markOf(l,i)).length;
const badge=n=>n===null?'<span class="badge na">–</span>':`<span class="badge ${n?'':'ok'}">${n?fmt(n):'✓'}</span>`;
const dateTxt=()=>!countDay(S.items)?'–':new Date(countDay(S.items)).toLocaleDateString(S.lang==='es'?'es-US':'en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function render(){
  if(LIVE&&(S.signedOut||!S.who||!S.ready)) return gate();
  $('nav').hidden=$('.tabs').hidden=false;$('#who').hidden=false;$('#st').hidden=!LIVE;
  const A=audits(S.items,S.set), total=LISTS.reduce((s,l)=>s+(openN(A,l)||0),0);
  document.documentElement.lang=S.lang;
  $('#title').textContent='Count Cycle · '+t('count')+' '+dateTxt();
  $('#demo').textContent=t('demo');$('#demo').hidden=LIVE;
  $('#st').textContent=t(S.status||'saved');$('#st').className='status '+(S.status==='offline'?'bad':'');
  $('#lang').textContent=S.lang==='en'?'Español':'English';
  $('#who').innerHTML=`<option value="">${t('who')}</option>`+[...new Set([...S.names,S.who].filter(Boolean))].map(n=>`<option ${n===S.who?'selected':''}>${n}</option>`).join('');
  const nb=['today','audits','imp','score','more'].map(v=>`<button data-view="${v}" class="${S.view===v?'on':''}"><span>${t(v==='imp'?'imp':v)}</span>${v==='audits'?badge(total):''}</button>`).join('');
  $('nav').innerHTML=nb;$('.tabs').innerHTML=nb;
  $('main').innerHTML=({today,audits:auditView,imp:importView,score,more})[S.view](A);
}
function cards(A){return '<div class="grid">'+LISTS.map(l=>{const n=openN(A,l);return `<button class="card" data-list="${l}"><span class="big">${fmt(n)}</span>${t(l)} ${n===0?'<span class="badge ok">✓</span>':''}<div class="sub">${n?t('left'):''}</div></button>`}).join('')+'</div>'}
function today(A){
  const u=k=>S.items.reduce((s,i)=>s+i[k],0), d=u('after')-u('before');
  const steps=[['huddle','huddle','huddleS'],['before','before','beforeS'],['a1','a1',''],['count','countT','countS'],['after','after','afterS'],['audit','clear',''],['close','close','closeS']];
  return `<h1>${t('today')}</h1>`+steps.map(([id,h,s],n)=>`<div class="step ${ticked(id)?'done':''}"><button class="dot" data-tick="${id}" aria-label="${t('done')}">${ticked(id)?'✓':n+1}</button><div class="t"><b>${t(h)}</b><div class="sub">${s?t(s):''}</div></div>${id==='before'||id==='after'?`<button data-view="imp">${t('imp')}</button>`:''}${id==='audit'?`<button class="main" data-view="audits">${t('audits')}</button>`:''}</div>`).join('')+
  `<h2>${t('units')}</h2><div class="grid">${[['b',fmt(u('before'))],['a',fmt(u('after'))],['change',(d>0?'+':'')+fmt(d)]].map(([k,v])=>`<div class="card"><span class="big">${v}</span>${t(k)}</div>`).join('')}</div><h2>${t('audits')}</h2>`+cards(A);
}
function auditView(A){
  const l=S.list, all=listOf(A,l), shown=all.filter(i=>S.filter==='all'||(S.filter==='done')===!!markOf(l,i));
  const chips=LISTS.map(x=>`<button data-list="${x}" class="${x===l?'on':''}">${t(x)} ${badge(openN(A,x))}</button>`).join('');
  const s=S.set, sizes=[...new Set(S.items.map(i=>i.size))].filter(Boolean).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  const settings=l!=='big'?'':`<div class="tools"><button data-mode="usd" class="${s.mode==='usd'?'on':''}">${t('dollars')}</button><button data-mode="qty" class="${s.mode==='qty'?'on':''}">${t('units2')}</button>
  <label>${t('limit')} <input id="limit" type="number" min="0" inputmode="numeric" style="width:90px" value="${s.mode==='usd'?s.usd:s.qty}"></label>
  <label>${t('size')} <select id="size"><option value="all">${t('allSizes')}</option>${sizes.map(z=>`<option ${z===s.size?'selected':''}>${esc(z)}</option>`).join('')}</select></label>
  <label><input id="zeros" type="checkbox" style="min-height:22px;width:22px" ${s.zeros?'checked':''}> ${t('zeros')}</label></div>`;
  const rows=shown.map(i=>{const m=markOf(l,i),d=i.after-i.before;return `<button class="row ${m?'done':''}" data-item="${esc(i.code)}"><span class="loc ${i.loc?'':'none'}">${esc(i.loc||'?')}</span><span class="t"><b>${esc(i.name)}</b><span class="sub">${esc([i.size,i.form,i.code,i.by].filter(Boolean).join(' · '))}${m?' · ✓ '+esc(m.who):''}</span></span><span class="num"><b>${fmt(i.before)} → ${fmt(i.after)}</b><span class="sub">${d>0?'+':''}${fmt(d)} · $${fmt(Math.round(Math.abs(d*i.cost)))}</span></span></button>`}).join('');
  return `<div class="head"><h1>${t(l)}</h1><button class="info" data-info aria-label="${t('info')}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg></button></div>
  <div class="tools">${chips}</div>${settings}<div class="tools">${['open','done','all'].map(f=>`<button data-filter="${f}" class="${S.filter===f?'on':''}">${t(f)}</button>`).join('')}<span class="mute">${t('showing')} ${shown.length} ${t('of')} ${all.length}</span></div>`+
  (rows||`<div class="good">${!S.items.length&&l!=='inactive'?t('noinv'):all.length?'✓':t('empty')}</div>`);
}
function importView(){
  const f=S.files, box=k=>`<div class="card"><b>${t(k==='b'?'loadB':'loadA')}</b><div class="tools"><input type="file" accept=".csv,.xlsx,.xls" data-file="${k}" aria-label="${t('choose')}"></div>${f[k]?f[k].missing?`<div class="warn">${t('miss')}${esc(f[k].missing.join(', '))}</div>`:`<div class="good">✓ ${esc(f[k].fname)}<br>${fmt(f[k].n)} ${t('rows')} · ${t('latest')} ${new Date(f[k].latest).toLocaleDateString('en-US')}</div>`:''}</div>`;
  const ready=f.b?.map&&f.a?.map, same=ready&&JSON.stringify(f.a.map)===JSON.stringify(f.b.map), swapped=ready&&f.a.latest<f.b.latest;
  return `<h1>${t('imp')}</h1><p class="mute">${t('need')}</p>${S.importOn?'':`<div class="warn">${t('impOff')}</div>`}<div class="grid">${box('b')}${box('a')}</div>${same?`<div class="warn">${t('same')}</div>`:''}${swapped?`<div class="warn">${t('order')}</div>`:''}<div class="tools"><button class="main" id="run" ${ready&&!same&&!swapped&&S.importOn?'':'disabled style="opacity:.4"'}>${t('use')}</button></div>`;
}
function score(){
  const h=['date','before','after','lines','hours','people','sec'];
  return `<h1>${t('score')}</h1><div class="scroll"><table><tr>${h.map(k=>`<th>${t('h_'+k)}</th>`).join('')}</tr>${S.history.map(r=>`<tr>${h.map(k=>`<td>${esc(r[k])}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
function more(){
  const notes=S.checks.filter(c=>c.type==='note').slice(-30).reverse();
  return `<h1>${t('more')}</h1><h2>${t('noteT')}</h2><div class="tools"><select id="kind">${['challenge','idreq','setup'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select></div><textarea id="text" maxlength="500"></textarea><div class="tools"><button class="main" id="addnote">${t('add')}</button></div>${notes.map(n=>`<div class="step"><div class="t"><b>${esc(n.value)}</b><div class="sub">${t(n.list)} · ${esc(n.who)} · ${esc(n.day)}</div></div></div>`).join('')}`;
}
function dialog(html){const d=$('dialog');d.innerHTML=html;d.showModal()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(d.view){S.view=d.view;scrollTo(0,0)}
  else if(d.list){S.list=d.list;S.view='audits';S.filter='open';scrollTo(0,0)}
  else if(d.filter)S.filter=d.filter;
  else if(d.mode)S.set.mode=d.mode;
  else if(d.tick)record('tick',today_(),'day',d.tick,ticked(d.tick)?'':'1');
  else if(b.id==='addnote'){const v=$('#text').value.trim();if(!v)return;record('note',today_(),$('#kind').value,'',v)}
  else if(b.id==='out'){store.set('token','');S.signedOut=true;S.ready=false}
  else if(b.id==='lang'){S.lang=S.lang==='en'?'es':'en';store.set('lang',S.lang)}
  else if(b.id==='run'){
    if(!LIVE){S.items=merge(S.files.b,S.files.a);S.countDate=new Date(countDay(S.items)).toLocaleDateString('en-US');S.view='today'}
    else{dialog(`<p>${t('impAsk')}</p><div class="tools"><button class="main" id="doimport">${t('yes')}</button><button data-close>${t('cancel')}</button></div>`);return}}
  else if(b.id==='doimport'){b.disabled=true;b.textContent=t('saving');
    call('import',{before:S.files.b.rows,after:S.files.a.rows}).then(()=>{$('dialog').close();S.files={};S.view='today';return load()}).catch(e=>dialog(`<div class="warn">${esc(e.message)}</div><form method="dialog"><button>OK</button></form>`));return}
  else if(d.info!==undefined){dialog(`<h2>${t(S.list)}</h2><p>${t('r')[S.list]}</p><form method="dialog"><button>OK</button></form>`);return}
  else if(d.item){if(!S.who){dialog(`<p>${t('pick')}</p><form method="dialog"><button>OK</button></form>`);return}
    const i=[...(S.list==='inactive'?S.inactive:S.items)].find(x=>x.code===d.item),m=markOf(S.list,i);
    dialog(`<h2>${esc(i.name)}</h2><p class="mute">${esc(i.code)} · ${esc(i.size)} · ${t('countedBy')}: ${esc(i.by||'–')} ${esc(i.date)}</p><p class="big">${fmt(i.before)} → ${fmt(i.after)}</p>
    <input id="note" style="width:100%" maxlength="200" placeholder="${t('note')}" value="${esc(m?.note||'')}"><div class="tools">${m?`<button data-mark="" data-code="${esc(i.code)}">${t('undo')}</button>`:`<button class="main" data-mark="ok" data-code="${esc(i.code)}">${t('ok')}</button><button data-mark="fixed" data-code="${esc(i.code)}">${t('fixed')}</button>`}<button data-close>${t('cancel')}</button></div>`);return}
  else if(d.mark!==undefined){record('mark',S.countDate,S.list,d.code,d.mark,$('#note').value);$('dialog').close()}
  else if(d.close!==undefined){$('dialog').close();return}
  else return;
  render();
});
document.addEventListener('change',async e=>{
  const x=e.target;
  if(x.id==='who'){S.who=x.value;store.set('who',S.who)}
  else if(x.id==='limit')S.set[S.set.mode]=Math.max(0,+x.value||0);
  else if(x.id==='size')S.set.size=x.value;
  else if(x.id==='zeros')S.set.zeros=x.checked;
  else if(x.dataset.file){const f=x.files[0];if(!f)return;let r;
    try{const wb=XLSX.read(await f.arrayBuffer(),{raw:false,cellDates:false});r=readExport(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,defval:''}),x.dataset.file==='a')}catch(err){r={missing:[String(err.message)]}}
    S.files[x.dataset.file]={...r,fname:f.name,rows:r.rows}}
  else return;
  render();
});
function gate(){
  $('nav').hidden=$('.tabs').hidden=true;$('#who').hidden=$('#st').hidden=$('#demo').hidden=true;$('#title').textContent='Count Cycle';
  $('#lang').textContent=S.lang==='en'?'Español':'English';
  const signed=store.get('token','')&&!S.signedOut;
  $('main').innerHTML=`<div class="gate">${!signed?`<h1>${t('signin')}</h1><div id="gbtn"></div>`:!S.ready?`<h1>…</h1>${S.status==='offline'?`<p>${t('noconn')}</p><button id="retry">${t('refresh')}</button>`:''}`:`<h1>${t('pickName')}</h1>${S.names.map(n=>`<button data-name="${esc(n)}">${esc(n)}</button>`).join('')}`}</div>`;
  if(!signed&&window.google){google.accounts.id.initialize({client_id:CONFIG.CLIENT_ID,callback:async r=>{try{const j=await call('login',{idToken:r.credential});store.set('token',j.token);S.signedOut=false;await load()}catch(e){dialog(`<div class="warn">${esc(e.message)}</div><form method="dialog"><button>OK</button></form>`)}}});google.accounts.id.renderButton($('#gbtn'),{theme:'outline',size:'large',width:320})}
}
async function load(){
  if(!LIVE){Object.assign(S,demoData(),{ready:true,checks:store.get('checks',[])});return render()}
  if(!store.get('token','')){S.signedOut=true;return render()}
  try{const j=await call('load',{});const mine=queue.slice();
    Object.assign(S,{items:j.items,inactive:j.inactive,history:j.history,names:j.names,countDate:j.countDate,importOn:j.importOn,checks:j.checks.concat(mine),ready:true,status:''})}
  catch(e){if(e.auth){store.set('token','');S.signedOut=true;S.ready=false}else S.status='offline'}
  if(!$('dialog').open&&!['text','limit','note'].includes(document.activeElement?.id))render();
}
onStatus=x=>{S.status=x||'';const e=$('#st');if(e){e.textContent=t(S.status||'saved');e.className='status '+(x==='offline'?'bad':'')}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.name){S.who=b.dataset.name;store.set('who',S.who);render()}else if(b.id==='retry')load()});
addEventListener('online',flush);
setInterval(()=>{if(LIVE&&S.ready&&!document.hidden&&!S.files.a&&!S.files.b){flush();load()}},30000);
load();flush();
