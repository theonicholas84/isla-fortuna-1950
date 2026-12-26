import './mobile.css';
export function mobileUI(nation){
 const $=s=>document.querySelector(s),small=matchMedia('(max-width:700px),(pointer:coarse) and (max-width:1000px)'),b=document.body;
 const dock=document.createElement('div');dock.id='dock';
 dock.innerHTML='<button data-d="build">🏗️<small>Bangun</small></button><button data-d="nation">🚩<small>Negara</small></button><button data-d="play">▶️<small>Main</small></button><button data-d="menu">☰<small>Menu</small></button>';
 const menu=document.createElement('div');menu.id='menu';menu.hidden=true;
 const items=[['👥','Faksi','faksi'],['📜','Dekrit','dekrit'],['🌍','Luar negeri','dunia'],['🎯','Misi','misi'],['💰','Anggaran','[data-state=budget]'],['⚖️','Pemerintahan','[data-state=government]'],['🧑‍🌾','Warga','[data-state=population]'],['🏘️','Bangunan','[data-state=buildings]'],['🛒','Pasar','#economy-open'],['🔬','Teknologi','#tech-open'],['📋','Agenda','#campaign-open'],['💾','Simpan','#save'],['📂','Muat','#load'],['✨','Game baru','#new-game'],['👁️','Layar bersih','#clean-view']];
 menu.innerHTML=items.map(([i,n,go])=>`<button data-go='${go}'>${i}<small>${n}</small></button>`).join('');
 b.append(menu,dock);
 let playing=false;
 addEventListener('click',e=>{const v=e.target.closest?.('[data-speed]')?.dataset.speed;if(v===undefined)return;playing=v>0;dock.querySelector('[data-d=play]').innerHTML=playing?'⏸️<small>Jeda</small>':'▶️<small>Main</small>'},true);
 dock.onclick=e=>{const d=e.target.closest('button')?.dataset.d;if(!d)return;
  if(d!=='menu')menu.hidden=true;
  if(d==='menu')menu.hidden=!menu.hidden;
  if(d==='build'){nation.open(false);$('#build-toggle').click()}
  if(d==='nation')nation.toggle();
  if(d==='play')$(`[data-speed="${playing?0:1}"]`).click()};
 menu.onclick=e=>{const go=e.target.closest('button')?.dataset.go;if(!go)return;menu.hidden=true;if(/^[a-z]+$/.test(go))nation.show(go);else{nation.open(false);$(go)?.click()}};
 $('#catalog').addEventListener('click',e=>{if(small.matches&&e.target.closest('.build'))b.classList.add('hide-build')});
 if(small.matches)b.classList.add('hide-build');
 setInterval(()=>b.classList.toggle('placing',!!$('.build.active')),250);
}
