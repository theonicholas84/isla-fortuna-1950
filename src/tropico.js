export const factions={kapitalis:'Kapitalis',buruh:'Buruh',ulama:'Ulama',militer:'Militer'};
export const edicts={
 makan:{name:'Makan gratis',cost:6,fx:{buruh:1,kapitalis:-.5}},
 pajak:{name:'Surga investor',cost:4,fx:{kapitalis:1,buruh:-.6}},
 libur:{name:'Festival keagamaan',cost:3,fx:{ulama:1,militer:-.3}},
 parade:{name:'Gaji tambahan tentara',cost:5,fx:{militer:1,ulama:-.3}},
 bayi:{name:'Bonus bayi (kelahiran 2×)',cost:7,fx:{ulama:.4,kapitalis:-.3}},
 wisata:{name:'Promosi wisata',cost:5,income:9,fx:{kapitalis:.4,ulama:-.5}}
};
export const missions=[
 {id:'desa',name:'Desa yang ramai',desc:'Capai 30 warga',ok:s=>s.pop>=30,reward:400},
 {id:'kas',name:'Brankas penuh',desc:'Kumpulkan kas $5.000',ok:s=>s.cash>=5000,reward:600},
 {id:'akur',name:'Semua senang',desc:'Semua faksi minimal 60',ok:s=>Object.values(isle(s).mood).every(v=>v>=60),reward:800}
];
export const powers={as:'Amerika Serikat',us:'Uni Soviet'};
export const isle=s=>s.isle??={mood:{kapitalis:50,buruh:50,ulama:50,militer:50},on:{},rel:{as:50,us:50},aidAt:0,swiss:0,day:s.day,vote:s.day+120,done:[],news:[]};
const clamp=v=>Math.max(0,Math.min(100,v));
export const score=(s,support)=>{const m=Object.values(isle(s).mood);return Math.round(clamp((support+m.reduce((a,b)=>a+b,0)/m.length)/2))};
export function tick(s,support){const g=isle(s);if(s.day<g.day)g.day=s.day;
 while(g.day<s.day){g.day++;
  for(const k in g.mood)g.mood[k]+=(50-g.mood[k])*.02;
  for(const k in g.on){const e=edicts[k];if(s.cash<e.cost){delete g.on[k];g.news.unshift(`${e.name} dihentikan: kas tidak cukup.`);continue}s.cash+=(e.income||0)-e.cost;for(const f in e.fx)g.mood[f]=clamp(g.mood[f]+e.fx[f])}
  if(g.day>=g.vote){const v=score(s,support),win=v>=50;g.vote=g.day+120;if(!win){s.cash=Math.floor(s.cash*.7);for(const k in g.mood)g.mood[k]=50}g.news.unshift(win?`Menang pemilu dengan ${v}% suara.`:`Kalah pemilu (${v}%). Kerusuhan menguras 30% kas.`)}
 }}
export function toggle(s,k){const g=isle(s);if(!edicts[k])return;if(g.on[k])delete g.on[k];else g.on[k]=true}
export function aid(s,k){const g=isle(s),o=k==='as'?'us':'as';if(!powers[k]||s.day<g.aidAt)return false;s.cash+=Math.round(g.rel[k]*6);g.rel[k]=clamp(g.rel[k]+8);g.rel[o]=clamp(g.rel[o]-12);g.aidAt=s.day+30;return true}
export function swiss(s){if(s.cash<500)return false;s.cash-=500;const g=isle(s);g.swiss+=500;g.mood.buruh=clamp(g.mood.buruh-6);return true}
export function claim(s,id){const g=isle(s),m=missions.find(x=>x.id===id);if(!m||g.done.includes(id)||!m.ok(s))return false;g.done.push(id);s.cash+=m.reward;return true}
export function view(s,tab,support,meter){const g=isle(s);
 if(tab==='faksi')return `<p class="n-note">Pemilu dalam ${g.vote-s.day} hari. Perkiraan suara ${score(s,support)}% (menang mulai 50%).</p>`+Object.entries(factions).map(([k,n])=>meter(n,g.mood[k])).join('')+g.news.slice(0,5).map(n=>`<p>${n}</p>`).join('');
 if(tab==='dekrit')return Object.entries(edicts).map(([k,e])=>`<article><h3>${e.name}</h3><p>Biaya $${e.cost}/hari${e.income?`, pemasukan $${e.income}/hari`:''}. ${Object.entries(e.fx).map(([f,v])=>factions[f]+(v>0?' naik':' turun')).join(', ')}.</p><button data-t="toggle:${k}" class="${g.on[k]?'active':''}" aria-pressed="${!!g.on[k]}">${g.on[k]?'Aktif, ketuk untuk cabut':'Berlakukan'}</button></article>`).join('');
 if(tab==='dunia'){const w=Math.max(0,g.aidAt-s.day);return Object.entries(powers).map(([k,n])=>`<article>${meter(n,g.rel[k])}<button data-t="aid:${k}" ${w?'disabled':''}>${w?`Tunggu ${w} hari`:`Minta bantuan $${Math.round(g.rel[k]*6)}`}</button></article>`).join('')+`<article><h3>Rekening Swiss: $${g.swiss}</h3><p>Pindahkan uang negara ke kantong pribadi. Buruh tidak suka.</p><button data-t="swiss" ${s.cash<500?'disabled':''}>Pindahkan $500</button></article>`}
 return missions.map(m=>{const d=g.done.includes(m.id);return `<article><h3>${m.name}</h3><p>${m.desc}. Hadiah $${m.reward}.</p><button data-t="claim:${m.id}" ${d||!m.ok(s)?'disabled':''}>${d?'Selesai':'Ambil hadiah'}</button></article>`}).join('')}
export const act={toggle,aid,swiss,claim};
