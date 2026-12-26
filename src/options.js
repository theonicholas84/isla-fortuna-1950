import './options.css';
import {types} from './simulation.js';
export function optionsUI(){
 const $=s=>document.querySelector(s),b=document.body;
 const el=(tag,id,html='')=>{const n=document.createElement(tag);n.id=id;n.innerHTML=html;b.append(n);return n};
 let pref={awan:true,anim:true,kecil:false};
 try{Object.assign(pref,JSON.parse(localStorage.getItem('isla-opsi')))}catch{}
 const apply=()=>{b.classList.toggle('no-clouds',!pref.awan);b.classList.toggle('no-anim',!pref.anim);b.classList.toggle('small-cards',pref.kecil);try{localStorage.setItem('isla-opsi',JSON.stringify(pref))}catch{}};
 const gear=el('button','gear','⚙️');gear.title='Opsi';
 const box=el('dialog','options');
 const check=(k,label,on)=>`<label><span>${label}</span><input type="checkbox" data-pref="${k}" ${on?'checked':''}></label>`;
 function show(title){
  $('[data-speed="0"]').click();
  const q=$('#quality');
  box.innerHTML=`<h2>${title?'Isla Fortuna':'Opsi'}</h2><button data-o="resume">▶ Lanjutkan</button><button data-o="save">💾 Simpan</button><button data-o="load">📂 Muat</button><button data-o="new">✨ Game baru</button>
  <fieldset><legend>Grafik</legend><label><span>Kualitas</span><select data-q>${[...q.options].map(o=>`<option value="${o.value}" ${o.value===q.value?'selected':''}>${o.text}</option>`).join('')}</select></label>${check('day','Siang dan malam',$('#day-cycle').checked)}${check('awan','Awan',pref.awan)}${check('anim','Animasi menu',pref.anim)}${check('kecil','Kartu bangunan ringkas',pref.kecil)}</fieldset>
  ${title?'':'<button data-o="quit" class="danger">🚪 Keluar ke layar judul</button>'}`;
  box.classList.toggle('title',title);if(!box.open)box.showModal()}
 gear.onclick=()=>show(false);
 box.onclick=e=>{const o=e.target.closest('button')?.dataset.o;if(!o)return;
  if(o==='quit'){box.innerHTML='<h2>Keluar?</h2><p>Perkembangan yang belum disimpan bisa hilang.</p><button data-o="savequit">Simpan lalu keluar</button><button data-o="title">Keluar tanpa menyimpan</button><button data-o="back">Batal</button>';return}
  if(o==='back')return show(false);
  if(o==='savequit'){$('#save').click();if($('#notice').textContent.startsWith('Gagal')){e.target.textContent='Gagal menyimpan';return}return show(true)}
  if(o==='title')return show(true);
  if(o==='save'){$('#save').click();e.target.textContent=$('#notice').textContent||'💾 Simpan';return}
  box.close();if(o==='load')$('#load').click();if(o==='new')$('#new-game').click()};
 box.onchange=e=>{const t=e.target,k=t.dataset.pref;
  const send=(sel,prop,v)=>{const n=$(sel);n[prop]=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  if('q' in t.dataset)send('#quality','value',t.value);else if(k==='day')send('#day-cycle','checked',t.checked);else if(k){pref[k]=t.checked;apply()}};
 box.addEventListener('cancel',e=>{if(box.classList.contains('title'))e.preventDefault()});
 const card=el('div','placard');card.hidden=true;
 const info=t=>[t.homes&&`🏠 ${t.homes}`,t.jobs&&`👷 ${t.jobs}`,`📐 ${t.w}×${t.d}`].filter(Boolean).join('  ');
 function decorate(){for(const c of document.querySelectorAll('.build:not([data-done])')){const t=types[c.dataset.type];c.dataset.done=1;c.title=t.desc||t.name;const m=document.createElement('span');m.className='meta';m.textContent=info(t);c.append(m)}}
 new MutationObserver(decorate).observe($('#catalog'),{childList:true});decorate();
 setInterval(()=>{const type=$('.build.active')?.dataset.type;card.hidden=!type;if(!type)return;const t=types[type];const html=`<b>${t.name}</b><span>$${t.cost}  ${info(t)}</span>${t.desc?`<small>${t.desc}</small>`:''}`;if(card.innerHTML!==html)card.innerHTML=html},300);
 apply();
}
