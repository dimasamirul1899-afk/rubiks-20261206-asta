// Deterministic 50,000-probe search; verify before emitting each answer.
import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {Cube,moveName,parseMoves} from './cube.mjs';
import min2phase from './min2phase.cjs';
import {simplify} from './views.mjs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input';
const O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
min2phase.initFull();
for(const id of readdirSync(I).sort()) {
 const cube=Cube.fromFacelets(readFileSync(join(I,id,'cube.txt'),'utf8').trim());
 if(!cube) throw Error('Invalid cube');
 const search=new min2phase.Search();
 let answer=search.solution(cube.toFacelets(),21,50000,50000,0);
 let best=parseMoves(answer);
 if(!best)throw Error('Search did not return a solution');
 best=simplify(best);
 if(!cube.clone().apply(best).isSolved())throw Error('Verification failed');
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'solution.txt'),best.map(moveName).join(' ')+'\n');
}
