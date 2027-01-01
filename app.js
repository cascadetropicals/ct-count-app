const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');
const T={en:{leftN:'left',clear_:'Clear',back:'Back',limits:'Limits',doneN:'Done',tapHint:'Tick the box when it is done. Tap the plant to add a note.',doneB:'Done',noLoc:'No location',ofDone:'done',nextL:'Next list',d:{inactive:'Inactive in the ERP, but has stock',notcounted:'Has stock, not touched on count day',big:'Count changed a lot',noloc:'Has stock, but no location',locked:'Still locked in the ERP',top20:'Biggest changes, count a second time',zeroed:'Had stock before, now 0'},open_:'Open',manager:'Manager',myList:'My recounts',leftToDo:'plants to check',otherS:'other',noSizes:'no sizes',teamStep:'Who counts what',todayQ:'Who is counting today?',todayS:'Enter everyone who counts today, yourself too, and give each person their sizes. Each person then sees only their own plants to recount.',lastTime:'Last time',samePeople:'Same people today',pickPeople:'Enter the names',changePeople:'Change the names',youS:'you',shareS:'Tap the sizes for each person. A size can have more than one person.',errNone:'has no size yet. Choose one, or remove this person.',errOpen:'Nobody has these sizes yet:',mineB:'My recounts',askMgr:'Your name is not here? Ask the manager to add you.',changeB:'Change',change:'Change',teamS:'They tap their name after signing in and see only their own sizes.',person:'Person',addP:'Add person',remove:'Remove',saveB:'Save',errEmpty:'Please fill in every name, or remove the empty one.',errSame:'Two people have the same name.',tag:'Count day for the Cascade Tropicals team',whoW:'Who is counting?',newName:'Type your name',cont:'Continue',noinvS:'The sheet clears the inventory every Friday. The lists show again after the next upload.',switchU:'Switch user',langN:'Español',loading:'Loading…',signing:'Signing in…',updating:'Updating…',t_today:'Checklist',t_audits:'Recounts',toCheck:'plants to check',upB:'Upload',saved:'Saved',saving:'Saving…',offline:'Offline, will retry',noinv:'No inventory uploaded for this count yet.',impOff:'Upload is not switched on yet. Keep pasting into the sheet, then tap refresh here.',signin:'Sign in with Google',pickName:'Tap your name',refresh:'Refresh',out:'Sign out',noconn:'No connection. Try again.',today:'Today',audits:'Audits',imp:'Import',count:'Count of',demo:'Demo with made-up plants. Nothing is saved.',
huddle:'Morning huddle',huddleS:'Announcements, last week, who counts what',before:'Upload inventory before counting',a1:'Check inactive items with stock',countS:'Count in the ERP on the tablets',toCountN:'plants to count',notYet:'not counted yet',allC:'All counted',asOf:'Upload of',lastUps:'Last uploads',kindB:'Before counting',kindA:'After counting',autoW:'Automatic',countT:'Count the plants',after:'Upload inventory after counting',afterS:'Export from the ERP when counting is done',clear:'Recount and correct',close:'End of day',closeS:'Feedback, ID requests, clean up, lock doors',
units:'Units',b:'Before',a:'After',change:'Change',open:'Open',done:'Done',all:'All',left:'to check',
inactive:'Inactive with stock',notcounted:'Not counted',big:'Big differences',noloc:'No location',locked:'Locked items',top20:'Top changes (20+)',zeroed:'Zeroed out',
needs:'Needs the ERP items list. Connected in the next step.',empty:'Nothing here. This one is clear.',who:'Who are you?',pick:'Choose your name first.',
ok:'Recounted, it is right',undo:'Open again',note:'Note (optional)',cancel:'Cancel',countedBy:'Last changed by',
bySize:'By size',sizeRule:'Up to 4in: 10 units · 5 to 7in: 6 units · Any size: $50 or more',dollars:'Cost $',units2:'Units',limit:'Limit',zeros:'Include items that went to or from 0',size:'Size',allSizes:'All sizes',
choose:'Choose file',loadedA:'Loaded automatically',loadedP:'Uploaded',justNow:'just now',erpFrom:'ERP inventory from',bySheet:'Imported in the sheet',noneLeft:'Nothing left',afterWait:'First upload the inventory before counting',afterFirst:'Shows after counting, when the inventory is uploaded',whyNone:'Not loaded yet',whyEarly:'Loads by itself when the app is opened after 4 AM.',whyToday:'The ERP file already has changes from today, so it was not loaded. Choose a file from before the count.',staleB:'Not from today',whyOld:'Last night’s ERP file did not arrive. Please choose a file.',whyErr:'Could not load by itself. Please choose a file.',whyCount:'Kept on purpose: a count was done, but the inventory after counting is not uploaded yet.',fixT:'Something wrong? Replace it',tooOld:'This file is too old. It was downloaded',getNew:'Please download a new one from the ERP (not older than 15 minutes).',sendB:'Upload',autoB:'Use last night’s ERP inventory',autoAgain:'Load last night’s ERP inventory again',autoS:'One tap, no file needed. ERP file from',lateBefore2:'This replaces the inventory before counting that is already in the sheet. Continue?',sending:'Uploading…',replace:'Upload again and replace',other:'Choose another file',upFail:'Not uploaded',oldAfter:'The newest change in this file is not from today. Is it really the file from after counting?',noBefore:'Upload the inventory before counting first, or every plant shows as a big difference.',beforeIn:'The inventory before counting is in.',beforeInS:'The lists show after you upload the inventory after counting.',howT:'How to do it',teamT:'Team',small:'2in–4in',big6:'5in+, HB, other',newAfter:'Upload the new inventory',again_:'Upload again',againS:'After recounting and fixing in the ERP, upload the inventory again. Repeat until all lists are clear.',uploadNr:'upload no.',fxT:'ticked, not checked yet',fxS:'Upload the new inventory from the ERP. The app then checks them.',stillS:'Was done, but the new inventory still shows it',how:['Check that everyone has saved their counts in the ERP.','In the ERP, open Actual Inventory and download it as CSV.','Come back here and tap the green button. The file is in Downloads (Android) or Files, Downloads (iPhone, iPad).','Tap <b>Upload</b>. The file must not be older than 15 minutes.'],rows:'items',latest:'latest change',fileAt:'File from',miss:'This file is missing columns: ',
info:'What is on this list',showing:'Showing',of:'of',
r:{inactive:'Items marked inactive in the ERP that still have stock. Goal: 0.',notcounted:'Plants with stock that nobody changed on the count date. Hardgoods are left out. Goal: 0.',big:'Changed on the count date, with a change at or above the limit. By size: up to 4in 10 units, 5 to 7in 6 units, and any size from $50. You can switch to one limit for all sizes. Cost = units changed x ALC30. Hardgoods are left out.',noloc:'Plants with stock and no location. Goal: 0.',locked:'Items with Locked Status = Yes in the inventory after counting. Goal: 0.',top20:'The 20 largest unit changes, showing only 20 or more. Sale plant msalpla is left out.',zeroed:'Had stock before, 0 after.'}},
es:{leftN:'pendientes',clear_:'Listo',back:'Atrás',limits:'Límites',doneN:'Listos',tapHint:'Marca la casilla cuando esté listo. Toca la planta para agregar una nota.',doneB:'Listo',noLoc:'Sin ubicación',ofDone:'listos',nextL:'Siguiente lista',d:{inactive:'Inactivo en el ERP, pero con existencia',notcounted:'Con existencia, sin tocar el día del conteo',big:'El conteo cambió mucho',noloc:'Con existencia, pero sin ubicación',locked:'Sigue bloqueado en el ERP',top20:'Cambios más grandes, contar otra vez',zeroed:'Tenía existencia antes, ahora 0'},open_:'Abrir',manager:'Encargado',myList:'Mis recuentos',leftToDo:'plantas por revisar',otherS:'otros',noSizes:'sin tamaños',teamStep:'Quién cuenta qué',todayQ:'¿Quién cuenta hoy?',todayS:'Escribe a todos los que cuentan hoy, a ti también, y dale sus tamaños a cada persona. Después cada persona ve solo sus plantas por recontar.',lastTime:'La última vez',samePeople:'Hoy las mismas personas',pickPeople:'Escribir los nombres',changePeople:'Cambiar los nombres',youS:'tú',shareS:'Toca los tamaños de cada persona. Un tamaño puede tener más de una persona.',errNone:'todavía no tiene tamaño. Elige uno o quita a esta persona.',errOpen:'Nadie tiene todavía estos tamaños:',mineB:'Mis recuentos',askMgr:'¿No está tu nombre? Pide al encargado que te agregue.',changeB:'Cambiar',change:'Cambiar',teamS:'Tocan su nombre al entrar y ven solo sus tamaños.',person:'Persona',addP:'Agregar persona',remove:'Quitar',saveB:'Guardar',errEmpty:'Escribe todos los nombres o quita el vacío.',errSame:'Dos personas tienen el mismo nombre.',tag:'Día de conteo del equipo de Cascade Tropicals',whoW:'¿Quién cuenta?',newName:'Escribe tu nombre',cont:'Continuar',noinvS:'La hoja borra el inventario cada viernes. Las listas vuelven a salir después de subir el próximo.',switchU:'Cambiar de usuario',langN:'English',loading:'Cargando…',signing:'Entrando…',updating:'Actualizando…',t_today:'Lista del día',t_audits:'Recuentos',toCheck:'plantas por revisar',upB:'Subir',saved:'Guardado',saving:'Guardando…',offline:'Sin conexión, se reintentará',noinv:'Todavía no hay inventario subido para este conteo.',impOff:'Subir archivos todavía no está activado. Sigue pegando en la hoja y después toca actualizar aquí.',signin:'Entrar con Google',pickName:'Toca tu nombre',refresh:'Actualizar',out:'Cerrar sesión',noconn:'Sin conexión. Intenta otra vez.',today:'Hoy',audits:'Auditorías',imp:'Importar',count:'Conteo del',demo:'Demostración con plantas inventadas. No se guarda nada.',
huddle:'Junta de la mañana',huddleS:'Anuncios, la semana pasada, quién cuenta qué',before:'Subir inventario antes de contar',a1:'Revisar artículos inactivos con existencia',countS:'Contar en el ERP con las tabletas',toCountN:'plantas por contar',notYet:'todavía sin contar',allC:'Todo contado',asOf:'Subida de',lastUps:'Últimas subidas',kindB:'Antes de contar',kindA:'Después de contar',autoW:'Automático',countT:'Contar las plantas',after:'Subir inventario después de contar',afterS:'Exportar del ERP al terminar de contar',clear:'Recontar y corregir',close:'Fin del día',closeS:'Comentarios, plantas por identificar, limpiar, cerrar puertas',
units:'Unidades',b:'Antes',a:'Después',change:'Cambio',open:'Pendientes',done:'Listos',all:'Todos',left:'por revisar',
inactive:'Inactivos con existencia',notcounted:'Sin contar',big:'Diferencias grandes',noloc:'Sin ubicación',locked:'Artículos bloqueados',top20:'Cambios mayores (20+)',zeroed:'Quedaron en cero',
needs:'Necesita la lista de artículos del ERP. Se conecta en el siguiente paso.',empty:'No hay nada. Esta lista está limpia.',who:'¿Quién eres?',pick:'Primero elige tu nombre.',
ok:'Recontado, está bien',undo:'Volver a abrir',note:'Nota (opcional)',cancel:'Cancelar',countedBy:'Último cambio por',
bySize:'Por tamaño',sizeRule:'Hasta 4in: 10 unidades · 5 a 7in: 6 unidades · Cualquier tamaño: $50 o más',dollars:'Costo $',units2:'Unidades',limit:'Límite',zeros:'Incluir los que pasaron a 0 o salieron de 0',size:'Tamaño',allSizes:'Todos los tamaños',
choose:'Elegir archivo',loadedA:'Cargado automáticamente',loadedP:'Subido',justNow:'ahora mismo',erpFrom:'Inventario del ERP del',bySheet:'Importado en la hoja',noneLeft:'Nada pendiente',afterWait:'Primero sube el inventario antes de contar',afterFirst:'Sale después de contar, cuando el inventario está subido',whyNone:'Todavía no está cargado',whyEarly:'Se carga solo al abrir la app después de las 4 AM.',whyToday:'El archivo del ERP ya tiene cambios de hoy, por eso no se cargó. Elige un archivo de antes del conteo.',staleB:'No es de hoy',whyOld:'El archivo del ERP de anoche no llegó. Elige un archivo.',whyErr:'No se pudo cargar solo. Elige un archivo.',whyCount:'Se conserva a propósito: ya se contó, pero falta subir el inventario después de contar.',fixT:'¿Algo está mal? Reemplazar',tooOld:'Este archivo es muy viejo. Se descargó',getNew:'Descarga uno nuevo del ERP (máximo 15 minutos).',sendB:'Subir',autoB:'Usar el inventario del ERP de anoche',autoAgain:'Cargar otra vez el inventario de anoche',autoS:'Un toque, sin archivo. Archivo del ERP del',lateBefore2:'Esto reemplaza el inventario antes de contar que ya está en la hoja. ¿Continuar?',sending:'Subiendo…',replace:'Subir otra vez y reemplazar',other:'Elegir otro archivo',upFail:'No se subió',oldAfter:'El último cambio en este archivo no es de hoy. ¿Seguro que es el archivo de después de contar?',noBefore:'Sube primero el inventario antes de contar, o todas las plantas salen como diferencia grande.',beforeIn:'El inventario antes de contar ya está.',beforeInS:'Las listas salen cuando subas el inventario después de contar.',howT:'Cómo se hace',teamT:'Equipo',small:'2in–4in',big6:'5in+, HB, otros',newAfter:'Subir el nuevo inventario',again_:'Subir otra vez',againS:'Después de recontar y corregir en el ERP, sube el inventario otra vez. Repite hasta que todas las listas estén listas.',uploadNr:'subida n.º',fxT:'marcados, sin revisar',fxS:'Sube el nuevo inventario del ERP. La app los revisa.',stillS:'Estaba listo, pero el nuevo inventario todavía lo muestra',how:['Revisa que todos guardaron sus conteos en el ERP.','En el ERP, abre Actual Inventory y descárgalo como CSV.','Regresa aquí y toca el botón verde. El archivo está en Descargas (Android) o en Archivos, Descargas (iPhone, iPad).','Toca <b>Subir</b>. El archivo no puede tener más de 15 minutos.'],rows:'artículos',latest:'último cambio',fileAt:'Archivo del',miss:'A este archivo le faltan columnas: ',
info:'Qué hay en esta lista',showing:'Mostrando',of:'de',
r:{inactive:'Artículos inactivos en el ERP que todavía tienen existencia. Meta: 0.',notcounted:'Plantas con existencia que nadie cambió en la fecha del conteo. Sin hardgoods. Meta: 0.',big:'Cambiados en la fecha del conteo, con un cambio igual o mayor que el límite. Por tamaño: hasta 4in 10 unidades, 5 a 7in 6 unidades, y cualquier tamaño desde $50. Puedes usar un solo límite para todos los tamaños. Costo = unidades x ALC30. Sin hardgoods.',noloc:'Plantas con existencia y sin ubicación. Meta: 0.',locked:'Artículos con Locked Status = Yes en el inventario después de contar. Meta: 0.',top20:'Los 20 cambios más grandes en unidades, solo de 20 o más. Sin la planta de oferta msalpla.',zeroed:'Tenían existencia antes, 0 después.'}}};
const LISTS=['inactive','notcounted','big','noloc','locked','top20','zeroed'];
let S={lang:store.get('lang','en'),view:'today',list:'inactive',inList:false,lim:false,showDone:false,who:store.get('who',''),items:[],inactive:[],checks:[],countDate:'',importOn:false,beforeRows:0,toCount:0,auto:null,morning:'',fix:'',team:store.get('team','all'),role:store.get('role','mgr'),mgrOpen:false,draft:null,sending:'',demo:{},
  set:{mode:'size',usd:50,qty:10,zeros:false,size:'all',top:20},files:{},status:'',ready:false,signedOut:false};
