import * as T from 'three';
import {scene,buildings,controls} from './render.js';
import {part} from './models.js';
import {types,cells,land,level} from './simulation.js';
import {logistics,report,powered,dist} from './city.js';
import {world,act,viewHTML,date} from './world.js';
import './city.css';
const modes={'':'Tanpa overlay',jam:'Kemacetan',power:'Listrik',welfare:'Kesejahteraan',smog:'Polusi',tour:'Pariwisata',service:'Layanan publik'};
const dirty=['mill','roaster','oil','cannery','refinery','foodworks','sugarworks'];
export function cityUI(get,{inspect}){
 const layer=new T.Group(),trucks=new T.Group(),tiles=new T.Group();scene.add(layer,trucks,tiles);
 const tabs=[['profit','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V11M10 20V5M16 20v-6M3 20h18"/></svg>','Laba'],['world','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 100 18 9 9 0 000-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/></svg>','Dunia'],['news','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h13v14H4zM17 9h3v10h-3M7 9h7M7 13h7M7 16h4"/></svg>','Koran'],['mega','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h13M6 8l5-4M16 4v7M14 11h4v3h-4zM3 21h9"/></svg>','Proyek'],['map','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>','Peta']];
 const icons={'':'✖️',jam:'🚚',power:'⚡',welfare:'❤️',smog:'🏭',tour:'📸',service:'🏥'};
 const drawer=document.createElement('aside');drawer.id='city-drawer';drawer.hidden=true;drawer.setAttribute('aria-label','Panel republik');
 drawer.innerHTML=`<div class="head"><h2></h2><button data-close aria-label="Tutup panel">✕</button></div><nav>${tabs.map(([k,i,t])=>`<button data-view="${k}">${i}<small>${t}</small></button>`).join('')}</nav><div class="body"></div>`;
 document.body.append(drawer);
 const panel=drawer.querySelector('.body'),pick={value:''},launch=[];let view='profit',seen=null;
 const sync=()=>{drawer.querySelector('h2').textContent=tabs.find(t=>t[0]===view)[2];for(const b of [...drawer.querySelectorAll('[data-view]'),...launch])b.classList.toggle('on',!drawer.hidden&&b.dataset.view===view);document.body.classList.toggle('city-open',!drawer.hidden)};
 const close=()=>{drawer.hidden=true;sync()};
 const show=v=>{view=v;drawer.hidden=false;if(v==='news')for(const b of launch)b.classList.remove('new');for(const id of ['state-close','tech-close'])document.querySelector('#'+id)?.click();sync();list();panel.scrollTop=0};
 const add=(parent,v,icon,text)=>{const b=document.createElement('button');b.dataset.view=v;b.className='city-launch';b.innerHTML=`${icon}<small>${text}</small>`;b.onclick=e=>{e.stopPropagation();!drawer.hidden&&(view===v||parent.id==='dock')?close():show(v)};parent?.append(b);launch.push(b)};
 for(const [v,i,t] of tabs)add(document.querySelector('#national-nav'),v,i,t);
 setTimeout(()=>{const d=document.querySelector('#dock');if(d)add(d,'profit','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/></svg>','Republik')});
 addEventListener('click',e=>{if(e.target.closest?.('[data-state],#economy-open,#tech-open,#campaign-open,#dock [data-d]'))close()},true);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden)close()});
 drawer.querySelector('[data-close]').onclick=close;
 for(const b of drawer.querySelectorAll('[data-view]'))b.onclick=()=>show(b.dataset.view);
 let lg,stamp='',timer=0,open=null,cranes=[],fleet=[];
 const geo=new T.PlaneGeometry(.94,.94).rotateX(-Math.PI/2);
 const mats=[0xd9483b,0xe8b634,0x3f9e5a].map(color=>new T.MeshBasicMaterial({color,transparent:true,opacity:.55,depthWrite:false}));
 const tile=(x,z,v)=>{const m=new T.Mesh(geo,mats[v<.34?0:v<.67?1:2]);m.position.set(x,.2,z);tiles.add(m)};
 function overlay(){tiles.clear();const s=get(),mode=pick.value;if(!mode)return;
  if(mode==='jam'){for(const r of lg.roads)tile(r.x,r.z,1-Math.min(1,lg.jam[r.id]));return}
  const close=(p,list,n)=>s.buildings.some(b=>!b.build&&list.includes(b.type)&&dist(p,b)<=n);
  for(let x=-26;x<=26;x++)for(let z=-20;z<=20;z++){if(!land(x,z))continue;const p={type:'road',x,z,rot:0};
   const smog=close(p,dirty,3)?1:close(p,dirty,6)?.5:0;
   const serv=[['clinic','hospital'],['school','college'],['police','station','barracks']].filter(l=>close(p,l,7)).length/3;
   const power=powered(s,p);
   const v={power:+power,smog:1-smog,service:serv,welfare:(serv+ +power+(1-smog))/3,tour:close(p,['hotel','resort','park','plaza','promenade'],5)?1-smog*.8:0}[mode];
   tile(x,z,v)}}
 function refresh(){const s=get();lg=logistics(s);
  layer.clear();cranes=[];
  for(const b of s.buildings){const c=cells(b),x=c.reduce((n,v)=>n+v[0],0)/c.length,z=c.reduce((n,v)=>n+v[1],0)/c.length,w=types[b.type].w,d=types[b.type].d;
   const g=new T.Group();g.position.set(x,0,z);layer.add(g);
   if(b.build){for(const i of [-1,1])for(const j of [-1,1])part(g,0xa9824f,i*w*.45,.6,j*d*.45,.07,1.2,.07);
    part(g,0xc7a26a,0,1.2,d*.45,w*.95,.06,.1);part(g,0xb5b0a4,-w*.25,.12,-d*.3,.35,.18,.25);
    const arm=new T.Group();part(arm,0xe0a526,.45,0,0,1.2,.08,.08);part(arm,0x333333,.95,-.3,0,.02,.6,.02);arm.position.set(0,1.9,0);part(g,0xe0a526,0,.95,0,.1,1.9,.1);g.add(arm);cranes.push(arm);
   }else for(let i=1;i<level(b);i++){part(g,0xe9d9b0,w*.3,.25*i,d*.3,.34,.5*i,.34);part(g,0xb0503c,w*.3,.5*i+.05,d*.3,.42,.1,.42)}}
  Object.entries(world(s).mega).forEach(([k,m])=>{const g=new T.Group(),n=m.stage+(m.days?1:0);g.position.set(31,0,{dam:-16,uni:-8,stadium:0,bridge:8,port:16}[k]);layer.add(g);part(g,0xe8d4a1,0,-.2,0,5,.4,5);
   for(let i=0;i<n;i++){if(k==='dam')part(g,0xb9b6ac,0,.25+i*.45,0,4-i*.3,.45,1);else if(k==='uni'){part(g,0xefe3c2,(i-1.5),.6,0,.8,1.2,1.6);part(g,0xa4483a,(i-1.5),1.3,0,.9,.2,1.7)}else if(k==='stadium'){const a=i*1.57;part(g,0xd8d0bd,Math.cos(a)*1.8,.5,Math.sin(a)*1.8,i%2?3:.6,1,i%2?.6:3)}else if(k==='bridge'){part(g,0x8c8f91,-1.5-i*1.3,.5,0,1.3,.15,.9);part(g,0xb0503c,-1.5-i*1.3,.9,0,.15,1.8,.15)}else{part(g,0x6b6f73,1.5,.15,i-1.5,2.5,.3,.7);part(g,0xe0a526,2.2,.9,i-1.5,.15,1.4,.15);part(g,0xe0a526,2.7,1.6,i-1.5,1.1,.12,.12)}}
   if(m.days){const arm=new T.Group();part(arm,0xe0a526,1,0,0,2.4,.1,.1);arm.position.y=3;part(g,0xe0a526,0,1.5,0,.12,3,.12);g.add(arm);cranes.push(arm)}});
  trucks.clear();fleet=lg.routes.filter(q=>q.path.length>1).slice(0,30).map((q,i)=>{const g=new T.Group();part(g,0x35566b,0,.2,.2,.24,.24,.2);part(g,0x6b4b32,0,.14,-.08,.26,.08,.4);part(g,{coconut:0x8a6a3b,cane:0x9cc34a,banana:0xf0d048,coffee:0x5b3524,corn:0xe9b93a,meat:0xb65b55}[q.good]||0xd8cfc0,0,.27,-.08,.22,.18,.32);trucks.add(g);return {g,path:q.path,f:i*1.7,flow:q.flow}});
  overlay();if(!drawer.hidden)list();}
 function list(){const s=get();if(view==='map'){panel.innerHTML=`<div class="lens">${Object.entries(modes).map(([k,v])=>`<button data-mode="${k}" class="${pick.value===k?'on':''}"><small>${v}</small></button>`).join('')}</div><p class="legend">${pick.value==='jam'?'Hijau lancar, merah macet.':pick.value==='smog'?'Hijau bersih, merah tercemar.':'Hijau baik, merah kurang.'}</p>`;return}if(view!=='profit'){panel.innerHTML=viewHTML(s,view);return}
  const rows=s.buildings.filter(b=>b.ledger||b.build).map(b=>({b,r:report(s,b)})).sort((a,c)=>c.r.profit-a.r.profit);
  panel.innerHTML=`<p>Estimasi nilai 30 hari terakhir. Material konstruksi: ${s.materials??60}.</p>`+(rows.map(({b,r},i)=>`<article><button data-id="${b.id}">${i===0&&r.profit>0?'★ ':''}${types[b.type].name} #${b.id}<b class="${r.profit<0?'loss':''}">$${r.profit}</b></button>${b.build?`<progress max="${b.build.need}" value="${b.build.done}"></progress>`:''}${open===b.id?`<dl><dt>Pendapatan</dt><dd>$${r.rev}</dd><dt>Biaya operasi</dt><dd>$${r.cost}</dd><dt>Laba</dt><dd>$${r.profit}</dd><dt>Stok nasional</dt><dd>${r.stock??'-'}</dd><dt>Pekerja</dt><dd>${b.build?(b.build.workers||0)+' tukang':r.workers}</dd><dt>Produktivitas</dt><dd>${r.productivity.toFixed(1)} /pekerja/hari</dd><dt>Kelancaran</dt><dd>${Math.round(r.flow*100)}%</dd></dl>`:''}</article>`).join('')||'<p>Belum ada data. Jalankan waktu permainan.</p>')}
 panel.onclick=e=>{const m=e.target.closest('[data-mode]');if(m){pick.value=m.dataset.mode;overlay();list();return}const a=e.target.closest('[data-act]');if(a){const err=act(get(),a.dataset.act,a.dataset.id);stamp='';list();if(err)panel.insertAdjacentHTML('afterbegin',`<p class="loss" role="alert">${err}</p>`);return}const id=+e.target.closest('[data-id]')?.dataset.id;const b=get().buildings.find(b=>b.id===id);if(!b)return;open=open===id?null:id;const [x,z]=cells(b)[0],dx=x-controls.target.x,dz=z-controls.target.z;controls.target.x+=dx;controls.target.z+=dz;controls.object.position.x+=dx;controls.object.position.z+=dz;if(!matchMedia('(max-width:700px)').matches)inspect(id);list()};
  return {frame(t,dt){
  const s=get(),head=world(s).news[0],key=head?head.day+head.title:'';
  if(seen!==null&&key!==seen&&head){document.querySelector('#city-toast')?.remove();const n=document.createElement('div');n.id='city-toast';n.setAttribute('role','status');n.textContent='Warta Fortuna: '+head.title;document.body.append(n);setTimeout(()=>n.remove(),4500);for(const b of launch)if(b.dataset.view==='news')b.classList.add('new');if(!drawer.hidden&&view==='news')list()}seen=key;
  const now=s.day+':'+s.next+':'+s.buildings.map(b=>b.id+(b.build?'c'+b.build.done:'')+level(b)).join();
  if(now!==stamp&&performance.now()-timer>400){stamp=now;timer=performance.now();refresh()}
  for(const g of buildings.children){const b=s.buildings.find(b=>b.id===g.userData.id);if(!b)continue;const full=1+.18*(level(b)-1);g.scale.y=b.build?full*(b.build.up?.75:.12)+full*(b.build.up?.25:.88)*b.build.done/b.build.need:full}
  cranes.forEach((c,i)=>c.rotation.y=Math.sin(t*.8+i)*2);
  for(const v of fleet){v.f+=dt*v.flow*1.2;const n=v.path.length-1,p=v.f%(n*2),u=p>n?n*2-p:p,i=Math.min(n-1,Math.floor(u)),a=v.path[i],b=v.path[i+1],k=u-i,dir=p>n?-1:1;
   v.g.position.set(a.x+(b.x-a.x)*k,.08+Math.abs(Math.sin(t*12+v.f))*.012,a.z+(b.z-a.z)*k);v.g.rotation.y=Math.atan2((b.x-a.x)*dir,(b.z-a.z)*dir)}
 }}}
