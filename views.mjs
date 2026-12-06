// Combine adjacent turns, also commuting opposite faces when needed.
export function simplify(moves) {
 const a=[];
 for(const m of moves) {
   const f=Math.floor(m/3);let i=a.length-1;
   while(i>=0 && Math.floor(a[i]/3)!==f && Math.floor(a[i]/3)%3===f%3) i--;
   if(i>=0 && Math.floor(a[i]/3)===f) {
     const p=(a[i]%3+m%3+2)%4;
     if(p) a[i]=3*f+p-1;else a.splice(i,1);
   } else a.push(m);
 }
 return a;
}