const today_=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());
const t=k=>T[S.lang][k];
// Latest entry wins. Marks belong to a count date, ticks to today (Pacific).
const last=(type,day,list,code)=>{for(let n=S.checks.length-1;n>=0;n--){const c=S.checks[n];if(c.type===type&&c.day===day&&c.list===list&&c.code===code)return c.value?c:null}return null};
/* One tick per plant: done. AFTER is uploaded several times on count day.
   - Lists about the count (big differences, top 20, zeroed): recounted once is enough, the tick stays.
   - Lists about something wrong in the ERP (no location, locked, not counted): if the plant is still in the list after a new AFTER, it opens again. */
const COUNTY=['big','top20','zeroed'];
const markRaw=(l,i)=>{for(let n=S.checks.length-1;n>=0;n--){const c=S.checks[n];if(c.type==='mark'&&c.day===S.countDate&&c.list===l&&c.code===i.code)return c.value?{c,n}:null}return null};
let upMemo=[-1,-1];
const lastAfter=()=>{const L=S.checks.length;if(upMemo[0]!==L||upMemo[2]!==S.checks){let n=L-1;while(n>=0&&!(S.checks[n].type==='upload'&&S.checks[n].list==='after'))n--;upMemo=[L,n,S.checks]}return upMemo[1]};
function markState(l,i){const m=markRaw(l,i);if(!m)return {};
  if(l==='inactive'||m.n>lastAfter())return {done:m.c};
  return COUNTY.includes(l)?{done:m.c}:{again:1}}
