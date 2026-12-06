// Proper rotations of facelet positions, with simultaneous colour relabelling.
import {Cube,FACES} from './cube.mjs';
const normals=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const right=[[1,0,0],[0,0,-1],[1,0,0],[1,0,0],[0,0,1],[-1,0,0]];
const down=[[0,0,1],[0,-1,0],[0,-1,0],[0,0,-1],[0,-1,0],[0,-1,0]];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const views=[];
for(const y of normals) for(const z of normals) {
  if(dot(y,z)) continue;
  const x=cross(y,z), rot=v=>[dot(v,x),dot(v,y),dot(v,z)];
  const faces=normals.map(n=>normals.findIndex(m=>dot(rot(n),m)===1));
  const pos=[];
  for(let f=0;f<6;f++) for(let r=0;r<3;r++) for(let c=0;c<3;c++) {
    const p=rot(normals[f].map((v,i)=>v+(c-1)*right[f][i]+(r-1)*down[f][i]));
    const g=faces[f];
    pos.push(9*g+3*(dot(p,down[g])+1)+dot(p,right[g])+1);
  }
  views.push({faces,pos});
}
export function reframe(cube,view) {
 const s=cube.toFacelets(),out=[];
 for(let i=0;i<54;i++) out[view.pos[i]]=FACES[view.faces[FACES.indexOf(s[i])]];
 return Cube.fromFacelets(out.join(''));
}
export function inverse(c) {
 const d=new Cube();
 for(let i=0;i<8;i++) {d.cp[c.cp[i]]=i;d.co[c.cp[i]]=(3-c.co[i])%3;}
 for(let i=0;i<12;i++) {d.ep[c.ep[i]]=i;d.eo[c.ep[i]]=c.eo[i];}
 return d;
}
export const undo=m=>m.slice().reverse().map(x=>3*Math.floor(x/3)+2-x%3);
export const unframe=(moves,view)=>moves.map(m=>3*view.faces.indexOf(Math.floor(m/3))+m%3);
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
