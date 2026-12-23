// Made-up plants only: this repo is public, so no real inventory goes in it.
function demoData(){
  const r=(c,n,s,loc,cost,b,a,d,lk=0)=>({code:c,name:n,size:s,form:'',cat:'Foliage Plants',loc,cost,before:b,after:a,date:d,by:'Demo',locked:lk});
  return {countDate:'12/19/2026',items:[r('d1','Demo Fern','4in','101',4,40,62,'12/19/2026'),r('d2','Demo Palm','8in','',20,5,6,'12/19/2026'),r('d3','Demo Ivy','2in','202',2,9,0,'12/19/2026'),r('d4','Demo Cactus','4in','303',3,7,7,'11/02/2026'),r('d5','Demo Lily','6in','404',8,0,0,'10/01/2026',1)],
   inactive:[{code:'d6',name:'Demo Retired Plant',size:'4in',form:'',loc:'105',before:3,after:3,cost:0,date:'',by:''}],
   history:[{date:'December 19, 2026',before:'1,000',after:'990',lines:'40',hours:'2',people:'2',sec:'0.80'}],names:['Silvia','Ysamar','Cesly','Maria'],checks:[],importOn:true};
}
