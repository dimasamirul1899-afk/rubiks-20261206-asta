import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {Cube,moveName} from './cube.mjs';
import min2phase from './min2phase.cjs';
import {simplify} from './views.mjs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input';
const O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
min2phase.initFull();
for(const id of readdirSync(I).sort()) {
 const cube=Cube.fromFacelets(readFileSync(join(I,id,'cube.txt'),'utf8').trim());
 if(!cube) throw Error('Invalid cube');
 const search=new min2phase.Search();
 let answer=search.solution(cube.toFacelets(),21,100000,100000,0);
 let best=answer.trim().split(/\s+/).map(t=>'URFDLB'.indexOf(t[0])*3+(['','2',"'"].indexOf(t.slice(1))));
 best=simplify(best);
 if(!cube.clone().apply(best).isSolved())throw Error('Verification failed');
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'solution.txt'),best.map(moveName).join(' ')+'\n');
 console.error(id,best.length);
}
