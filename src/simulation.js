import {finance,recordFinance} from './finance.js';
import {scenarios,campaign} from './campaign.js';
import {politicsTick} from './politics.js';
import {mobilityTick} from './mobility.js';
import {society} from './society.js';
import {initialEconomy,economyTick} from './economy.js';
import {unlocked,researchTick} from './technology.js';
import {isRoad} from './roads.js';
export const types={house:{name:'Rumah',cost:450,w:1,d:1,homes:6,jobs:0},office:{name:'Kantor',cost:1200,w:2,d:2,jobs:3},coconut:{name:'Kelapa',cost:650,w:2,d:2,jobs:4,goods:'coconut'},cane:{name:'Tebu',cost:700,w:2,d:2,jobs:5,goods:'cane'},market:{name:'Pasar',cost:600,w:1,d:1,jobs:2},warehouse:{name:'Gudang',cost:800,w:2,d:1,jobs:2},port:{name:'Pelabuhan',cost:1500,w:2,d:2,jobs:4},road:{name:'Jalan',cost:40,w:1,d:1,jobs:0}};
const extra={
 generator:['Pembangkit Listrik',1500,2,2,0,4,'Infrastruktur','Memasok listrik ke bangunan sekitarnya.'],
 dealer:['Dealer Mobil',1600,2,2,0,2,'Komersial','Menjual mobil kepada warga yang mampu; membutuhkan pekerja dan akses jalan.'],
 palace:['Istana Kepresidenan',0,5,5,0,0,'Pemerintahan','Pusat kekuasaan; tidak dapat dibongkar.'],
 villa:['Vila Kolonial',1100,2,2,10,0,'Hunian','Hunian luas untuk 10 warga.'], apartment:['Apartemen',1600,2,2,24,0,'Hunian','Hunian padat untuk 24 warga.'], shack:['Rumah Sederhana',180,1,1,3,0,'Hunian','Hunian murah untuk 3 warga.'],
 banana:['Kebun Pisang',550,2,2,0,4,'Pertanian','Menghasilkan pisang.','banana'], coffee:['Kebun Kopi',850,2,2,0,4,'Pertanian','Menghasilkan kopi.','coffee'], corn:['Ladang Jagung',500,2,2,0,3,'Pertanian','Menghasilkan jagung.','corn'], ranch:['Peternakan',950,3,2,0,4,'Pertanian','Menghasilkan daging.','meat'],
 mill:['Pabrik Gula',1800,2,2,0,5,'Industri','Mengolah tebu menjadi gula.'], roaster:['Pabrik Kopi',1600,2,2,0,4,'Industri','Mengolah kopi menjadi kopi panggang.'], oil:['Pabrik Minyak Kelapa',1700,2,2,0,4,'Industri','Mengolah kelapa menjadi minyak.'],
 shop:['Toko',500,1,1,0,2,'Komersial','Menghasilkan pendapatan dari warga.'], restaurant:['Restoran',900,2,1,0,3,'Komersial','Menghasilkan pendapatan dari warga.'], hotel:['Hotel Kolonial',2400,3,2,0,6,'Komersial','Menghasilkan pendapatan domestik; turis belum disimulasikan.'],
 clinic:['Klinik',1000,2,1,0,3,'Layanan','Menambah kapasitas layanan kesehatan.'], school:['Sekolah',1300,2,2,0,4,'Layanan','Menambah kapasitas pendidikan.'], police:['Kantor Polisi',1100,2,1,0,3,'Pemerintahan','Menambah kapasitas keamanan.'], barracks:['Barak',1500,2,2,0,5,'Pemerintahan','Menambah kapasitas keamanan.'], park:['Taman Kota',250,1,1,0,0,'Infrastruktur','Menambah ruang hijau.'], plaza:['Alun-alun',650,2,2,0,0,'Infrastruktur','Menambah ruang publik.']};