const markOf=(l,i)=>markState(l,i).done||null;
/* Who counts (and recounts) which sizes. The manager confirms it every count day; the names of last time are suggested.
   Stored as one readable row in App checks: 'Cesly (manager)=2in,3in|Angie=4in,5in|Maria=4in,6in,7in+,other'. A size can have several people. Managers are in the list like everyone else.
   Until it is set, the split of the two old checklist sheets is used: 2in-4in / everything else. */
const BUCKETS=['2in','3in','4in','5in','6in','7in+','other'];
const bucket=size=>{const m=/^(\d+(?:\.\d+)?)\s*in$/i.exec(String(size).trim()),n=m?+m[1]:0;return n>=7?'7in+':BUCKETS.includes(n+'in')?n+'in':'other'};
let peopleMemo=[null,-1,[]];
function people(){
  if(peopleMemo[0]===S.checks&&peopleMemo[1]===S.checks.length)return peopleMemo[2];
  let v='';for(let n=S.checks.length-1;n>=0;n--)if(S.checks[n].type==='team'){v=S.checks[n].value;break}
  const out=v?v.split('|').map(x=>{const [n,b]=x.split('='),name=n.replace(/ \(manager\)$/,'');return {name,mgr:n!==name,sizes:(b||'').split(',').filter(Boolean)}}).filter(x=>x.name):[];
  peopleMemo=[S.checks,S.checks.length,out];return out;
}
const MAX_PEOPLE=8; // with names of 16 letters this always fits the 500 letters the backend keeps
const teamDay=()=>{for(let n=S.checks.length-1;n>=0;n--)if(S.checks[n].type==='team')return S.checks[n].day===today_();return false};
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
const meIn=()=>people().find(x=>same(x.name,S.who));
const saveTeam=ps=>record('team',today_(),'assign','',ps.map(x=>x.name+(x.mgr?' (manager)':'')+'='+BUCKETS.filter(b=>x.sizes.includes(b)).join(',')).join('|'));
const isEmp=()=>S.role==='emp'&&people().some(x=>x.name===S.who);
const teams=()=>people().length?['all',...people().map(x=>x.name)]:['all','small','big6'];
const teamKey=()=>isEmp()?S.who:teams().includes(S.team)?S.team:'all';
const teamName=k=>k==='all'?t('allSizes'):k==='small'||k==='big6'?t(k):esc(k);
const inTeam=(i,k)=>{if(k==='all')return true;const x=people().find(y=>y.name===k);return x?x.sizes.includes(bucket(i.size)):(k==='small')===['2in','3in','4in'].includes(i.size)};
const sizesText=x=>x.sizes.length?x.sizes.map(b=>b==='other'?t('otherS'):b).join(', '):t('noSizes');
const openTeam=(A,l,k)=>listOf(A,l).filter(i=>inTeam(i,k)&&!markOf(l,i)).length;
// A plant can be in several lists; for 'plants to check' it counts once.
const plantsIn=(A,k,open)=>new Set(LISTS.flatMap(l=>listOf(A,l).filter(i=>inTeam(i,k)&&!(open&&markOf(l,i))).map(i=>i.code))).size;
const sumTeam=(A,k)=>plantsIn(A,k,true);
const ticked=id=>!!last('tick',today_(),'day',id);
function record(type,day,list,code,value,note){const op={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),type,day,list,code,value,note:note||'',who:S.who};S.checks.push(op);if(!LIVE)store.set('checks',S.checks);push(op)}
const listOf=(A,l)=>l==='inactive'?S.inactive:A[l];
const openN=(A,l)=>listOf(A,l).filter(i=>!markOf(l,i)).length;
const noData=l=>!S.items.length&&l!=='inactive';
const badge=n=>n===null?'<span class="badge na">–</span>':`<span class="badge ${n?'':'ok'}">${n?fmt(n):'✓'}</span>`;
const LOCK='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const CHECK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const ICON={today:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a3 2 0 0 1 6 0M8.5 13l2.5 2.5 4.5-5"/>',audits:'<path d="M7 4v16M3.5 7.5L7 4l3.5 3.5M17 20V4M13.500 16.500L17 20l3.500-3.500"/>'};
const dateTxt=()=>!countDay(S.items)?'–':new Date(countDay(S.items)).toLocaleDateString(S.lang==='es'?'es-US':'en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function render(){
  document.documentElement.lang=S.lang;
  if(S.ready&&S.role==='emp'&&S.who&&!isEmp()){S.who='';store.set('who','')} // the manager changed the names: choose again
  const locked=LIVE&&(S.signedOut||!S.who||!S.ready);
  $('#app').hidden=locked;$('#login').hidden=!locked;
  if(locked){$('#menu').hidden=true;return gate()}
  $('#nameStep').innerHTML='';
  const A=audits(S.items,{...S.set,size:'all'}), total=sumTeam(A,teamKey());
  $('#whoami').textContent=[isEmp()?S.who:'',S.items.length?t('count')+' '+dateTxt():isEmp()?'':S.who].filter(Boolean).join(' · ');
  $('#demo').textContent=t('demo');$('#demo').hidden=LIVE;
  $('#st').hidden=!LIVE;pill(S.status);
  $('#syncBtn').setAttribute('aria-label',t('refresh'));$('#syncBtn').hidden=!LIVE;
  $('#userInit').textContent=S.who?S.who[0].toUpperCase():'?';$('#userBtn').setAttribute('aria-label',S.who||t('whoW'));
  const emp=isEmp();if(emp)S.view='audits';$('#tabs').hidden=emp;
  $('#tabs').innerHTML=['today','audits'].map(v=>`<button class="tab" data-view="${v}" ${S.view===v?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[v]}</svg><span>${t('t_'+v)}</span>${v==='audits'&&total?`<b class="cnt">${total>99?'99+':total}</b>`:''}</button>`).join('');
  $('main').className=S.view==='audits'?'wide':'';
  $('main').innerHTML=({today,audits:auditView})[S.view](A);
}
function pill(x){$('#stText').textContent=t(x||'saved');$('#st').className='pill '+(x||'')}
function menu(){
  const m=$('#menu');if(!m.hidden){m.hidden=true;return}
  m.innerHTML=`<div class="info">${esc(S.who||t('whoW'))}</div><button id="switch">${t('switchU')}</button><button id="lang">${t('langN')}</button><button id="fbBtn">${ft('fb')}</button>${LIVE?`<button id="out">${t('out')}</button>`:''}`;m.hidden=false;
}
// Everyone types their own name. No names of other people are suggested.
const nameBox=()=>`<input id="newname" maxlength="30" autocomplete="off" autocapitalize="words" placeholder="${t('newName')}" aria-label="${t('newName')}"><button class="btn primary" id="addname">${t('cont')}</button>`;
// Names set by the manager. The manager is one of them; only a list without a manager (older ones) still offers 'Manager', which opens the name box. Without names everyone types a name, as before.
const chooser=()=>{const ps=people();return !ps.length?nameBox():S.mgrOpen?nameBox()+`<button class="btn" data-mgr="">${t('back')}</button>`:ps.map(x=>`<button class="btn big" ${x.mgr?'data-boss':'data-emp'}="${esc(x.name)}">${esc(x.name)}${x.mgr?`<small>${t('manager')}</small>`:''}</button>`).join('')+`<p class="mute">${t('askMgr')}</p>`+(ps.some(x=>x.mgr)?'':`<button class="btn quiet" data-mgr="1">${t('manager')}</button>`)};
function setRole(role,n){if(role!==S.role||role==='emp'){S.inList=false;S.set.size='all';S.view=role==='emp'?'audits':'today'}S.role=role;store.set('role',role);S.mgrOpen=false;setWho(n)}
function setWho(n){n=n.trim().replace(/\s+/g,' ');if(!n)return;if(S.role!=='emp')n=n[0].toUpperCase()+n.slice(1);S.who=n;store.set('who',n);if($('dialog').open)$('dialog').close();render()}
const peopleText=()=>people().map(x=>`${esc(x.name)}: ${sizesText(x)}`).join('<br>');
// The first thing a manager sees until the names for today are confirmed
function askPeople(){const ps=people(),ok=ps.length&&meIn()&&ps.every(x=>x.sizes.length);
  return `<div class="ask" id="s-ask"><h2>${t('todayQ')}</h2><p>${t('todayS')}</p>${ps.length?`<p class="lastp"><b>${t('lastTime')}</b><br>${peopleText()}</p>`:''}<div class="tools">${ok?`<button class="btn primary" data-teamsame>${t('samePeople')}</button><button class="btn" data-teamedit>${t('changePeople')}</button>`:`<button class="btn primary" data-teamedit>${t(ps.length?'changePeople':'pickPeople')}</button>`}</div></div>`}
