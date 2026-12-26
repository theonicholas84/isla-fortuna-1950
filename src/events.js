import {isle} from './tropico.js';
export const events=[
 {who:'🧔',name:'Kapten kapal',text:'Muatan rum saya tak punya surat. Mau dibongkar di pelabuhan Anda?',a:['Terima diam-diam',500,{ulama:-10}],b:['Sita muatannya',150,{militer:8,kapitalis:-6}]},
 {who:'👷‍♀️',name:'Ketua buruh',text:'Upah naik, Presiden, atau kami mogok sambil bernyanyi.',a:['Naikkan upah',-300,{buruh:15,kapitalis:-5}],b:['Kirim tentara',0,{buruh:-15,militer:6}]},
 {who:'🎬',name:'Sutradara asing',text:'Pulau Anda cocok untuk film monster. Boleh kami syuting?',a:['Silakan syuting',350,{ulama:-6,kapitalis:6}],b:['Tolak dengan anggun',0,{ulama:8}]},
 {who:'👵',name:'Nenek Rosa',text:'Atap balai doa bocor. Tuhan melihat, rakyat juga.',a:['Perbaiki atapnya',-200,{ulama:14}],b:['Kirim ember',-10,{ulama:-8,buruh:-3}]},
 {who:'🎖️',name:'Jenderal Bravo',text:'Tentara butuh seragam baru dengan lebih banyak medali.',a:['Belikan medali',-250,{militer:14,buruh:-4}],b:['Medali kardus',-20,{militer:-9}]}
];
export function choose(s,i,key){const e=events[i],c=e?.[key];if(!c||s.cash+c[1]<0)return false;s.cash+=c[1];const m=isle(s).mood;for(const f in c[2])m[f]=Math.max(0,Math.min(100,m[f]+c[2][f]));isle(s).news.unshift(`${e.name}: ${c[0]}.`);return true}
