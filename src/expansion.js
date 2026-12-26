import './expansion.css';
import {types,metrics} from './simulation.js';
import {birthTick} from './births.js';
import {isle} from './tropico.js';
export function expansionUI(get){
 const box=document.createElement('div');box.id='births';document.body.append(box);
 let seconds=0,running=false,last='',day=get().day;
 addEventListener('click',e=>{const v=e.target.closest?.('[data-speed]')?.dataset.speed;if(v!==undefined)running=v>0},true);
 setInterval(()=>{const s=get(),g=isle(s),cap=metrics(s).homes;
  if(running&&!document.hidden&&++seconds>=60){seconds=0;const n=birthTick(s,cap,g.on.bayi?2:1);if(n)last=`+${n} bayi pukul ${new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}`}
  if(s.day>day){const days=Math.min(30,s.day-day);for(const b of s.buildings){const p=types[b.type].perk;if(!p||!s.economy.employment[b.id])continue;s.cash+=(p.income||0)*days;for(const f in p.mood||{})g.mood[f]=Math.min(100,g.mood[f]+p.mood[f]*days)}}
  day=s.day;
  box.textContent=`👶 ${s.births||0} lahir · ${s.pop>=cap?'rumah penuh':running?`hitungan ${60-seconds} dtk`:'dijeda'}`;box.title=last;
 },1000);
}