function today(A){
  const total=sumTeam(A,'all'),u=k=>S.items.reduce((s,i)=>s+i[k],0), d=u('after')-u('before');
  const auto={team:true,before:inSheet('before')&&!staleB(),after:inSheet('after'),a1:S.ready&&!openN(A,'inactive'),audit:S.items.length>0&&!total};
  const isDone=id=>id in auto?auto[id]:ticked(id);
  // Uploads and lists tick themselves from what is really in the sheet; only the people steps are tapped.
  const info=id=>id==='team'?`<small class="${auto.team?'okt':''}">${peopleText()}</small>`:id==='before'||id==='after'?`<small class="${auto[id]?'okt':id==='before'&&hour_()>=4?'badt':''}">${auto[id]?stateText(id):id==='before'?(staleB()?`${t('staleB')}: ${when(lastUp('before').at)}<br>`:'')+t(whyB()):t(inSheet('before')?'afterS':'afterWait')}</small>`:id==='a1'?`<small>${auto.a1?t('noneLeft'):fmt(openN(A,'inactive'))+' '+t('leftN')}</small>`:id==='audit'?`<small>${!S.items.length?t('afterFirst'):auto.audit?t('noneLeft'):fmt(total)+' '+t('toCheck')+teams().slice(1).map(k=>' · '+teamName(k)+': '+fmt(sumTeam(A,k))).join('')}</small>`:'';
  const act=id=>id==='team'?`<button class="btn sm" data-teamedit>${t('changeB')}</button>`:id==='audit'&&S.items.length&&meIn()?`<button class="btn sm" data-mine>${t('mineB')}: ${fmt(sumTeam(A,meIn().name))}</button>`:(id==='before'&&!auto.before||id==='after'&&inSheet('before'))&&!S.files[id]?fileBtn(id,'sm '+(id==='after'?'ok':''),t(id==='after'&&auto.after?'again_':'upB')):id==='a1'&&!auto.a1?`<button class="btn sm" data-list="inactive">${t('open_')}</button>`:'';
  const steps=[['huddle','huddle','huddleS'],['team','teamStep',''],['before','before','beforeS'],['a1','a1',''],['count','countT','countS'],['after','after','afterS'],['audit','clear',''],['close','close','closeS']].filter(([id])=>id==='team'?teamDay():id!=='a1'||!S.ready||S.inactive.length); // nothing inactive with stock: no step for it
  return `<h2 class="sect">${t('t_today')}</h2>${S.importOn||!LIVE?'':`<div class="warn">${t('impOff')}</div>`}${teamDay()?'':askPeople()}<div class="rows">`+steps.map(([id,h,s])=>{const dn=isDone(id),self=id in auto,sub=stepBelow(id),lists=id==='audit'&&S.items.length?`<div class="inlists">${LISTS.filter(l=>l!=='inactive'||S.inactive.length).map(l=>`<button class="row" data-list="${l}"><span class="nm"><b>${t(l)}</b></span>${badge(openN(A,l))}</button>`).join('')}</div>`:'';return `<div class="step" id="s-${id}"><div class="row ${dn&&!self?'done':''}">${self?`<span class="cbx auto ${dn?'on':''}" role="img" aria-label="${t(dn?'doneN':'open')}"><i>${dn?CHECK:''}</i></span>`:`<button class="cbx" role="checkbox" aria-checked="${dn}" data-tick="${id}" aria-label="${t(h)}"><i>${dn?CHECK:''}</i></button>`}<div class="nm"><b>${t(h)}</b>${self?info(id):id==='count'?countInfo(A)+`<small>${t(s)}</small>`:s?`<small>${t(s)}</small>`:''}</div>${act(id)}</div>${sub?`<div class="sub">${sub}</div>`:''}${lists}</div>`}).join('')+
  `</div>`+(S.items.length?`<h2 class="sect">${t('units')}</h2><div class="stats">${[['b',fmt(u('before'))],['a',fmt(u('after'))],['change',(d>0?'+':'')+fmt(d)]].map(([k,v])=>`<div><b>${v}</b>${t(k)}</div>`).join('')}</div>`:'');
}
// Lists about the count itself get two answers; the others are only "fixed in the ERP".
function auditView(A){
  const emp=isEmp(),l=S.list,s=S.set,all=listOf(A,l).filter(i=>inTeam(i,teamKey())),sized=all.filter(i=>s.size==='all'||i.size===s.size),openI=sized.filter(i=>!markOf(l,i)),doneI=sized.filter(i=>markOf(l,i));
  const side=LISTS.map((x,n)=>{const c=noData(x)?null:openTeam(A,x,teamKey());return `<button class="row aud" data-list="${x}" ${x===l?'aria-current="true"':''}><span class="stepn ${c===0?'ok':''}">${c===0?CHECK:n<6?n+1:'+'}</span><span class="nm"><b>${t(x)}</b><small>${t('d')[x]}</small></span><span class="left ${c?'':'zero'}">${c===null?'–':c?`<b>${fmt(c)}</b> ${t('leftN')}`:t('clear_')}</span></button>`}).join('');
  const sizes=[...new Set(all.map(i=>i.size))].filter(Boolean).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  const sizeSel=sizes.length>1||s.size!=='all'?`<select id="size" aria-label="${t('size')}"><option value="all">${t('allSizes')}</option>${[...new Set([...sizes,...(s.size==='all'?[]:[s.size])])].map(z=>`<option ${z===s.size?'selected':''}>${esc(z)}</option>`).join('')}</select>`:'';
  const limits=l!=='big'||!S.lim?'':`<div class="box lim"><div class="tools" style="margin:0">${[['size','bySize'],['usd','dollars'],['qty','units2']].map(([m,k])=>`<button class="chip" data-mode="${m}" aria-pressed="${s.mode===m}">${t(k)}</button>`).join('')}${s.mode==='size'?'':`<label>${t('limit')} <input id="limit" type="number" min="0" inputmode="numeric" style="width:90px" value="${s.mode==='usd'?s.usd:s.qty}"></label>`}<label><input id="zeros" type="checkbox" ${s.zeros?'checked':''}> ${t('zeros')}</label></div>${s.mode==='size'?`<p class="mute" style="margin:0">${t('sizeRule')}</p>`:''}</div>`;
  const row=i=>{const ms=markState(l,i),m=ms.done,d=i.after-i.before,extra=[i.form,i.code,m?m.who:emp?'':i.by].filter(Boolean).join(' · ');return `<div class="row item ${m?'done':''}"><button class="cbx" role="checkbox" aria-checked="${!!m}" aria-label="${t('doneB')}: ${esc(i.name)}" data-mark="${m?'':'done'}" data-code="${esc(i.code)}"><i>${m?CHECK:''}</i></button><button class="tap" data-item="${esc(i.code)}"><span class="nm"><b>${i.size?`<span class="sz">${esc(i.size)}</span> `:''}${esc(i.name)}</b><small><span class="loc ${i.loc?'':'none'}">${esc(i.loc||t('noLoc'))}</span>${esc(extra)}</small>${m?.note?`<small>${esc(m.note)}</small>`:''}${ms.again?`<small class="badt">${t('stillS')}</small>`:''}</span><span class="num">${COUNTY.includes(l)?`<b class="dif ${d<0?'neg':'pos'}">${d>0?'+':d<0?'−':''}${fmt(Math.abs(d))}</b><small>${fmt(i.before)} → ${fmt(i.after)}</small>`:`<b class="dif">${fmt(i.after)}</b><small>${t('units2').toLowerCase()}</small>`}</span></button></div>`};
  const me=emp&&people().find(x=>x.name===S.who),mine=emp?plantsIn(A,S.who):0,open=emp?sumTeam(A,S.who):0;
  const teamSel=emp?`<div class="mine"><b>${S.items.length?fmt(open):'–'}</b><span>${t('leftToDo')}<small>${fmt(mine-open)} ${t('ofDone')} · ${sizesText(me)}</small></span></div>`:`<div class="team ${teams().length>4?'many':''}" role="group" aria-label="${t('teamT')}">${teams().map(k=>`<button data-team="${esc(k)}" aria-pressed="${teamKey()===k}">${teamName(k)}</button>`).join('')}</div>`;
  const fx=S.items.length?S.checks.slice(lastAfter()+1).filter((c,n,a)=>c.type==='mark'&&c.day===S.countDate&&c.list!=='inactive'&&!COUNTY.includes(c.list)&&c.value&&(teamKey()==='all'||S.items.some(i=>i.code===c.code&&inTeam(i,teamKey())))&&!a.slice(n+1).some(x=>x.type==='mark'&&x.list===c.list&&x.code===c.code)).length:0;
  const again=fx&&!emp?`<div class="warn" style="margin-top:12px"><b>${fmt(fx)} ${t('fxT')}</b><br>${t('fxS')}<br><button class="btn sm ok" style="margin-top:10px" data-view="today" data-to="after">${t('newAfter')}</button></div>`:'';
  const nx=LISTS.find(x=>x!==l&&!noData(x)&&openTeam(A,x,teamKey())>0);
  const body=noData(l)?`<div class="rows"><div class="empty"><b>${t(S.beforeRows?'beforeIn':'noinv')}</b>${t(S.beforeRows?'beforeInS':'noinvS')}</div></div>`:
    (openI.length?`<div class="rows">${openI.map(row).join('')}</div>`:`<div class="rows"><div class="empty">${CHECK}${t('empty')}${nx?`<div style="margin-top:14px"><button class="btn primary" data-list="${nx}">${t('nextL')}: ${t(nx)}</button></div>`:''}</div></div>`)+
    (doneI.length?`<details class="donebox" ${S.showDone?'open':''}><summary>${t('doneN')} (${fmt(doneI.length)})</summary><div class="rows">${doneI.map(row).join('')}</div></details>`:'');
  return `<div class="split ${S.inList?'inlist':''}"><aside><h2 class="sect">${t(emp?'myList':'t_audits')}</h2>${teamSel}<div class="rows">${side}</div>${again}</aside><section><div class="lhead"><button class="icon-btn backb" data-back aria-label="${t('back')}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${t(l)}</h2><button class="info-btn" data-info aria-label="${t('info')}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg></button><span class="grow"></span>${noData(l)?'':sizeSel}${l==='big'&&!noData(l)&&!emp?`<button class="btn sm" data-lim aria-expanded="${!!S.lim}">${t('limits')}</button>`:''}</div>
  ${sized.length&&!noData(l)?`<div class="prog"><i style="width:${Math.round(100*doneI.length/sized.length)}%"></i></div><p class="mute">${fmt(doneI.length)} ${t('of')} ${fmt(sized.length)} ${t('ofDone')}. ${t('tapHint')}</p>`:''}${limits}${body}</section></div>`;
}
// Newest upload of this file today (Pacific), from the shared App checks tab.
const upToday=k=>last('upload',today_(),k,'');
const lastUp=k=>{for(let n=S.checks.length-1;n>=0;n--){const c=S.checks[n];if(c.type==='upload'&&c.list===k)return c}return null};
const inSheet=k=>k==='before'?S.beforeRows>0:S.items.length>0;
const when=at=>{const m=/^(\d+)-(\d+)-(\d+) (\d+):(\d+)/.exec(at||'');if(!m)return '';return `${+m[2]}/${+m[3]}/${m[1]} ${(+m[4]+11)%12+1}:${m[5]} ${+m[4]<12?'AM':'PM'}`};
// 'Loaded automatically 12/27/2026 4:12 AM' + which ERP file + how many items
function stateText(k){const u=lastUp(k);if(!u)return t('bySheet');const nr=k==='after'?S.checks.filter(c=>c.type==='upload'&&c.list==='after'&&c.day===u.day).length:0;const a=u.who==='Automatic',f=/from (\d+\/\d+\/\d+ .+)$/.exec(u.note);
  return `${t(a?'loadedA':'loadedP')} ${when(u.at)||t('justNow')}${a?'':' · '+esc(u.who)}<br>${!f?esc(u.note):/^Automatic ERP file/.test(u.note)?t('erpFrom')+' '+esc(f[1]):`${esc(u.note.slice(0,f.index))}<br>${t('fileAt')} ${esc(f[1])}`} · ${esc(u.value)} ${t('rows')}${nr>1?` · ${t('uploadNr')} ${nr}`:''}`}
