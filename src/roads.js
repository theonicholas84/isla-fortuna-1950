export const isRoad=t=>t==='road'||t==='asphalt';
export const directions=[[0,-1],[1,0],[0,1],[-1,0]];
export function roadMask(b,all){return directions.map(([dx,dz])=>all.some(o=>isRoad(o.type)&&o.x===b.x+dx&&o.z===b.z+dz))}
export function roadRoute(all,a,b){const roads=new Map(all.filter(o=>isRoad(o.type)).map(o=>[`${o.x},${o.z}`,o]));const key=o=>`${o.x},${o.z}`;if(!a||!b)return [];const queue=[a],prev=new Map([[key(a),null]]);for(let i=0;i<queue.length;i++){const p=queue[i];if(key(p)===key(b)){const out=[];let k=key(p);while(k!==null){out.unshift(roads.get(k));k=prev.get(k)}return out}for(const [dx,dz] of directions){const k=`${p.x+dx},${p.z+dz}`;if(roads.has(k)&&!prev.has(k)){prev.set(k,key(p));queue.push(roads.get(k))}}}return []}
