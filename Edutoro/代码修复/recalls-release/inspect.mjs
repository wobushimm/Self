import {readFileSync} from 'node:fs';import {createRequire} from 'node:module';
const req=createRequire(new URL('../server-review/package.json',import.meta.url));const{parse}=req('./node_modules/.pnpm/@babel+parser@7.29.9/node_modules/@babel/parser');
const code=readFileSync(new URL('../speaking-update/release/dist/assets/index-speaking-d0e289895f70.js',import.meta.url),'utf8');const tree=parse(code,{sourceType:'module'});
for(const n of tree.program.body){
 if(n.type==='FunctionDeclaration'){const s=code.slice(n.start,n.end);if(s.includes('activePage')||s.includes('setActivePage')||s.includes('PAGE_IDS')||s.includes('location.hash')||s.includes('MENU_ITEMS')||s.includes('children:"考点回忆"'))console.log(n.id.name,s.slice(0,15000));}
 if(n.type==='VariableDeclaration')for(const d of n.declarations){const s=code.slice(d.start,d.end);if(s.includes('label:"口语练习"')||s.includes('["hero"'))console.log('VAR',s.slice(0,1500));}
}
console.log('IMPORTS',tree.program.body.filter(n=>n.type==='ImportDeclaration').map(n=>code.slice(n.start,n.end)).join('\n'));