const whyB=()=>S.morning==='old'?'whyOld':S.morning==='today'?'whyToday':S.morning==='error'?'whyErr':hour_()<4?'whyEarly':'whyNone';
// An old BEFORE must never look finished. Fine is: loaded today, AFTER is in (count is running or done), or kept on purpose for an open count.
const staleB=()=>inSheet('before')&&!S.items.length&&S.morning!=='count'&&!!lastUp('before')&&lastUp('before').day!==today_();
const fileBtn=(k,cls,label)=>`<label class="btn ${cls} ${S.sending?'off':''}">${label}<input type="file" accept=".csv,.xlsx,.xls,text/csv,text/comma-separated-values,text/plain,application/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" data-file="${k}"></label>`;
// The chosen file with its time, warnings and the button that sends it
function chosen(k){const f=S.files[k];if(!f)return '';const bad=f.missing,stop=bad?'':fileStop(k,f),w=bad||stop?'':fileWarn(k,f);
  return (bad?`<div class="warn bad">${t('miss')}${esc(bad.join(', '))}</div>`:`<div class="picked"><b>${esc(f.fname)}</b><br><b>${t('fileAt')} ${esc(f.when)}</b><br>${fmt(f.n)} ${t('rows')} · ${t('latest')} ${f.newest}</div>${w?`<div class="warn">${w}</div>`:''}${stop?`<div class="warn bad">${stop}</div>`:`<button class="btn primary" data-send="${k}" ${S.sending||(LIVE&&!S.importOn)?'disabled':''}>${S.sending===k?t('sending'):inSheet(k)&&k==='before'?t('replace'):t('sendB')}</button>`}`)+fileBtn(k,'',t('other'))}
