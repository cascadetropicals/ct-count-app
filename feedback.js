/* Give feedback, same way as in the CRM and the CT App: tap the thing, choose Problem / Idea / Confusing, write a line. The screenshot is made by itself.
   Sent to the central FEEDBACK tab (Tech Projects). Everything of this feature is in this file, in Code.gs under 'feedback', and at the end of app.css. */
const FT={en:{fb:'Give feedback',pickT:'Tap what your feedback is about',pickAll:'Whole page',pickShot:'Taking a screenshot…',pickAgain:'Choose something else',kindQ:'What is it?',Problem:'Problem',Idea:'Idea',Confusing:'Confusing',
 ph_Problem:'What went wrong?',ph_Idea:'What would make this better?',ph_Confusing:'What was unclear?',ph_:'What happened, or what would you like?',KIND:'Choose Problem, Idea or Confusing.',SHORT:'Please write a few words.',
 shotIn:'The screenshot is added. Tap × to leave it out.',noShot:'No screenshot this time. You can add a photo.',photo:'Add photo or screenshot',named:'We see your name with your answer.',send:'Send',sending:'Sending…',thanks:'Thank you!',got:'Your feedback was sent.',
 MAX3:'Maximum 3 photos.',BADPIC:'This image could not be read.',FULL:'Too many answers this month. Tell your manager directly.',FAIL:'Not sent. Check the connection and try again.',remove:'Remove photo',menuP:'Menu',top:'Top bar',close:'Close'},
es:{fb:'Enviar comentarios',pickT:'Toca sobre qué es tu comentario',pickAll:'Toda la página',pickShot:'Tomando captura de pantalla…',pickAgain:'Elegir otra cosa',kindQ:'¿Qué es?',Problem:'Problema',Idea:'Idea',Confusing:'Confuso',
 ph_Problem:'¿Qué salió mal?',ph_Idea:'¿Cómo sería mejor?',ph_Confusing:'¿Qué no quedó claro?',ph_:'¿Qué pasó o qué te gustaría?',KIND:'Elige Problema, Idea o Confuso.',SHORT:'Escribe unas palabras, por favor.',
 shotIn:'La captura de pantalla está incluida. Toca × para quitarla.',noShot:'Esta vez no hay captura. Puedes añadir una foto.',photo:'Añadir foto o captura de pantalla',named:'Vemos tu nombre con tu respuesta.',send:'Enviar',sending:'Enviando…',thanks:'¡Gracias!',got:'Tu comentario fue enviado.',
 MAX3:'Máximo 3 fotos.',BADPIC:'No se pudo leer esta imagen.',FULL:'Demasiadas respuestas este mes. Díselo directamente a tu gerente.',FAIL:'No se envió. Revisa la conexión e intenta otra vez.',remove:'Quitar foto',menuP:'Menú',top:'Barra de arriba',close:'Cerrar'}};
const ft=k=>FT[S.lang][k];
const mk=(tag,props,...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props||{}))k.startsWith('on')?e.addEventListener(k.slice(2),v):k in e&&k!=='style'?e[k]=v:e.setAttribute(k,v);e.append(...kids.filter(x=>x!=null));return e};
const fbox=mk('dialog',{id:'fbox'}),fbFile=mk('input',{type:'file',accept:'image/*',multiple:true,hidden:true});document.body.append(fbox,fbFile);
let picking=null,entry=null,photos=[],sentOk=false,thumbs=null,fbNote=null;
const cut=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'…':s};
const wordsOf=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),o=[];while(w.nextNode())o.push(w.currentNode.data);return o.join(' ')};
const nameOf=e=>cut(e.getAttribute('aria-label')||e.placeholder||wordsOf(e),60);
// The whole plant row counts as one thing; else the nearest button, field, card or heading.
function targetOf(e){let x=e.closest('.item')||e.closest('.row,button,a,label,input,select,summary,h1,h2,.stats>div,.box,.warn,.mine')||e;while(x.parentElement&&!nameOf(x)&&!x.matches('main,body'))x=x.parentElement;return x.matches('main,body,html,nav,header,.scroll,.app')?null:x}
// Page > list > "thing", in the words on the screen
function whereOf(e){const out=[isEmp()?t('myList'):t('t_'+S.view)];if(e&&e.closest('header'))out[0]=ft('top');if(e&&e.closest('.menu'))out[0]=ft('menuP');
  if(S.view==='audits'&&(!e||e.closest('section')))out.push(t(S.list));if(e)out.push('"'+(e.matches('.item')?cut(wordsOf(e.querySelector('.nm')),60):nameOf(e))+'"');return out.join(' > ')}