Object.assign(extra,{
 bungalow:['Bungalow',800,2,1,8,0,'Hunian','Hunian tropis untuk 8 warga.'], terrace:['Rumah Deret',1400,3,1,18,0,'Hunian','Hunian padat.'],
 pineapple:['Kebun Nanas',600,2,2,0,4,'Pertanian','Menghasilkan buah pangan.','banana'], cattle:['Peternakan Sapi',1200,3,3,0,6,'Pertanian','Menghasilkan daging.','meat'],
 cannery:['Pabrik Makanan',2200,3,2,0,6,'Industri','Mengolah jagung menjadi makanan kaleng.'], refinery:['Penyulingan Gula',2600,3,2,0,7,'Industri','Mengolah tebu menjadi gula.'],
 bakery:['Toko Roti',650,1,1,0,2,'Komersial','Layanan komersial.'], cinema:['Bioskop',1800,2,2,0,4,'Komersial','Layanan hiburan.'], resort:['Resor Pantai',3200,3,3,0,8,'Komersial','Layanan penginapan domestik.'],
 hospital:['Rumah Sakit',3000,3,2,0,8,'Layanan','Kapasitas kesehatan 32.'], college:['Perguruan Tinggi',2800,3,2,0,7,'Layanan','Kapasitas pendidikan 28.'],
 ministry:['Kementerian',2400,3,2,0,6,'Pemerintahan','Administrasi negara.'], station:['Pos Keamanan',700,1,1,0,2,'Pemerintahan','Kapasitas keamanan 8.'],
 depot:['Depot Logistik',1800,3,2,0,3,'Infrastruktur','Menambah kapasitas stok 160.'], fountain:['Air Mancur',400,1,1,0,0,'Infrastruktur','Dekorasi ruang publik.'], lighthouse:['Mercusuar',900,1,1,0,0,'Infrastruktur','Penanda pesisir dekoratif.'], garden:['Kebun Raya',950,3,2,0,0,'Infrastruktur','Ruang hijau.'],
 pier:['Dermaga Dagang',2200,3,2,0,6,'Infrastruktur','Kapasitas perdagangan.']});
Object.assign(extra,{radio:['Radio Nasional',950,2,1,0,3,'Pemerintahan','Siaran nasional meningkatkan dukungan.'],monument:['Monumen Presiden',700,1,1,0,0,'Infrastruktur','Monumen untuk memperindah kota.'],newspaper:['Percetakan Koran',850,2,1,0,2,'Komersial','Layanan penerbitan domestik.']});
for(const [id,[name,cost,w,d,homes,jobs,category,desc,goods]] of Object.entries(extra))types[id]={name,cost,w,d,homes,jobs,category,desc,goods};
for(const [category,ids] of Object.entries({Hunian:['house'],Pemerintahan:['office'],Pertanian:['coconut','cane'],Komersial:['market'],Infrastruktur:['warehouse','port','road']}))for(const id of ids)types[id].category=category;
types.road.name='Jalan Tanah';types.road.desc='Jalan tanah yang terhubung otomatis.';types.asphalt={name:'Jalan Aspal',cost:100,w:1,d:1,jobs:0,category:'Infrastruktur',desc:'Jalan beraspal; dapat menggantikan jalan tanah.'};
Object.assign(types,{
 townhouse:{name:'Rumah Kota',cost:1900,w:2,d:2,homes:30,category:'Hunian'},
 orchard:{name:'Kebun Buah',cost:950,w:2,d:2,jobs:5,goods:'banana',category:'Pertanian'},
 dairy:{name:'Peternakan Susu',cost:1600,w:3,d:2,jobs:6,goods:'meat',category:'Pertanian'},
 foodworks:{name:'Pabrik Pangan Modern',cost:3500,w:3,d:3,jobs:9,category:'Industri'},
 sugarworks:{name:'Kompleks Gula',cost:3800,w:3,d:3,jobs:10,category:'Industri'},
 emporium:{name:'Pusat Perbelanjaan',cost:2400,w:3,d:2,jobs:7,category:'Komersial'},
 academy:{name:'Akademi Nasional',cost:3600,w:3,d:3,jobs:8,category:'Layanan'},
 medical:{name:'Pusat Medis',cost:4200,w:3,d:3,jobs:10,category:'Layanan'},
 customs:{name:'Terminal Ekspor',cost:3400,w:3,d:2,jobs:8,category:'Infrastruktur'},
 storage:{name:'Gudang Besar',cost:2600,w:3,d:2,jobs:3,category:'Infrastruktur'},
 courthouse:{name:'Gedung Pengadilan',cost:2200,w:2,d:2,jobs:5,category:'Pemerintahan'},
 promenade:{name:'Taman Boulevard',cost:1100,w:3,d:1,jobs:0,category:'Infrastruktur'} });
