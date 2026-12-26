import './game.css';
import {types} from './simulation.js';
import {events,choose} from './events.js';
import {factions} from './tropico.js';
export function gameUI(get){
 const $=s=>document.querySelector(s),b=document.body;
 const el=(tag,id)=>{const n=document.createElement(tag);n.id=id;b.append(n);return n};
 const card=el('div','event'),recent=document.createElement('div');card.hidden=true;recent.id='recent';$('footer').prepend(recent);
 let used=[],day=get().day,next=day+4,count=get().buildings.length,point=[innerWidth/2,innerHeight/2],turn=0;
 function burst(x,y,icon){for(let i=0;i<10;i++){const p=document.createElement('i');p.className='burst';p.textContent=icon;p.style.cssText=`left:${x}px;top:${y}px;--x:${Math.cos(i*.63)*80}px;--y:${Math.sin(i*.63)*80-30}px`;b.append(p);setTimeout(()=>p.remove(),900)}}
 addEventListener('pointerup',e=>{if(e.target.tagName==='CANVAS')point=[e.clientX,e.clientY]},true);
 function pick(type){[...document.querySelectorAll('#categories button')].find(x=>x.textContent===types[type].category)?.click();$(`#catalog [data-type="${type}"]`)?.click()}
 $('#catalog').addEventListener('click',e=>{const t=e.target.closest('.build:not(.locked)')?.dataset.type;if(!t)return;used=[t,...used.filter(x=>x!==t)].slice(0,3);recent.replaceChildren(...used.map(k=>{const n=document.createElement('button');n.textContent=`↺ ${types[k].name}`;n.onclick=()=>pick(k);return n}))});
 function bubble(){const n=document.createElement('button'),gift=[['🎁',120,'Peti hanyut'],['🥥',60,'Panen bonus'],['📸',90,'Turis datang']][Math.floor(Math.random()*3)];n.className='bubble';n.textContent=gift[0];n.setAttribute('aria-label',gift[2]);n.style.left=10+Math.random()*75+'vw';n.style.top=20+Math.random()*40+'vh';n.onclick=()=>{get().cash+=gift[1];const r=n.getBoundingClientRect();burst(r.x+20,r.y+20,'🪙');toast(`${gift[2]}: +$${gift[1]}`);n.remove()};b.append(n);setTimeout(()=>n.remove(),12000)}
 function toast(t){const n=document.createElement('div');n.className='toast';n.textContent=t;b.append(n);setTimeout(()=>n.remove(),2200)}
 function visit(){const i=turn++%events.length,e=events[i];const opt=k=>{const [label,cash,mood]=e[k];return `<button data-k="${k}" ${get().cash+cash<0?'disabled':''}><b>${label}</b><small>${cash?`${cash>0?'+':'−'}$${Math.abs(cash)} `:''}${Object.entries(mood).map(([f,v])=>factions[f]+(v>0?' ▲':' ▼')).join(' ')}</small></button>`};
  card.innerHTML=`<span class="who">${e.who}</span><div><h3>${e.name}</h3><p>${e.text}</p>${opt('a')}${opt('b')}<button data-k="later">Nanti saja</button></div>`;card.hidden=false;
  card.onclick=ev=>{const k=ev.target.closest('button')?.dataset.k;if(!k)return;if(k!=='later'&&choose(get(),i,k))burst(innerWidth/2,innerHeight/2,'✨');card.hidden=true}}
 setInterval(()=>{const s=get();if(s.day<day){next=s.day+4;card.hidden=true}
  if(s.day>day){if(Math.random()<.12&&!document.querySelector('.bubble'))bubble();if(s.day>=next&&card.hidden){visit();next=s.day+18}}
  day=s.day;if(s.buildings.length===count+1)burst(...point,'🔨');count=s.buildings.length;
  document.querySelectorAll('.build').forEach(x=>x.classList.toggle('poor',s.cash<types[x.dataset.type].cost))},500);
}
