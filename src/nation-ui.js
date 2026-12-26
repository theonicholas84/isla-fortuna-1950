import './victoria.css';
import {politics,decrees,decree,resolveEvent} from './politics.js';
import {society} from './society.js';
import {isle,tick,view,act} from './tropico.js';
import {types} from './simulation.js';

const FLAGS={
 republik:['Republik','<path fill="#1f5c73" d="M0 0h90v60H0z"/><path fill="#f1e6c8" d="M0 22h90v16H0z"/><circle cx="45" cy="30" r="12" fill="#c8a04a"/>'],
 revolusi:['Revolusi','<path fill="#9b2d25" d="M0 0h90v60H0z"/><path fill="#1c1a17" d="M0 0l42 30L0 60z"/><path fill="#f1e6c8" d="M62 17l4 9h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z"/>'],
 tropis:['Tropis','<path fill="#2f7a4f" d="M0 0h30v60H0z"/><path fill="#f1e6c8" d="M30 0h30v60H30z"/><path fill="#d9822b" d="M60 0h30v60H60z"/><circle cx="45" cy="30" r="9" fill="#2f7a4f"/>']
};
const flag=k=>`<svg viewBox="0 0 90 60" preserveAspectRatio="none" aria-hidden="true">${(FLAGS[k]||FLAGS.republik)[1]}</svg>`;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TABS={ikhtisar:'Ikhtisar',keputusan:'Keputusan',jurnal:'Jurnal',identitas:'Identitas',faksi:'Faksi',dekrit:'Dekrit',dunia:'Dunia',misi:'Misi'};

export function nationUI(get){
 const $=s=>document.querySelector(s);
 const me=()=>get().identity??={name:'Isla Fortuna',ruler:'El Presidente',flag:'republik'};
 const btn=document.createElement('button');btn.id='flag-btn';btn.title='Buka panel negara';btn.setAttribute('aria-expanded','false');
 const box=document.createElement('section');box.id='nation';box.inert=true;box.setAttribute('aria-label','Panel negara');
 box.innerHTML='<div class="n-head"><div class="n-flag"></div><div><h1></h1><p></p></div><button class="n-close" aria-label="Tutup">✕</button></div><nav class="n-tabs"></nav><div class="n-body"></div>';
 document.body.append(btn,box);
 let tab='ikhtisar',last='',shown='';
 const meter=(label,v)=>`<div class="n-meter"><span>${label}</span><b>${Math.round(v)}%</b><i style="--v:${Math.max(0,Math.min(100,v))}%"></i></div>`;
 const link=(sel,label,sub)=>`<button class="n-link" data-go='${sel}'><b>${label}</b><small>${sub}</small></button>`;
 function body(){
  const s=get(),p=politics(s),id=me();
  if(tab==='ikhtisar'){const a=society(s,types);return `<dl><div><dt>Kas</dt><dd>$${Math.round(s.cash).toLocaleString('id-ID')}</dd></div><div><dt>Warga</dt><dd>${s.pop}</dd></div><div><dt>Penganggur</dt><dd>${a.unemployed}</dd></div></dl>${meter('Dukungan rakyat',p.support)}${meter('Taraf hidup',a.living)}${meter('Pangan',a.food*100)}${meter('Hunian',a.housing*100)}<h2>Kementerian</h2><div class="n-grid">${link('[data-state=government]','Pemerintahan','Hukum dan kabinet')}${link('[data-state=budget]','Anggaran','Kas negara')}${link('#economy-open','Perdagangan','Pasar dan pajak')}${link('#tech-open','Teknologi','Pohon riset')}${link('[data-state=population]','Masyarakat','Kebutuhan warga')}${link('#campaign-open','Agenda','Tujuan nasional')}</div>`}
  if(tab==='keputusan'){const wait=Math.max(0,p.until-s.day);return (wait?`<p class="n-note">Keputusan berikutnya dalam ${wait} hari.</p>`:'')+decrees.map(d=>`<article><h3>${d.name}</h3><p>${d.desc}</p><button data-decree="${d.id}" ${wait||s.cash<d.cost?'disabled':''}>Tetapkan ($${d.cost})</button></article>`).join('')}
  if(['faksi','dekrit','dunia','misi'].includes(tab))return view(s,tab,p.support,meter);
  if(tab==='jurnal')return (p.event?`<article><h3>Istana menunggu jawaban</h3><p>Setujui anggaran $150 untuk +6 dukungan selama 10 hari?</p><button data-event="fund" ${s.cash<150?'disabled':''}>Setujui</button> <button data-event="decline">Tolak</button></article>`:'')+(p.log.length?`<ol>${p.log.slice(0,20).map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:'<p class="n-note">Jurnal masih kosong. Tetapkan keputusan pertama Anda.</p>');
  return `<label>Nama negara<input data-field="name" maxlength="28" value="${esc(id.name)}"></label><label>Pemimpin<input data-field="ruler" maxlength="28" value="${esc(id.ruler)}"></label><h2>Bendera</h2><div class="n-flags">${Object.entries(FLAGS).map(([k,f])=>`<button data-flag="${k}" aria-pressed="${k===id.flag}">${flag(k)}<span>${f[0]}</span></button>`).join('')}</div>`;
 }
 function head(){const id=me();if(shown!==id.flag){shown=id.flag;btn.innerHTML=flag(id.flag);box.querySelector('.n-flag').innerHTML=flag(id.flag)}box.querySelector('h1').textContent=id.name;box.querySelector('.n-head p').textContent=`Dipimpin ${id.ruler}`}
 function render(force){head();if(box.inert||(!force&&tab==='identitas'))return;const html=body();if(force||html!==last)box.querySelector('.n-body').innerHTML=last=html}
 function open(v){box.inert=!v;box.classList.toggle('open',v);btn.setAttribute('aria-expanded',v);if(v)render(true)}
 const tabs=box.querySelector('.n-tabs');
 for(const [k,label] of Object.entries(TABS)){const b=document.createElement('button');b.textContent=label;b.className=k===tab?'on':'';b.onclick=()=>{tab=k;[...tabs.children].forEach(x=>x.classList.toggle('on',x===b));render(true)};tabs.append(b)}
 btn.onclick=()=>open(box.inert);
 box.onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(t.matches('.n-close'))open(false);
  else if(d.go){open(false);$(d.go)?.click()}
  else if(d.decree){decree(get(),d.decree);render(true)}
  else if(d.event){resolveEvent(get(),d.event);render(true)}
  else if(d.t){const [f,a]=d.t.split(':');act[f](get(),a);render(true)}
  else if(d.flag){me().flag=d.flag;render(true)}};
 box.oninput=e=>{const f=e.target.dataset.field;if(f){me()[f]=e.target.value;head()}};
 box.onkeydown=e=>{if(e.key==='Escape'){open(false);btn.focus()}e.stopPropagation()};
 addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
 render();setInterval(()=>{const s=get();isle(s);tick(s,politics(s).support);render()},800);
 return {open,toggle:()=>open(box.inert),show:k=>{tabs.children[Object.keys(TABS).indexOf(k)].click();open(true)}};
}
