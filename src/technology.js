export const techs=[
{id:'survey',name:'Survei Wilayah',days:0,req:[],unlocks:['shack','house','coconut','cane','corn','market','road','office','warehouse']},
{id:'agriculture',name:'Agrikultur Modern',days:12,req:['survey'],unlocks:['banana','coffee','ranch']},
{id:'civil',name:'Administrasi Sipil',days:10,req:['survey'],unlocks:['police','school','park','radio','newspaper']},
{id:'trade',name:'Perdagangan Maritim',days:14,req:['survey'],unlocks:['port','shop','dealer']},
{id:'industry',name:'Mekanisasi Industri',days:22,req:['agriculture','trade'],unlocks:['mill','roaster','oil']},
{id:'engineering',name:'Teknik Sipil',days:18,req:['civil'],unlocks:['asphalt','villa','plaza','monument']},
{id:'welfare',name:'Kesejahteraan Publik',days:20,req:['civil'],unlocks:['clinic','apartment']},
{id:'tourism',name:'Ekonomi Jasa',days:28,req:['trade','engineering'],unlocks:['restaurant','hotel']},
{id:'housing',name:'Perencanaan Kota',days:20,req:['engineering'],unlocks:['bungalow','terrace','fountain']},
{id:'food',name:'Teknologi Pangan',days:24,req:['industry'],unlocks:['pineapple','cattle','cannery','bakery']},
{id:'medicine',name:'Institusi Modern',days:26,req:['welfare'],unlocks:['hospital','college','ministry','station']},
{id:'logistics',name:'Logistik Modern',days:25,req:['engineering','trade'],unlocks:['depot','pier','lighthouse','refinery']},
{id:'leisure',name:'Rekreasi Tropis',days:30,req:['tourism','housing'],unlocks:['cinema','resort','garden']}
];
export const requirement=type=>techs.find(t=>t.unlocks.includes(type));
export const unlocked=(s,type)=>!requirement(type)||s.tech.done.includes(requirement(type).id);
export function research(s,id){const t=techs.find(t=>t.id===id);if(!t||s.tech.done.includes(id)||!t.req.every(r=>s.tech.done.includes(r)))return false;if(s.tech.active===id)return true;s.tech.active=id;s.tech.progress=0;return true}
export function researchTick(s){const t=techs.find(t=>t.id===s.tech.active);if(!t)return;if(++s.tech.progress>=t.days){s.tech.done.push(t.id);s.tech.active=null;s.tech.progress=0;return t.name}}
