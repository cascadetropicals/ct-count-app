// Audit rules, copied from the sheet formulas. Pure functions, no page code.
const FIELDS=['code','name','size','form','cat','loc','cost','before','after','date','by','locked'];
const toItem=r=>Object.fromEntries(FIELDS.map((f,i)=>[f,r[i]]));
const hard=i=>String(i.cat).toLowerCase()==='hardgoods';
const day=s=>{const m=String(s||'').match(/^(\d+)\/(\d+)\/(\d+)/);return m?new Date(+m[3]<100?2000+ +m[3]:+m[3],m[1]-1,+m[2]).getTime():0};
const countDay=items=>items.reduce((m,i)=>Math.max(m,day(i.date)),0);
const diff=i=>i.after-i.before;
// Audit 3 limits, from the top right of tab '#3 discrepancies': up to 4in 10 units, 5-6in 6 units, 8in+ $50.
// Not covered there: 7in counts like 6in; sizes that are not in inches (small, Each, blank) use $50.
// Mika, 2026-12-26: $50 or more always counts too, so a few expensive small plants are not missed.
const sizeLimit=size=>{const m=String(size).match(/^(\d+(?:\.\d+)?)\s*in$/i),n=m?+m[1]:99;return n<=4?{qty:10,usd:50}:n<8?{qty:6,usd:50}:{usd:50}};
const byPlace=(a,b)=>(a.loc||'').localeCompare(b.loc||'',undefined,{numeric:true})||a.size.localeCompare(b.size,undefined,{numeric:true})||a.name.localeCompare(b.name);
function audits(items,set){
  const cd=countDay(items), plants=items.filter(i=>!hard(i));
  const big=plants.filter(i=>{
    if(day(i.date)!==cd) return false;
    if(set.size!=='all' && i.size!==set.size) return false;
    if(set.zeros && ((i.after===0&&i.before>0)||(i.before===0&&i.after>0))) return true;
    const d=Math.abs(diff(i));
    const L=set.mode==='size'?sizeLimit(i.size):set.mode==='usd'?{usd:set.usd}:{qty:set.qty};
    return d>0&&((L.usd!=null&&d*i.cost>=L.usd)||(L.qty!=null&&d>=L.qty));
  }).sort(byPlace);
  return {
    notcounted: plants.filter(i=>i.after>0&&day(i.date)<cd).sort(byPlace),
    big,
    noloc: plants.filter(i=>i.after>0&&!i.loc).sort(byPlace),
    locked: items.filter(i=>i.locked).sort(byPlace),
    // The sheet takes its Top 20 codes from another workbook, which leaves out the sale item msalpla.
    top20: plants.filter(i=>day(i.date)===cd&&i.code!=='msalpla'&&Math.abs(diff(i))>0)
      .sort((a,b)=>Math.abs(diff(b))-Math.abs(diff(a))).slice(0,20).filter(i=>Math.abs(diff(i))>=set.top),
    zeroed: plants.filter(i=>i.before>0&&i.after===0).sort(byPlace)
  };
}
// Read one exported inventory sheet (array of arrays) into {code: record}. Columns are found by NAME.
const NEED=['Item Code','Quantity on Hand','Sales Name','Size','Category','Location','ALC30','Amended At Date','Amended by','Locked Status','Plant Form'];
function readExport(rows,isAfter){
  const h=rows.findIndex(r=>r.includes('Item Code')&&r.includes('Quantity on Hand'));
  if(h<0) return {missing:['Item Code','Quantity on Hand']};
  const head=rows[h], at=n=>head.lastIndexOf(n), missing=NEED.filter(n=>at(n)<0&&(isAfter||n!=='Locked Status'));
  if(missing.length) return {missing};
  const map={};
  for(const r of rows.slice(h+1)){
    const v=n=>String(r[at(n)]??'').trim(), code=v('Item Code'); if(!code) continue;
    map[code]={code,name:v('Sales Name'),size:v('Size'),form:v('Plant Form'),cat:v('Category'),loc:v('Location'),
      cost:+v('ALC30').replace(/[$,]/g,'')||0,qty:+v('Quantity on Hand').replace(/,/g,'')||0,date:v('Amended At Date'),by:v('Amended by'),locked:v('Locked Status')==='Yes'?1:0};
  }
  return {map,rows:rows.slice(h),n:Object.keys(map).length,latest:Object.values(map).reduce((m,i)=>Math.max(m,day(i.date)),0),newest:newestText(rows.slice(h+1),at('Amended At Date'),at('Amended At Time'))};
}
// Newest change in the file with its time (the ERP writes Pacific time): '12/30/2026 4:28 PM'
function newestText(rows,d,t){
  let best=0,text='';
  for(const r of rows){const m=/^(\d+):(\d+)/.exec(t<0?'':String(r[t]??'').trim()),x=day(String(r[d]??'').trim());if(!x)continue;const v=x+(m?(+m[1]*60+ +m[2])*6e4:0);
    if(v>best){best=v;const q=new Date(x);text=`${q.getMonth()+1}/${q.getDate()}/${q.getFullYear()}`+(m?` ${(+m[1]+11)%12+1}:${m[2]} ${+m[1]<12?'AM':'PM'}`:'')}}
  return text;
}
function merge(b,a){
  return Object.values(a.map).map(i=>({...i,before:b.map[i.code]?.qty||0,after:i.qty}));
}
if(typeof module!=='undefined') module.exports={sizeLimit,toItem,audits,readExport,merge,countDay};
