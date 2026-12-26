import * as T from 'three';
import {part} from './models.js';
import {land} from './simulation.js';
export function living(scene,renderer,sun,sky,trees){
 const sea=new T.Group();scene.add(sea);const waves=[];
 for(let x=-19;x<=19;x++)for(let z=-15;z<=15;z++){if(land(x,z)||![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>land(x+a,z+b)))continue;const m=part(sea,0xc5eee0,x,-.37,z,.65,.025,.10);m.castShadow=false;waves.push(m)}
 const ship=new T.Group();scene.add(ship);part(ship,0x324c58,0,.05,0,.85,.35,2.6);part(ship,0xb45d43,0,.24,0,.8,.12,2.4);part(ship,0xf2e3c4,0,.55,-.7,.65,.55,.65);part(ship,0x333e40,0,.98,-.7,.19,.35,.19);for(let i=0;i<3;i++)part(ship,0xbca06d,0,.43,.05+i*.48,.62,.35,.43);
 const lamps=new T.Group();scene.add(lamps);let sig='';let shipDay=-1,shipStart=0;const glow=new T.MeshBasicMaterial({color:0xffd58a});const bulb=new T.BoxGeometry(.12,.12,.12);let lights=[];let quality='medium';let cycle=true;
 function settings(q,c){quality=q;cycle=c;renderer.setPixelRatio(Math.min(devicePixelRatio,q==='low'?1:q==='high'?2:1.5));renderer.shadowMap.enabled=q!=='low';}
 function update(s,t){const phase=cycle?(t/100+.25)%1:.25;const daylight=Math.max(.12,Math.sin(phase*Math.PI*2));sun.intensity=.25+2.25*daylight;sky.intensity=.55+1.65*daylight;scene.background.set(0x172d48).lerp(new T.Color(0x9bd3d5),daylight);scene.fog.color.copy(scene.background);for(const [i,g] of [...trees.values()].entries())g.rotation.z=Math.sin(t*1.3+i)*.025;waves.forEach((m,i)=>{m.scale.x=.45+.22*Math.sin(t*2+i);m.visible=quality!=='low'});
 const ports=s.buildings.filter(b=>['port','pier','customs'].includes(b.type));ship.visible=ports.length>0;if(ship.visible){const p=ports[0];let dx=p.x,dz=p.z;if(Math.abs(dx)+Math.abs(dz)<1)dx=1;const len=Math.hypot(dx,dz);dx/=len;dz/=len;let near=3;while(near<40&&land(Math.round(p.x+dx*near),Math.round(p.z+dz*near)))near++;if(shipDay!==s.day){shipDay=s.day;shipStart=t;}const phase=(s.day%7+Math.min(.999,Math.max(0,(t-shipStart)/2)))/7;const f=(1+Math.cos(2*Math.PI*phase))/2;ship.position.set(p.x+dx*(near+2+f*15),-.25+Math.sin(t*2)*.025,p.z+dz*(near+2+f*15));ship.rotation.y=Math.atan2(dx,dz)+(s.day%7>=3.5?0:Math.PI)}
 const roads=s.buildings.filter(b=>b.type==='asphalt');const key=roads.map(b=>b.id).join(',');if(key!==sig){sig=key;lamps.clear();lights=[];roads.filter((_,i)=>i%3===0).slice(0,60).forEach(b=>{part(lamps,0x4c5550,b.x+.4,.45,b.z+.4,.045,.9,.045);const m=new T.Mesh(bulb,glow);m.position.set(b.x+.4,.93,b.z+.4);lamps.add(m);lights.push(m)})}glow.color.set(daylight<.4?0xffd58a:0x777d72);}
 return {update,settings};
}
