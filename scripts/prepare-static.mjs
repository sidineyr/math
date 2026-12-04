import {cpSync,copyFileSync,mkdirSync,existsSync} from 'node:fs';
mkdirSync('dist/licenses',{recursive:true});
cpSync('content','dist/content',{recursive:true});
copyFileSync('THIRD_PARTY_NOTICES.md','dist/THIRD_PARTY_NOTICES.md');
for(const [source,name] of [['node_modules/three/LICENSE','Three.js-MIT.txt'],['node_modules/katex/LICENSE','KaTeX-MIT.txt']]){
 if(!existsSync(source))throw new Error(`Missing third-party licence: ${source}`);
 copyFileSync(source,`dist/licenses/${name}`);
}
console.log('Catálogo, schemas, créditos e licenças incluídos na versão estática.');
