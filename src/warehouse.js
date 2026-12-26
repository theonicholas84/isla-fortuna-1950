export function warehouseCapacity(s){return 20+s.buildings.reduce((n,b)=>n+Math.round(({warehouse:80,depot:160,storage:240,port:100,pier:60,customs:80}[b.type]||0)*(1+.5*((b.level||1)-1))),0);}
export function warehouseStatus(s){return {capacity:warehouseCapacity(s),used:Object.values(s.stock).reduce((a,b)=>a+b,0)};}