// How many plants still need counting. The app knows it from the inventories: before the count all plants with stock, afterwards from the newest upload.
function countInfo(A){
  if(S.items.length){const n=openN(A,'notcounted'),u=lastUp('after'),w=u?` · ${t('asOf')} ${when(u.at)||t('justNow')}`:'';return `<small class="${n?'badt':'okt'}">${n?`${fmt(n)} ${t('notYet')}`:t('allC')}${w}</small>`}
  return S.toCount&&inSheet('before')&&!staleB()?`<small class="cnt2">${fmt(S.toCount)} ${t('toCountN')}</small>`:'';
}
// The newest 5 uploads, before and after counting, from the App checks tab
function uploadList(){
  const L=S.checks.filter(c=>c.type==='upload').slice(-5).reverse();if(!L.length)return '';
  return `<details class="fix ups" data-fix="ups" ${S.fix==='ups'?'open':''}><summary>${t('lastUps')}</summary><div class="uplist">${L.map(u=>{const f=/ ?from (\d+\/\d+\/\d+ .+)$/.exec(u.note),auto=u.who==='Automatic',name=/^Automatic ERP file/.test(u.note)?'':f?u.note.slice(0,f.index):u.note;
    return `<div><b>${when(u.at)||t('justNow')}</b><span class="kind ${u.list}">${t(u.list==='before'?'kindB':'kindA')}</span><small>${[auto?t('autoW'):esc(u.who),esc(u.value)+' '+t('rows'),esc(name)].filter(Boolean).join(' · ')}${f?`<br>${t(name?'fileAt':'erpFrom')} ${esc(f[1])}`:''}</small></div>`}).join('')}</div></details>`;
}
// What stands below the two inventory steps of the checklist
function stepBelow(id){
  if(id==='before'){const auto=!S.files.before&&S.auto?.fresh&&S.morning!=='today'?`<button class="btn ${inSheet('before')?'':'primary'}" data-auto ${S.sending?'disabled':''}>${S.sending==='auto'?t('sending'):t(inSheet('before')?'autoAgain':'autoB')}</button><small class="cap">${t('autoS')} ${esc(S.auto.at)}</small>`:'';
    if(!inSheet('before')||staleB())return chosen('before')||auto; // the row itself has the Upload button
    return (S.morning==='count'?`<div class="warn">${t('whyCount')}</div>`:'')+(locked()?'':`<details class="fix" data-fix="before" ${S.fix==='before'||S.files.before?'open':''}><summary>${t('fixT')}</summary>${chosen('before')||auto+fileBtn('before','',t('choose'))}</details>`)}
  if(id==='after'&&inSheet('before'))return chosen('after')||uploadList()+`<details class="fix how" data-fix="how" ${S.fix==='how'?'open':''}><summary>${t('howT')}</summary>${inSheet('after')?`<p class="mute">${t('againS')}</p>`:''}<ol>${t('how').map(x=>`<li>${x}</li>`).join('')}</ol></details>`;
  return ''}
