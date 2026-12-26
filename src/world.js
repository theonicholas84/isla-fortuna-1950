export const nations={us:'Amerika Serikat',uk:'Inggris',su:'Uni Soviet',br:'Brasil'};
const deal={us:['sugar',40,20],uk:['coffee',40,14],su:['cane',60,8],br:['corn',60,6]};
export const goodName={sugar:'gula',coffee:'kopi',cane:'tebu',corn:'jagung'};
export const megas={dam:['Bendungan Nasional','listrik seluruh pulau',4000],uni:['Universitas Nasional','riset dua kali cepat',3500],stadium:['Stadion Merdeka','hubungan luar negeri membaik',3000],bridge:['Jembatan Antarpulau','nilai ekspor +10%',4500],port:['Pelabuhan Raksasa','nilai ekspor +20%',6000]};
export const date=d=>new Date(Date.UTC(1950,0,1+d)).toLocaleDateString('id-ID',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
export function world(s){return s.world??={rel:{us:50,uk:50,su:50,br:50},contracts:[],debts:[],mega:{},news:[],seen:null}}
export function news(s,title){const w=world(s);w.news.unshift({day:s.day,title});w.news.length=Math.min(w.news.length,150)}
const shift=(w,n,v)=>w.rel[n]=Math.max(0,Math.min(100,w.rel[n]+v));
export function act(s,kind,id){const w=world(s);
 if(kind==='envoy'){if(s.cash<500)return 'Kas tidak cukup';s.cash-=500;shift(w,id,10);news(s,`Utusan presiden diterima di ${nations[id]}`)}
 if(kind==='invest'){if(w.debts.some(d=>d.n===id))return 'Investasi masih berjalan';if(w.rel[id]<40)return 'Hubungan minimal 40';s.cash+=3000;w.debts.push({n:id,left:24});shift(w,id,5);shift(w,id==='su'?'us':'su',-8);news(s,`Modal ${nations[id]} sebesar $3.000 masuk ke republik`)}
 if(kind==='contract'){if(w.contracts.some(c=>c.n===id))return 'Kontrak masih berjalan';if(w.rel[id]<30)return 'Sedang diembargo atau hubungan buruk';w.contracts.push({n:id,left:12,next:s.day+30});news(s,`Kontrak ekspor 12 bulan diteken dengan ${nations[id]}`)}
 if(kind==='mega'){const m=w.mega[id]??={stage:0,days:0},cost=megas[id][2]/4;if(m.days||m.stage>=4)return 'Tahap sedang berjalan atau selesai';if(s.cash<cost)return 'Kas tidak cukup';if((s.materials??60)<20)return 'Butuh 20 material';s.cash-=cost;s.materials=(s.materials??60)-20;m.days=30;news(s,`${megas[id][0]}: tahap ${m.stage+1} dimulai`)}
 return ''}
export const done=(s,id)=>s.world?.mega[id]?.stage===4;
export function worldTick(s){const w=world(s),has=t=>s.tech.done.includes(t);
 for(const c of [...w.contracts])if(s.day>=c.next){const [good,qty,price]=deal[c.n];c.next+=30;c.left--;
  if(s.stock[good]>=qty){s.stock[good]-=qty;s.cash+=qty*price;shift(w,c.n,3)}else{s.cash-=200;shift(w,c.n,-12);news(s,`Pengiriman ${goodName[good]} ke ${nations[c.n]} gagal, denda $200`)}
  if(!c.left){w.contracts.splice(w.contracts.indexOf(c),1);news(s,`Kontrak dengan ${nations[c.n]} berakhir`)}}
 if(s.day%30===0){for(const d of w.debts){s.cash-=170;d.left--}w.debts=w.debts.filter(d=>d.left>0);if(done(s,'stadium')||has('diplomacy'))for(const n in nations)shift(w,n,1)}
 for(const [id,m] of Object.entries(w.mega))if(m.days&&!--m.days){m.stage++;news(s,m.stage===4?`${megas[id][0]} diresmikan presiden`:`${megas[id][0]} mencapai ${m.stage*25}%`)}
 if(done(s,'uni')&&s.tech.active)s.tech.progress+=1;
 const bans=Object.keys(nations).filter(n=>w.rel[n]<20);
 s.exportMod=(1-.12*bans.length)*(done(s,'bridge')?1.1:1)*(done(s,'port')?1.2:1)*(has('containers')?1.1:1);
 const now={tech:s.tech.done.length,built:s.buildings.filter(b=>!b.build&&b.type!=='road'&&b.type!=='asphalt').length,pop:Math.floor(s.pop/25),broke:s.cash<0,bans:bans.join()},old=w.seen;w.seen=now;
 if(!old)return;
 if(now.tech>old.tech)news(s,'Ilmuwan republik menuntaskan riset baru');
 if(now.built>old.built)news(s,`Gedung baru beroperasi, total ${now.built} bangunan`);
 if(now.pop>old.pop)news(s,`Penduduk menembus ${now.pop*25} jiwa`);
 if(now.broke&&!old.broke)news(s,'Kas negara defisit, oposisi mendesak penghematan');
 if(now.bans!==old.bans)news(s,bans.length?`Embargo dari ${bans.map(n=>nations[n]).join(', ')}`:'Seluruh embargo dicabut')}
export function viewHTML(s,view){const w=world(s);
 const btn=(a,id,t)=>`<button data-act="${a}" data-id="${id}">${t}</button>`;
 if(view==='world')return '<p>Investasi: terima $3.000, cicil $170 selama 24 bulan. Di bawah 20, negara itu mengembargo (ekspor −12%).</p>'+Object.entries(nations).map(([k,n])=>{const [g,q,p]=deal[k],c=w.contracts.find(c=>c.n===k);return `<article class="card"><h4>${n}<b>${w.rel[k]<20?'Embargo':w.rel[k]}</b></h4><meter min="0" max="100" low="30" high="60" optimum="90" value="${w.rel[k]}"></meter><p>${q} ${goodName[g]}/bulan @$${p}${c?`, sisa ${c.left} bulan`:''}</p>${btn('envoy',k,'Kirim utusan $500')}${btn('invest',k,'Terima investasi')}${btn('contract',k,'Teken kontrak')}</article>`}).join('');
 if(view==='mega')return Object.entries(megas).map(([k,[n,effect,cost]])=>{const m=w.mega[k]||{stage:0,days:0};return `<article class="card"><h4>${n}<b>${m.stage}/4</b></h4><progress max="120" value="${m.stage*30+(m.days?30-m.days:0)}"></progress><p>Hasil: ${effect}. Tiap tahap $${cost/4}, 20 material, 30 hari.</p>${m.stage<4&&!m.days?btn('mega',k,'Bangun tahap berikutnya'):''}</article>`}).join('');
 let year='';return '<h3>Warta Fortuna</h3><p>Arsip sejarah kepresidenan</p>'+(w.news.map(n=>{const y=date(n.day).slice(-4),head=y!==year?`<h4>Tahun ${year=y}</h4>`:'';return head+`<article class="clip"><small>${date(n.day)}</small><div>${n.title}</div></article>`}).join('')||'<p>Belum ada berita.</p>')}
