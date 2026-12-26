export const RATE=.02;
export function birthTick(s,capacity,boost=1){
 if(s.pop>=capacity)return 0;
 s.birthAcc=(s.birthAcc||0)+s.pop*RATE*boost;
 const n=Math.min(Math.floor(s.birthAcc),capacity-s.pop);
 if(n>0){s.birthAcc-=n;s.pop+=n;s.births=(s.births||0)+n}
 return n}
