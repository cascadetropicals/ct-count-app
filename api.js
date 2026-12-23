const LIVE=!!CONFIG.API_URL;
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('cc.'+k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('cc.'+k,JSON.stringify(v))}catch(e){}}};
async function call(action,body){
  const res=await fetch(CONFIG.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,token:store.get('token',''),...body})});
  const j=await res.json(); if(!j.ok){const e=new Error(j.error||'error');e.auth=j.error==='auth';throw e} return j;
}
// Offline queue: every check mark is kept on the tablet until the sheet confirms it.
let queue=store.get('queue',[]),busy=false,wait=2000,onStatus=()=>{};
function push(op){queue.push(op);store.set('queue',queue);flush()}
async function flush(){
  if(!LIVE){queue=[];store.set('queue',queue);return}
  if(busy||!queue.length){onStatus();return} busy=true;onStatus('saving');
  try{const batch=queue.slice(0,20);await call('save',{ops:batch});queue.splice(0,batch.length);store.set('queue',queue);wait=2000;busy=false;return flush()}
  catch(e){busy=false;onStatus('offline');if(!e.auth){setTimeout(flush,wait);wait=Math.min(wait*2,60000)}}
}
