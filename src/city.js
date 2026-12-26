import {types,cells,recipes,level} from './simulation.js';
import {worldTick,done} from './world.js';
import {isRoad,roadRoute} from './roads.js';
const need=b=>Math.max(4,Math.min(30,Math.ceil(types[b.type].cost/100)));
export function startBuild(b,up){if(b&&!isRoad(b.type))b.build={done:0,need:need(b)*(up?level(b):1),up:!!up};}
const at=b=>cells(b)[0];
export const dist=(a,b)=>Math.abs(at(a)[0]-at(b)[0])+Math.abs(at(a)[1]-at(b)[1]);
const near=(s,b,list,r)=>!b.build&&s.buildings.some(o=>!o.build&&list.includes(o.type)&&dist(o,b)<=r);
export const powered=(s,b)=>done(s,'dam')||near(s,b,['palace'],9)||near(s,b,['generator'],11);
export function logistics(s){
 const roads=s.buildings.filter(o=>isRoad(o.type)),by=new Map(roads.map(r=>[r.x+','+r.z,r]));
 const access=b=>{for(const [x,z] of cells(b))for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const r=by.get((x+dx)+','+(z+dz));if(r)return r}};
 const hubs=s.buildings.filter(b=>!b.build&&['warehouse','port','pier'].includes(b.type)),load={},routes=[];
 for(const b of s.buildings){const good=types[b.type].goods,rec=recipes[b.type];if(b.build||!(good||rec))continue;
  const plants=good?s.buildings.filter(o=>!o.build&&recipes[o.type]?.[0]===good):[],from=access(b);let path=[];
  for(const list of [plants,hubs]){for(const d of [...list].sort((a,c)=>dist(b,a)-dist(b,c))){const to=access(d);if(from&&to)path=roadRoute(roads,from,to);if(path.length)break}if(path.length)break}
  if(path.length)for(const r of path)load[r.id]=(load[r.id]||0)+1;
  routes.push({b,path,good:good||rec[1]});}
 const jam={};for(const r of roads)jam[r.id]=(load[r.id]||0)/(r.type==='asphalt'?8:4);
 for(const q of routes){const worst=Math.max(0,...q.path.map(r=>jam[r.id]));q.flow=!q.path.length?.5:worst>1?Math.max(.6,1/worst):1;if(recipes[q.b.type]&&!powered(s,q.b))q.flow*=.75;}
 return {routes,jam,roads};}
export function cityTick(s){
 const sites=s.buildings.filter(b=>b.build);s.materials??=60;
 const idle=s.pop-s.buildings.reduce((n,b)=>n+(s.economy.employment?.[b.id]||0),0);
 for(const b of sites){const w=Math.max(1,Math.min(4,Math.floor(idle/sites.length)));
  if(s.materials<w&&s.cash>=50){s.cash-=50;s.materials+=10}
  const used=Math.min(w,s.materials);s.materials-=used;b.build.done+=used*(s.tech.done.includes('cranes')?1.5:1);b.build.workers=used;
  if(b.build.done>=b.build.need)delete b.build;}
 for(const q of logistics(s).routes)q.b.flow=q.flow;
 const has=t=>s.tech.done.includes(t);for(const b of s.buildings)b.boost=types[b.type].goods?(has('irrigation')?1.2:1)*(has('fertilizer')?1.15:1):recipes[b.type]&&has('assembly')?1.2:1;
 worldTick(s);}
export function report(s,b){
 const h=b.ledger||[],sum=i=>Math.round(h.reduce((n,d)=>n+d[i],0));
 const workers=s.economy.employment?.[b.id]||0,good=types[b.type].goods||recipes[b.type]?.[1];
 const rev=sum(0),cost=sum(1),out=sum(2);
 return {rev,cost,profit:rev-cost,workers,good,stock:good?Math.floor(s.stock[good]):null,productivity:workers&&h.length?out/h.length/workers:0,flow:b.flow??1,days:h.length};}
