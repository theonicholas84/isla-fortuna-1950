import './hud.css';
import {isle,score,factions,missions} from './tropico.js';
import {politics} from './politics.js';
export function hudUI(get){
 const $=s=>document.querySelector(s),b=document.body,phone=matchMedia('(max-width:700px),(pointer:coarse) and (max-width:1000px)');
 let from=null,fingers=0;
 addEventListener('pointerdown',e=>{if(e.target.tagName!=='CANVAS')return;fingers++;from=fingers===1?[e.clientX,e.clientY]:null},true);
 addEventListener('pointercancel',()=>{fingers=0;from=null},true);
 addEventListener('pointerup',e=>{if(e.target.tagName!=='CANVAS')return;fingers=Math.max(0,fingers-1);
  if(!from||e.button!==0||Math.hypot(e.clientX-from[0],e.clientY-from[1])>7)return;
  b.classList.add('hide-build');const m=$('#menu');if(m)m.hidden=true;$('#event')?.classList.remove('open')},true);
 const card=$('#event');
 card.addEventListener('click',e=>{if(phone.matches&&!card.classList.contains('open')){e.stopPropagation();card.classList.add('open')}else if(e.target.closest('button'))card.classList.remove('open')},true);
 const out=document.createElement('aside');out.id='outliner';
 out.innerHTML='<button aria-expanded="true">📌 Ringkasan</button><div></div>';b.append(out);
 const head=out.firstChild,list=out.lastChild;
 head.onclick=()=>head.setAttribute('aria-expanded',!out.classList.toggle('shut'));
 const bar=(n,v)=>`<p><span>${n}</span><b>${Math.round(v)}</b><i style="--v:${v}%"></i></p>`;
 let last='';
 function draw(){const s=get(),g=isle(s),p=politics(s),next=missions.find(m=>!g.done.includes(m.id));
  const html=`<h4>Pemilu ${Math.max(0,g.vote-s.day)} hari lagi</h4>${bar('Perkiraan suara',score(s,p.support))}<h4>Faksi</h4>${Object.entries(factions).map(([k,n])=>bar(n,g.mood[k])).join('')}${next?`<h4>Misi</h4><p>${next.name}<small>${next.desc}${next.ok(s)?' ✅':''}</small></p>`:''}`;
  if(html!==last)list.innerHTML=last=html}
 draw();setInterval(draw,1000);
}
