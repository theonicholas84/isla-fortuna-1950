import './fx.css';
import {politics} from './politics.js';
import {society} from './society.js';
import {types} from './simulation.js';
import {isle} from './tropico.js';
export function fxUI(get){
 const $=s=>document.querySelector(s),b=document.body;
 const el=(tag,id,html='')=>{const n=document.createElement(tag);n.id=id;n.innerHTML=html;b.append(n);return n};
 const splash=el('div','splash','<h1>Isla Fortuna</h1><p>Republik, 1950</p>');
 splash.onclick=()=>splash.remove();setTimeout(()=>splash.remove(),2400);
 el('div','sky','<i></i><i></i><i></i>');
 const tip=el('div','tip'),speed=el('button','speed','⏩ 1×');tip.hidden=true;
 let level=0;
 speed.onclick=()=>{level=(level+1)%3;$(`[data-speed="${[1,3,7][level]}"]`).click()};
 addEventListener('click',e=>{const v=e.target.closest?.('[data-speed]')?.dataset.speed;if(v>0){level=[1,3,7].indexOf(+v);speed.textContent=`⏩ ${level+1}×`}},true);
 const row=(n,v)=>`<p><span>${n}</span><b>${v}</b></p>`;
 const sign=n=>(n>=0?'+':'')+n.toFixed(1);
 function detail(i){const s=get(),a=society(s,types),p=politics(s);
  if(i===0||i===1)return '<h4>Keuangan</h4>'+row('Kas','$'+Math.round(s.cash))+row('Arus kas',sign(s.economy.balance))+row('Pajak',s.economy.tax+'%');
  if(i===2){const radio=s.buildings.filter(x=>x.type==='radio').reduce((n,x)=>n+(s.economy.employment[x.id]||0),0);
   return '<h4>Warga dan dukungan</h4>'+row('Penduduk',s.pop)+row('Penganggur',a.unemployed)+row('Dasar','+25')+row('Taraf hidup',sign(a.living*.65))+row('Pajak',sign(-s.economy.tax*.3))+row('Radio',sign(Math.min(8,radio*2)))+row('Dekrit istana',sign(s.day<p.until?p.bonus:0))+row('Dukungan',p.support+'%')}
  return '<h4>Kalender</h4>'+row('Hari ke',s.day)+row('Pemilu',Math.max(0,isle(s).vote-s.day)+' hari lagi')}
 let open=-1;
 $('#stats').addEventListener('click',e=>{const span=e.target.closest('#stats>span');if(!span)return;const i=[...span.parentNode.children].indexOf(span);open=open===i?-1:i;tip.hidden=open<0;if(open>=0)tip.innerHTML=detail(i)});
 addEventListener('pointerdown',e=>{if(!e.target.closest('#stats,#tip')){open=-1;tip.hidden=true}},true);
 let cash=get().cash,shown=0;
 setInterval(()=>{const s=get(),diff=Math.round(s.cash-cash);cash=s.cash;
  if(open>=0)tip.innerHTML=detail(open);
  if(Math.abs(diff)>=50&&Date.now()-shown>800){shown=Date.now();const d=el('i','',(diff>0?'+$':'−$')+Math.abs(diff));d.className='delta '+(diff>0?'up':'down');setTimeout(()=>d.remove(),1400)}},600);
}