types.taxoffice={name:'Kantor Pajak',cost:0,w:2,d:2,jobs:0,category:'Pemerintahan',desc:'Pemungutan pajak bulanan.'};
for(const [id,name,cost,w,d,homes,jobs,category,desc,perk] of [
['flats','Rusun Rakyat',1500,2,2,28,0,'Hunian','Hunian padat.'],
['cabaret','Kabaret',1400,2,2,0,6,'Komersial','Pemasukan malam.',{income:8,mood:{ulama:-.3}}],
['cathedral','Katedral',2200,2,3,0,5,'Layanan','Menenangkan Ulama.',{mood:{ulama:.8}}],
['barracks','Barak Militer',1600,2,2,0,8,'Pemerintahan','Menyenangkan Militer.',{mood:{militer:.8}}],
['union','Balai Serikat',900,2,1,0,4,'Layanan','Menyenangkan Buruh.',{mood:{buruh:.8}}],
['bank','Bank Pulau',2000,2,2,0,6,'Komersial','Pemasukan dan Kapitalis.',{income:10,mood:{kapitalis:.5}}],
['airport','Bandara',4500,4,3,0,12,'Infrastruktur','Membawa turis.',{income:30}],
['fort','Benteng Tua',1800,3,3,0,4,'Pemerintahan','Wisata sejarah.',{income:7,mood:{militer:.3}}],
['tv','Stasiun TV',2400,2,2,0,6,'Pemerintahan','Propaganda untuk semua.',{mood:{buruh:.2,ulama:.2,militer:.2,kapitalis:.2}}],
['beach','Pantai Wisata',1100,3,2,0,4,'Komersial','Turis berjemur.',{income:9}],
['power','Pembangkit Listrik',3000,3,2,0,10,'Industri','Mendukung pengusaha.',{mood:{kapitalis:.7}}]
])types[id]={name,cost,w,d,homes,jobs,category,desc,perk};
export const level=b=>b.level||1;
export const effective=(b,typesMap=types)=>{const t=typesMap[b.type],f=1+.5*(level(b)-1);return {...t,homes:b.build?0:Math.ceil((t.homes||0)*f),jobs:b.build?0:Math.ceil((t.jobs||0)*f)};};
export function upgradeCost(b){return Math.ceil(Math.max(500,types[b.type].cost)*.6*level(b));}
export function upgrade(s,id){const b=s.buildings.find(b=>b.id===id);if(!b)return 'Bangunan tidak ditemukan';if(isRoad(b.type))return 'Gunakan jalan aspal';if(level(b)>=3)return 'Level maksimum';if(!s.tech.done.includes(level(b)===1?'modernization':'advanced'))return 'Riset modernisasi diperlukan';const cost=upgradeCost(b);if(s.cash<cost)return 'Kas tidak cukup';s.cash-=cost;b.level=level(b)+1;return '';}
export const recipes={mill:['cane','sugar'],roaster:['coffee','roastedCoffee'],oil:['coconut','oil'],cannery:['corn','canned'],refinery:['cane','sugar'],foodworks:['corn','canned'],sugarworks:['cane','sugar']};
export const fresh=(scenario='standard')=>({campaign:{scenario,claimed:[]},economy:initialEconomy(),tech:{done:['survey'],active:null,progress:0},cash:scenarios[scenario].cash,day:0,pop:scenarios[scenario].pop,buildings:[{type:'palace',x:-2,z:-2,rot:0,id:1},{type:'port',...starterPort(),rot:0,id:2},{type:'taxoffice',x:-5,z:-2,rot:0,id:3}],stock:Object.fromEntries(['coconut','cane','banana','coffee','corn','meat','sugar','roastedCoffee','oil','canned'].map(k=>[k,0])),next:4});
export function land(x,z){return (x/24)**2+(z/18)**2 < 1+0.08*Math.sin(x*.6)*Math.cos(z*.5)}
function starterPort(){for(let x=17;x<27;x++)for(let z=-5;z<6;z++){const c=cells({type:'port',x,z,rot:0});if(c.every(([a,b])=>land(a,b))&&c.some(([a,b])=>!land(a+1,b)))return {x,z};}throw Error('No coast');}
export function cells(b){const t=types[b.type],w=b.rot%2?t.d:t.w,d=b.rot%2?t.w:t.d;return Array.from({length:w*d},(_,i)=>[b.x+i%w,b.z+Math.floor(i/w)])}
export function validate(s,b){if(!types[b.type]||!Number.isInteger(b.x)||!Number.isInteger(b.z)||!Number.isInteger(b.rot))return 'Lokasi tidak valid';if(b.type==='taxoffice'&&s.buildings.some(o=>o.type==='taxoffice'))return 'Kantor pajak sudah tersedia';if(b.type==='palace')return 'Istana sudah tersedia';if(!unlocked(s,b.type))return 'Teknologi belum terbuka';if(s.cash<types[b.type].cost)return 'Kas tidak cukup';const c=cells(b);if(c.some(([x,z])=>!land(x,z)))return 'Harus di daratan';if(['port','pier','lighthouse','customs'].includes(b.type)&&!c.some(([x,z])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!land(x+a,z+b))))return 'Pelabuhan harus di tepi pantai';if(s.buildings.some(o=>!(b.type==='asphalt'&&o.type==='road'&&o.x===b.x&&o.z===b.z)&&cells(o).some(([x,z])=>c.some(([a,b])=>a===x&&b===z))))return 'Lokasi terisi';return ''}
export function place(s,b){const error=validate(s,b);if(error)return error;s.cash-=types[b.type].cost;if(b.type==='asphalt')s.buildings=s.buildings.filter(o=>!(o.type==='road'&&o.x===b.x&&o.z===b.z));s.buildings.push({...b,id:s.next++});return ''}
export function demolish(s,id){s.buildings=s.buildings.filter(b=>b.id!==id||['palace','taxoffice'].includes(b.type))}
export function metrics(s){let homes=0,jobs=0;for(const b of s.buildings){homes+=effective(b).homes;jobs+=effective(b).jobs}const count=t=>s.buildings.filter(b=>b.type===t&&!b.build).reduce((n,b)=>n+1+.5*(level(b)-1),0);return {health:count('clinic')*12+count('hospital')*32+count('medical')*40,education:count('school')*16+count('college')*28+count('academy')*32,security:count('police')*12+count('barracks')*20+count('station')*8,green:count('park')+4*count('plaza')+count('fountain')+6*count('garden')+count('promenade')*4,homes,jobs,workers:Math.min(s.pop,jobs),housed:Math.min(s.pop,homes)}}
export function tick(s){recordFinance(s);s.day++;researchTick(s);const m=metrics(s);economyTick(s,types,recipes);recordFinance(s);mobilityTick(s);s.history=(s.history||[]).concat(s.economy.balance).slice(-30);const a=society(s,types);politicsTick(s,a);if(s.day%3===0&&s.pop<m.homes&&a.food>=.75&&a.living>=45&&m.jobs>s.pop*.6)s.pop++;if(s.day%10===0&&a.food<.25&&s.pop>6)s.pop--;}
export function encode(s){return JSON.stringify({version:4,state:s})}export function decode(raw){const o=JSON.parse(raw);if(o.version!==4||!o.state||!Array.isArray(o.state.buildings)||!Number.isFinite(o.state.cash)||!o.state.stock||!Number.isFinite(o.state.day)||!Number.isFinite(o.state.pop)||!Number.isFinite(o.state.next)||o.state.buildings.some(b=>!types[b.type]||!Number.isInteger(b.x)||!Number.isInteger(b.z)||!Number.isInteger(b.rot)))throw Error('Save tidak valid');if(!o.state.tech||!Array.isArray(o.state.tech.done))throw Error('Save teknologi tidak valid');if(!o.state.economy)throw Error('Save ekonomi tidak valid');o.state.stock.canned??=0;for(const b of o.state.buildings)if(b.type==='port'&&!cells(b).some(([x,z])=>!land(x+1,z)))Object.assign(b,starterPort(),{rot:0});o.state.economy.prices.canned??=16;if(!o.state.buildings.some(b=>b.type==='taxoffice')){const b={type:'taxoffice',x:-5,z:-2,rot:0};if(!validate(o.state,b))place(o.state,b);}return o.state}
