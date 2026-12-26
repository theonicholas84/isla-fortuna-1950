export const laws=[{id:'ration',name:'Cadangan Pangan Nasional',desc:'Sisakan 8 unit pangan sebelum ekspor.'},{id:'lowtax',name:'Keringanan Pajak Rakyat',desc:'Tarif efektif pajak turun 5 poin.'},{id:'export',name:'Prioritas Ekspor',desc:'Kapasitas perdagangan naik 20%.'}];
export const activeLaw=(s,id)=>!!s.laws?.[id];
export function toggleLaw(s,id){if(!laws.some(l=>l.id===id))return false;s.laws??={};s.laws[id]=!s.laws[id];return true;}