function startPick(){
  $('#menu').hidden=true;if($('dialog').open)$('dialog').close();
  const frame=mk('div',{className:'pickbox',hidden:true,'data-fbui':''}),text=mk('b',{role:'status'},ft('pickT')),off=new AbortController();
  const own=e=>e.target.closest&&e.target.closest('[data-fbui]'),on=(n,f)=>document.addEventListener(n,f,{capture:true,signal:off.signal,passive:false});
  const show=e=>{if(!e){frame.hidden=true;return}const r=e.getBoundingClientRect();frame.hidden=false;Object.assign(frame.style,{left:r.left-3+'px',top:r.top-3+'px',width:r.width+6+'px',height:r.height+6+'px'})};
  const stop=()=>{off.abort();bar.remove();frame.remove();document.documentElement.classList.remove('picking');picking=null};
  const cancel=()=>{stop();entry=null};
  const choose=async e=>{off.abort();show(e);text.textContent=ft('pickShot');bar.querySelectorAll('button').forEach(b=>b.remove());const where=whereOf(e),shot=await screenshot(e);if(picking!==stop)return;stop();photos=shot?[shot]:[];openForm(where,!!shot)};
  const bar=mk('div',{className:'pickbar','data-fbui':''},text,mk('button',{className:'all',type:'button',onclick:()=>choose(null)},ft('pickAll')),mk('button',{type:'button',onclick:cancel},t('cancel')));
  picking=stop;document.documentElement.classList.add('picking');document.body.append(frame,bar);
  on('click',e=>{if(own(e))return;e.preventDefault();e.stopImmediatePropagation();choose(targetOf(e.target))});
  for(const n of ['pointerdown','mousedown','mouseup','pointerup'])on(n,e=>{if(!own(e)){e.stopPropagation();if(n==='mousedown')e.preventDefault()}});
  on('mouseover',e=>{if(!own(e))show(targetOf(e.target))});on('scroll',()=>show(null));on('keydown',e=>{if(e.key==='Escape'){e.preventDefault();cancel()}});
}
// Picture of what is on the screen now, with the chosen thing outlined. null = did not work; the form opens without it.
let shooter=null;
function screenshot(target){
  shooter=shooter||new Promise((ok,no)=>document.head.append(mk('script',{src:'html2canvas.min.js?v=1.4.1',onload:ok,onerror:()=>{shooter=null;no(new Error('load'))}})));
  const make=async()=>{await shooter;if(target)target.setAttribute('data-fbpick','');
    const c=await html2canvas(document.body,{x:0,y:0,width:innerWidth,height:innerHeight,windowWidth:innerWidth,windowHeight:innerHeight,scale:Math.min(1.5,1400/Math.max(innerWidth,innerHeight)),logging:false,backgroundColor:'#f3f5f1',
      ignoreElements:e=>e.hasAttribute('data-fbui')||e.tagName==='DIALOG'||e.tagName==='IFRAME',onclone:d=>{const e=d.querySelector('[data-fbpick]');if(e)e.style.boxShadow='inset 0 0 0 3px #d9730d';d.querySelectorAll('.logo').forEach(x=>{x.style.visibility='hidden'});
        d.querySelectorAll('details:not([open])>:not(summary)').forEach(x=>x.remove())}});
    return jpeg(c)};
  return Promise.race([make().catch(()=>null),new Promise(r=>setTimeout(r,8000,null))]).finally(()=>target&&target.removeAttribute('data-fbpick'));
}
const jpeg=c=>{let q=.78,u=c.toDataURL('image/jpeg',q);while(u.length>900000&&q>.3){q-=.15;u=c.toDataURL('image/jpeg',q)}return u};
const shrink=f=>new Promise((ok,no)=>{const img=new Image(),url=URL.createObjectURL(f);img.onerror=()=>{URL.revokeObjectURL(url);no(new Error('image'))};
  img.onload=()=>{const k=Math.min(1,1400/Math.max(img.width,img.height)),c=mk('canvas',{width:Math.max(1,Math.round(img.width*k)),height:Math.max(1,Math.round(img.height*k))}),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);ok(jpeg(c))};img.src=url});