// Date and time in Pacific, never the clock setting of the phone: '12/30/2026 11:50 PM'
const pTime=ms=>new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'numeric',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(ms)).replace(',','').replace(/\u202f/g,' ');
// The ERP's own export time, if the file has one: '12/30/2026 23:00:04' -> '12/30/2026 11:00 PM'
const stampText=x=>{const m=/^(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+)/.exec(x);return m?`${+m[1]}/${+m[2]}/${m[3]} ${(+m[4]+11)%12+1}:${m[5]} ${+m[4]<12?'AM':'PM'}`:x};
// Keep every value exactly as in the file: long barcodes must not turn into 8.6E+11.
function fileRows(buf){
  const h=new Uint8Array(buf,0,2),excel=(h[0]===0x50&&h[1]===0x4b)||(h[0]===0xd0&&h[1]===0xcf); // else it is text: read as UTF-8 like the sheet's import
  const wb=excel?XLSX.read(buf,{cellDates:false}):XLSX.read(new TextDecoder().decode(buf),{type:'string',raw:true}),sh=wb.Sheets[wb.SheetNames[0]];
  for(const k in sh)if(k[0]!=='!'){const c=sh[k];if(c.t==='n'&&(!c.z||c.z==='General'))c.w=String(c.v)}
  return XLSX.utils.sheet_to_json(sh,{header:1,raw:false,defval:''});
}
// Plain checks against the usual mix-ups. They warn, they do not block.
const MAX_AGE=15, ageMin=f=>Math.max(0,(Date.now()-f.at)/6e4);
// BEFORE cannot be changed any more: today's BEFORE is in and it is 7:00 Pacific or later (counts start at 7), the count is ticked, or AFTER is in.
const hour_=()=>+new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'2-digit',hourCycle:'h23'}).format(new Date());
const locked=()=>S.items.length>0||ticked('count')||(S.beforeRows>0&&lastUp('before')?.day===today_()&&hour_()>=7);
// These stop the upload. The server checks the same rules.
function fileStop(k,f){
  if(k==='after'){
    if(!inSheet('before'))return t('noBefore');
    const a=ageMin(f);if(a>MAX_AGE)return `${t('tooOld')} ${pTime(f.at)}. ${t('getNew')}`;
  }
  return '';
}
// This only warns.
function fileWarn(k,f){
  const now=day(new Date().toLocaleDateString('en-US',{timeZone:'America/Los_Angeles'}));
  return k==='after'&&f.latest<now?t('oldAfter'):'';
}
async function sendAuto(){
  if(S.sending)return;S.sending='auto';render();
  try{const j=await call('importAuto',{});record('upload',today_(),'before','',fmt(j.n),'Automatic ERP file from '+j.at);
    S.sending='';await load();render()}
  catch(e){S.sending='';render();dialog(`<h2>${t('upFail')}</h2><div class="warn bad">${esc(e.message)}</div><form method="dialog" class="tools"><button class="btn">OK</button></form>`)}
}
async function send(k){
  const f=S.files[k];if(!f||S.sending)return;S.sending=k;render();
  try{if(LIVE)await call('import',{which:k,rows:f.rows,ageMin:ageMin(f)});else demoImport(k,f);
    record('upload',today_(),k,'',fmt(f.n),`${f.fname} from ${f.when}`);
    delete S.files[k];S.sending='';if(LIVE)await load();render()}
  catch(e){S.sending='';render();dialog(`<h2>${t('upFail')}</h2><div class="warn bad">${esc(e.message)}</div><form method="dialog" class="tools"><button class="btn">OK</button></form>`)}
}
function demoImport(k,f){S.demo={...S.demo,[k]:f};const b=S.demo.before,a=S.demo.after;S.beforeRows=1;if(b&&a){S.items=merge(b,a);S.countDate=new Date(countDay(S.items)).toLocaleDateString('en-US')}}
document.addEventListener('toggle',e=>{if(e.target.classList?.contains('donebox'))S.showDone=e.target.open;if(e.target.dataset?.fix&&e.target.isConnected)S.fix=e.target.open?e.target.dataset.fix:''},true);
function teamDialog(){
  const d=S.draft,el=$('dialog'),y=el.open?el.scrollTop:0;if(el.open)el.close();
  dialog(`<h2>${t('todayQ')}</h2><p>${t('shareS')} ${t('teamS')}</p><div class="pps">${d.map((x,k)=>`<div class="pp"><div class="pn"><input data-pname="${k}" maxlength="16" autocomplete="off" autocapitalize="words" value="${esc(x.name)}" placeholder="${t('person')} ${k+1}" aria-label="${t('person')} ${k+1}">${x.mgr?`<span class="kind after">${t('manager')}${same(x.name,S.who)?`, ${t('youS')}`:''}</span>`:''}${d.length>1?`<button class="icon-btn" data-pdel="${k}" aria-label="${t('remove')} ${esc(x.name)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`:''}</div>
    <div class="szs" role="group" aria-label="${t('size')}">${BUCKETS.map(b=>`<button data-own="${b}:${k}" aria-pressed="${x.sizes.includes(b)}">${b==='other'?t('otherS'):b}</button>`).join('')}</div></div>`).join('')}</div>
  ${d.length<MAX_PEOPLE?`<button class="btn addp" data-padd>+ ${t('addP')}</button>`:''}<div class="stick"><p class="err" id="teamErr" role="alert"></p><div class="tools"><button class="btn primary" data-teamsave>${t('saveB')}</button><button class="btn" data-close>${t('cancel')}</button></div></div>`);
  el.scrollTop=y;
}
function teamAction(d){
  let w=S.draft;
  if(d.teamsame!==undefined){if(Date.now()-(S.lastMark||0)<600)return;S.lastMark=Date.now();saveTeam(people().map(x=>({...x,mgr:x.mgr||same(x.name,S.who)})));render();return}
  if(d.teamedit!==undefined){
    w=S.draft=people().map(x=>({...x,sizes:[...x.sizes],mgr:x.mgr||same(x.name,S.who)}));
    if(!w.length)w.push({name:S.who,mgr:true,sizes:[]},{name:'',mgr:false,sizes:[]});
    else if(!teamDay()&&!meIn()&&w.length<MAX_PEOPLE)w.unshift({name:S.who,mgr:true,sizes:[]}); // the manager counts too
  }
  else if(d.padd!==undefined){w.push({name:'',mgr:false,sizes:[]});teamDialog();const f=document.querySelector(`[data-pname="${w.length-1}"]`);f.scrollIntoView({block:'center'});f.focus();return}
  else if(d.pdel!==undefined)w.splice(+d.pdel,1);
  else if(d.own){const [b,k]=d.own.split(':'),x=w[k],on=x.sizes.includes(b);x.sizes=on?x.sizes.filter(y=>y!==b):[...x.sizes,b];document.querySelector(`[data-own="${d.own}"]`).setAttribute('aria-pressed',!on);$('#teamErr').textContent='';return}
  else if(d.teamsave!==undefined){
    const ps=w.map(x=>({...x,name:x.name.replace(/[=|,<>()]/g,' ').trim().replace(/\s+/g,' ')})).filter(x=>x.name||x.sizes.length).map(x=>({...x,name:x.name&&x.name[0].toUpperCase()+x.name.slice(1)}));
    const none=ps.find(x=>x.name&&!x.sizes.length),free=BUCKETS.filter(b=>!ps.some(x=>x.sizes.includes(b)));
    const err=!ps.length||ps.some(x=>!x.name)?t('errEmpty'):new Set(ps.map(x=>x.name.toLowerCase())).size<ps.length?t('errSame'):none?none.name+' '+t('errNone'):free.length?t('errOpen')+' '+free.map(b=>b==='other'?t('otherS'):b).join(', '):'';
    if(err){$('#teamErr').textContent=err;return}
    $('dialog').close();saveTeam(ps);render();return}
  else return;
  teamDialog();
}
document.addEventListener('input',e=>{const k=e.target.dataset?.pname;if(k!==undefined){S.draft[k].name=e.target.value;$('#teamErr').textContent=''}});
function dialog(html){const d=$('dialog');d.innerHTML=html;d.showModal();d.scrollTop=0}
document.addEventListener('click',e=>{
  const inUser=e.target.closest('#userBtn');if(inUser)return menu();if(!e.target.closest('#menu .info'))$('#menu').hidden=true;
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(['teamedit','teamsame','padd','pdel','own','teamsave'].some(k=>d[k]!==undefined))return teamAction(d);
  if(d.view){S.view=d.view;S.inList=false;$('#scroll').scrollTop=0;if(d.to){render();$('#s-'+d.to)?.scrollIntoView({block:'center'});return}}
  else if(d.list){S.list=d.list;S.view='audits';S.inList=true;S.showDone=false;S.set.size='all';$('#scroll').scrollTop=0}
  else if(d.mine!==undefined){S.team=meIn().name;store.set('team',S.team);S.set.size='all';S.view='audits';S.inList=false;$('#scroll').scrollTop=0}
  else if(d.team){S.team=d.team;store.set('team',d.team);S.set.size='all'}
  else if(d.back!==undefined){S.inList=false;$('#scroll').scrollTop=0}
  else if(d.lim!==undefined)S.lim=!S.lim;
  else if(d.mode)S.set.mode=d.mode;
  else if(d.tick)record('tick',today_(),'day',d.tick,ticked(d.tick)?'':'1');
  else if(b.id==='out'){store.set('token','');store.set('data',null);S.who='';store.set('who','');S.role='mgr';store.set('role','mgr');S.mgrOpen=false;S.signedOut=true;S.ready=false}
  else if(b.id==='lang'||d.lang){S.lang=d.lang||(S.lang==='en'?'es':'en');store.set('lang',S.lang)}
  else if(b.id==='syncBtn'){load();return}
  else if(b.id==='switch'){S.mgrOpen=false;dialog(`<h2>${t('whoW')}</h2><div class="namestep" data-choose>${chooser()}</div><div class="tools"><button class="btn" data-close>${t('cancel')}</button></div>`);return}
  else if(d.send){send(d.send);return}
  else if(d.auto!==undefined){if(locked()){render();return}if(upToday('before')||S.items.length){dialog(`<p>${t('lateBefore2')}</p><div class="tools"><button class="btn primary" data-autoyes>${t('replace')}</button><button class="btn" data-close>${t('cancel')}</button></div>`);return}sendAuto();return}
  else if(d.autoyes!==undefined){$('dialog').close();sendAuto();return}
  else if(d.info!==undefined){dialog(`<h2>${t(S.list)}</h2><p>${t('r')[S.list]}</p><form method="dialog" class="tools"><button class="btn">OK</button></form>`);return}
  else if(d.item){if(!S.who){dialog(`<h2>${t('whoW')}</h2><div class="namestep" data-choose>${chooser()}</div>`);return}
    const i=[...(S.list==='inactive'?S.inactive:S.items)].find(x=>x.code===d.item),m=markOf(S.list,i);
    dialog(`<h2>${esc(i.name)}</h2><p class="mute">${esc(i.code)} · ${esc(i.size)} · ${t('countedBy')}: ${esc(i.by||'–')} ${esc(i.date)}</p><p class="qty">${fmt(i.before)} → ${fmt(i.after)}</p>
    <input id="note" style="width:100%" maxlength="200" placeholder="${t('note')}" value="${esc(m?.note||'')}"><div class="tools">${m?`<button class="btn" data-mark="" data-code="${esc(i.code)}">${t('undo')}</button>`:`<button class="btn primary" data-mark="done" data-code="${esc(i.code)}">${t('doneB')}</button>`}<button class="btn" data-close>${t('cancel')}</button></div>`);return}
  else if(d.mark!==undefined){
    if(Date.now()-(S.lastMark||0)<600)return; S.lastMark=Date.now(); // the next plant moves up: a double tap must not mark it
    {const it=[...(S.list==='inactive'?S.inactive:S.items)].find(x=>x.code===d.code);record('mark',S.countDate,S.list,d.code,d.mark?d.mark+' '+it.after:'',$('dialog').open?$('#note').value:'')}if($('dialog').open)$('dialog').close()}
  else if(d.close!==undefined){$('dialog').close();return}
  else return;
  render();
});
// The page refreshes every 30 s and may replace the file button while the phone's file list is open.
// So the button that was tapped keeps its own handler, and the chosen file is never lost.
document.addEventListener('click',e=>{const x=e.target;if(x.type==='file')x.onchange=()=>pickFile(x)},true);
async function pickFile(x){
  const k=x.dataset.file,f=x.files[0];if(!f)return;let r,exp='';
  try{const all=fileRows(await f.arrayBuffer());r=readExport(all,k==='after');const e=all.slice(0,3).find(l=>/^Exported/i.test(l[0]));if(e)exp=e[1]}catch(err){r={missing:[String(err.message)]}}
  S.files[k]={...r,fname:f.name,at:f.lastModified,when:exp?stampText(exp):pTime(f.lastModified)};render();
}
document.addEventListener('change',async e=>{
  const x=e.target;
  if(x.id==='limit')S.set[S.set.mode]=Math.max(0,+x.value||0);
  else if(x.id==='size')S.set.size=x.value;
  else if(x.id==='zeros')S.set.zeros=x.checked;
  else if(x.dataset.file){if(!x.onchange)pickFile(x);return}
  else return;
  render();
});
store.set('names',null); // old name suggestions
let gLang='';
function gate(){
  const signed=store.get('token','')&&!S.signedOut, pick=signed&&S.ready;
  $('#loginSub').textContent=t('tag');
  document.querySelectorAll('.langsw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang));
  $('#gbox').hidden=!!signed;$('#nameStep').hidden=!signed;$('#retry').hidden=!(signed&&!pick&&S.status==='offline');$('#retry').textContent=t('refresh');
  if(signed){$('#loginErr').textContent=!pick&&S.status==='offline'?t('noconn'):'';$('#nameStep').innerHTML=pick?`<b>${t('whoW')}</b><div class="namestep" data-choose>${chooser()}</div>`:S.status==='offline'?'':`<b>${t('loading')}</b>`;return}
  if(!window.google||gLang===S.lang)return; // draw Google's button once per language
  gLang=S.lang;$('#gbtn').textContent='';
  google.accounts.id.initialize({client_id:CONFIG.CLIENT_ID,auto_select:false,callback:async r=>{$('#loginErr').textContent='';
    $('#gbox').hidden=true;$('#nameStep').hidden=false;$('#nameStep').innerHTML=`<b>${t('signing')}</b>`;
    try{const j=await call('login',{idToken:r.credential});store.set('token',j.token);S.signedOut=false;S.status='';if(j.data){take(j.data);render()}else{render();await load()}}catch(e){render();$('#loginErr').textContent=e.message||t('noconn')}}});
  google.accounts.id.renderButton($('#gbtn'),{theme:'outline',size:'large',width:300,text:'signin_with',locale:S.lang});
}
// The last data stays on this device, so the app opens at once; fresh data follows a moment later.
const SAVE=['items','inactive','countDate','importOn','beforeRows','toCount','auto','morning','checks'];
function take(j,old){
  Object.assign(S,{items:j.items,inactive:j.inactive,countDate:j.countDate,importOn:j.importOn,beforeRows:j.beforeRows||0,toCount:j.toCount||0,auto:j.auto||null,morning:j.morning||'',checks:j.checks.filter(c=>!queue.some(q=>q.id===c.id)).concat(queue),ready:true,status:old?'updating':''});
  if(!old)store.set('data',{day:today_(),...Object.fromEntries(SAVE.map(k=>[k,j[k]]))});
}
async function load(){
  if(!LIVE){Object.assign(S,demoData(),{ready:true,checks:store.get('checks',[])});return render()}
  if(!store.get('token','')){S.signedOut=true;return render()}
  try{take(await call('load',{}))}
  catch(e){if(e.auth){store.set('token','');store.set('data',null);S.who='';store.set('who','');S.role='mgr';store.set('role','mgr');S.mgrOpen=false;S.signedOut=true;S.ready=false}else S.status='offline'}
  if(!$('dialog').open&&!['limit','note','newname'].includes(document.activeElement?.id))render();
}
onStatus=x=>{if(!x&&S.status==='updating')return;S.status=x||'';pill(S.status)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='addname'){const v=b.parentElement.querySelector('#newname').value;if(v.trim())setRole('mgr',v)}else if(b.dataset.boss){setRole('mgr',b.dataset.boss)}else if(b.dataset.emp){setRole('emp',b.dataset.emp)}else if(b.dataset.mgr!==undefined){S.mgrOpen=!!b.dataset.mgr;b.closest('[data-choose]').innerHTML=chooser()}else if(b.id==='retry'){S.status='';render();load()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='newname'&&e.target.value.trim())setRole('mgr',e.target.value)});
addEventListener('online',flush);
setInterval(()=>{if(LIVE&&S.ready&&!document.hidden&&!Object.keys(S.files).length&&!S.sending){flush();load()}},30000);
if(LIVE){const d=store.get('data',null);if(d&&d.day===today_()&&store.get('token',''))take(d,true);render()} // show something at once, never a blank page
load();flush();
