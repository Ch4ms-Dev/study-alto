import assert from "node:assert/strict";
import {weekStats} from "./app/weekly.mjs";
const today="2026-12-22", p={subjects:[{id:"math",name:"Mathematics"},{id:"pc",name:"Physics"}],logs:[{date:today,duration:55,sub:"math"},{date:"2026-12-21",sub:"pc",duration:40},{date:"2026-12-20",sub:"pc",duration:80},{date:"2026-12-23",sub:"math",duration:90}],events:[{kind:"Study",date:today,sub:"math",start:"08:00",end:"09:00"},{kind:"Study",date:today,sub:"pc",start:"09:00",end:"10:00"},{kind:"School",date:today,start:"06:00",end:"07:00"},{kind:"Study",date:today,sub:"pc",start:"17:00",end:"18:00"}],lostMinutes:{[today]:15,"2026-12-20":60}};
const w=weekStats(p,today,700);
assert.equal(w.logged,95);assert.equal(w.unlogged,65);assert.equal(w.lost,15);assert.equal(w.subjects[0].id,"math");assert.equal(w.start,"2026-12-21");assert.equal(w.end,"2026-12-27");assert.equal(weekStats(p,"2026-12-28",600).logged,0);
console.log("PASS Monday reset, private distraction minutes, subject ranking, excluded future, school and overlapping totals");