const say=m=>{fbNote.textContent=m};
async function addPhotos(files){say('');for(const f of [...files].filter(f=>f.type.startsWith('image/'))){if(photos.length>=3){say(ft('MAX3'));break}try{photos.push(await shrink(f))}catch(e){say(ft('BADPIC'))}}drawThumbs()}
function drawThumbs(){thumbs.replaceChildren(...photos.map((p,i)=>mk('div',{},mk('img',{src:p,alt:''}),mk('button',{type:'button','aria-label':ft('remove'),onclick:()=>{photos.splice(i,1);say('');drawThumbs()}},mk('span',{},'×')))))}
const fbTop=x=>mk('div',{className:'fbtop'},mk('h2',{},x),mk('button',{type:'button',className:'icon-btn','aria-label':ft('close'),onclick:()=>fbox.close()},'×'));
function openForm(where,shot){
  entry=entry||{kind:'',text:''};sentOk=false;thumbs=mk('div',{className:'thumbs'});fbNote=mk('p',{className:'err',role:'alert'});
  const text=mk('textarea',{maxLength:500,rows:3,placeholder:ft('ph_'+entry.kind),'aria-label':ft('ph_'),value:entry.text,oninput:()=>{entry.text=text.value;say('')}});
  const kinds=mk('div',{className:'team',role:'group','aria-label':ft('kindQ')},...['Problem','Idea','Confusing'].map(k=>mk('button',{type:'button','aria-pressed':String(entry.kind===k),onclick:e=>{entry.kind=k;kinds.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));text.placeholder=ft('ph_'+k);say('')}},ft(k))));
  const go=mk('button',{type:'button',className:'btn primary',onclick:async()=>{
    if(!entry.kind)return say(ft('KIND'));if(text.value.trim().length<3)return say(ft('SHORT'));
    say('');go.disabled=true;go.textContent=ft('sending');
    try{if(LIVE)await call('feedback',{kind:entry.kind,where,text:text.value.trim(),photos:photos.map(p=>p.split(',')[1]),lang:S.lang,version:CONFIG.VERSION,who:S.who});
      sentOk=true;entry=null;photos=[];fbox.replaceChildren(fbTop(ft('thanks')),mk('p',{},ft('got')),mk('div',{className:'tools'},mk('button',{type:'button',className:'btn primary',onclick:()=>fbox.close()},'OK')))}
    catch(e){go.disabled=false;go.textContent=ft('send');say(ft(e.message)||ft('FAIL'))}}},ft('send'));
  fbox.replaceChildren(fbTop(ft('fb')),mk('div',{className:'about'},mk('b',{},where),mk('button',{type:'button',className:'btn sm',onclick:()=>{fbox.close();startPick()}},ft('pickAgain'))),
    mk('h3',{},ft('kindQ')),kinds,text,mk('p',{className:'mute'},ft(shot?'shotIn':'noShot')),thumbs,mk('button',{type:'button',className:'btn',onclick:()=>fbFile.click()},'+ '+ft('photo')),fbNote,mk('p',{className:'mute'},ft('named')),mk('div',{className:'tools'},go));
  drawThumbs();fbox.showModal();fbox.scrollTop=0;
}
fbFile.addEventListener('change',()=>addPhotos(fbFile.files).then(()=>{fbFile.value=''}));
const canAdd=()=>fbox.open&&!sentOk;
document.addEventListener('paste',e=>{if(canAdd()&&e.clipboardData.files.length){e.preventDefault();addPhotos(e.clipboardData.files)}});
fbox.addEventListener('dragover',e=>e.preventDefault());fbox.addEventListener('drop',e=>{e.preventDefault();if(canAdd())addPhotos(e.dataTransfer.files)});
document.addEventListener('click',e=>{if(e.target.closest('#fbBtn')){entry=null;startPick()}});
