"use client";
import { tr } from "./i18n.mjs";
import {useState} from "react";
import {Languages} from "./ui";
import {ArrowRight,ArrowDown,Check,CalendarDays,BookOpen,Sparkles,Users,FileText} from "lucide-react";
const sessions=[
 ["17:00","Mathematics","Suites numériques",40],
 ["18:00","Physics & Chemistry","Les ondes mécaniques",30],
 ["19:00","SVT","Respiration cellulaire",20]
];
const features=[
 [CalendarDays,"Timetable","Plan around classes and deadlines. Adjust the workload to your energy."],
 [BookOpen,"Progress","Track each lesson and its exercises across the school year."],
 [Sparkles,"AI coach","Start with the passage from your notes, then ask for an explanation."],
 [Users,"Friends","Compare progress and opt in to a weekly study leaderboard."],
 [FileText,"Exam papers","Find Moroccan national papers by year and lesson."]
];
export default function Welcome({enter}){
 const [done,set]=useState([true,false,false]);
 const total=sessions.reduce((sum,row,i)=>sum+(done[i]?row[3]:0),0);
 const [active,pick]=useState(0);
 const jump=()=>document.getElementById("preview").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 return <main className="altoHome">
 <div className="altoNav altoWidth"><div className="brand"><img src="/favicon.svg" alt=""/>{tr("Study Alto")}</div><Languages/><button className="altoIn" onClick={()=>enter("login")}>{tr("Sign in")}{" "}<ArrowRight/></button></div>
 <div className="altoHero"><div className="altoWidth">
 <div className="altoKicker">{tr("Morocco   /   2ème Bac Sciences Physiques")}</div>
 <h1>{tr("Study smarter.")}<br/>{tr("Stay ahead.")}</h1>
 <p>{tr("Plan your week, track every lesson and practise for the Moroccan Baccalaureate in one place.")}</p>
 <div className="altoActions"><button onClick={()=>enter("register")}>{tr("Get started for free")}{" "}<ArrowRight/></button><button onClick={jump} className="altoIn">{tr("Explore features")}{" "}<ArrowDown/></button></div>
 </div></div>
 <div id="preview" className="altoWidth">
 <div className="altoDemo">
 <div className="altoDemoHead"><div><div className="altoKicker">{tr("Interactive preview")}</div><h2>{tr("Today's revision")}</h2></div><span aria-live="polite">{tr("{0} of 90 min", total)}</span></div>
 <div className="altoMeter" role="meter" aria-label={tr("Sample revision minutes")} aria-valuemin={0} aria-valuemax={90} aria-valuenow={total}><i style={{width:100*total/90+"%"}}/></div>
 <small>{tr("Try checking off a sample session.")}</small>
 {sessions.map(([time,name,lesson,n],i)=><button className="altoTask" key={name} aria-pressed={done[i]} onClick={()=>set(a=>a.map((v,j)=>i===j?!v:v))}><span>{done[i]&&<Check/>}</span><time>{time}</time><b>{tr(name)}</b><small>{lesson}</small><span>{tr("{0} min", n)}</span></button>)}
 </div>
 <div className="altoTools"><h2>{tr("Inside Study Alto")}</h2>{features.map(([Icon,name,copy],i)=><div className="altoTool" key={name}><button aria-expanded={active===i} onClick={()=>pick(active===i?-1:i)}><Icon/>{tr(name)}<span>{active===i?"−":"+"}</span></button>{active===i&&<p>{tr(copy)}</p>}</div>)}</div>
 </div>
 <div className="altoEnd altoWidth"><span>{tr("Study Alto")}</span><button className="altoIn" onClick={()=>enter("register")}>{tr("Create an account")}{" "}<ArrowRight/></button></div>
 </main>
}
