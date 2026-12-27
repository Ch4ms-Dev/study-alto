import {add, dow, list, minutes} from "./engine.mjs";
export function weekStats(p,today,clock){
 const start=add(today,-dow(today)), end=add(start,6);
 let logged=0, unlogged=0, lost=0;
 const totals=new Map();
 for(let d=start;d<=today;d=add(d,1)){
  const day=new Map();
  for(const l of p.logs){
    if(l.date!==d||!(l.duration>=1&&l.duration<=1440))continue;
    const duration=Math.floor(l.duration);
    logged+=duration;
    totals.set(l.sub,(totals.get(l.sub)||0)+duration);
    day.set(l.sub,(day.get(l.sub)||0)+duration);
  }
  const due=new Map();
  for(const e of list(p,d)){
    if(e.kind!=="Study"||!e.end||!e.start|| (d===today&&minutes(e.end)>clock))continue;
    due.set(e.sub,(due.get(e.sub)||0)+Math.max(0,minutes(e.end)-minutes(e.start)));
  }
  for(const [sub,n] of due) unlogged+=Math.max(0,n-(day.get(sub)||0));
  lost+=Number(p.lostMinutes?.[d])||0;
 }
 return {start,end,logged,unlogged,lost,subjects:Array.from(totals,([id,n])=>({id,n,name:p.subjects.find(x=>x.id===id)?.name||"Other"})).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name))};
}
