// Audit rules, copied from the sheet formulas. Pure functions, no page code.
const FIELDS=['code','name','size','form','cat','loc','cost','before','after','date','by','locked'];
const toItem=r=>Object.fromEntries(FIELDS.map((f,i)=>[f,r[i]]));
const hard=i=>String(i.cat).toLowerCase()==='hardgoods';
const day=s=>{const m=String(s||'').match(/^(\d+)\/(\d+)\/(\d+)/);return m?new Date(+m[3]<100?2000+ +m[3]:+m[3],m[1]-1,+m[2]).getTime():0};
const countDay=items=>items.reduce((m,i)=>Math.max(m,day(i.date)),0);
const diff=i=>i.after-i.before;
const byPlace=(a,b)=>(a.loc||'').localeCompare(b.loc||'',undefined,{numeric:true})||a.size.localeCompare(b.size,undefined,{numeric:true})||a.name.localeCompare(b.name);
function audits(items,set){
  const cd=countDay(items), plants=items.filter(i=>!hard(i));
  const big=plants.filter(i=>{
    if(day(i.date)!==cd) return false;
    if(set.size!=='all' && i.size!==set.size) return false;
    if(set.zeros && ((i.after===0&&i.before>0)||(i.before===0&&i.after>0))) return true;
    const d=Math.abs(diff(i));
    return set.mode==='usd' ? d*i.cost>=set.usd : d>=set.qty;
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
  return {map,rows:rows.slice(h),n:Object.keys(map).length,latest:Object.values(map).reduce((m,i)=>Math.max(m,day(i.date)),0)};
}
function merge(b,a){
  return Object.values(a.map).map(i=>({...i,before:b.map[i.code]?.qty||0,after:i.qty}));
}
if(typeof module!=='undefined') module.exports={toItem,audits,readExport,merge,countDay};
