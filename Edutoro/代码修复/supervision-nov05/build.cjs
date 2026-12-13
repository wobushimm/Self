const fs=require('fs'),path=require('path'),crypto=require('crypto');
const parser=require('../server-review/node_modules/.pnpm/@babel+parser@7.29.9/node_modules/@babel/parser');
const esbuild=require('../server-review/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js');
const base='baseline',out='release',entry='dist/assets/footer-icp-nov05/index-nov03-1bd91ba5fa48.js';
let old=fs.readFileSync(base+'/'+entry,'utf8');const ast=parser.parse(old,{sourceType:'module'});const node=ast.program.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='hb');if(!node)throw Error('Missing supervision component');
let source=fs.readFileSync('../server-review/src/sections/SupervisionSection.tsx','utf8').replace(/^import .*\n/gm,'').replace('export function SupervisionSection','function SupervisionSection');
source='const React=Ne; const {useEffect,useState}=Ne; const ArrowRight=()=>React.createElement("span",null,"→"),CalendarCheck=()=>React.createElement("span",null,"✓"),Check=CalendarCheck,MessageCircle=CalendarCheck,Target=CalendarCheck,UsersRound=CalendarCheck;\n'+source+'\nexport default SupervisionSection;';
let compiled=esbuild.transformSync(source,{loader:'tsx',format:'esm',jsxFactory:'React.createElement',jsxFragment:'React.Fragment'}).code.replace(/export\s*\{[^}]*\};?\s*$/,'');
// Isolate all new component declarations from the existing application's bindings.
const replacement='const hb=(()=>{'+compiled+';return SupervisionSection;})();';
let patched=old.slice(0,node.start)+replacement+old.slice(node.end);parser.parse(patched,{sourceType:'module'});
fs.mkdirSync(out+'/'+path.dirname(entry),{recursive:true});const newEntry=entry.replace(/\.js$/,'-supervision-v1.js');fs.writeFileSync(out+'/'+newEntry,patched);
let html=fs.readFileSync(base+'/dist/index.html','utf8').replace(entry.slice(4),newEntry.slice(4));fs.mkdirSync(out+'/dist',{recursive:true});fs.writeFileSync(out+'/dist/index.html',html);
fs.cpSync('../server-review/public/supervision/camp',out+'/dist/supervision/camp',{recursive:true});fs.cpSync('../server-review/public/supervision/camp',out+'/public/supervision/camp',{recursive:true});fs.mkdirSync(out+'/src/sections',{recursive:true});fs.copyFileSync('../server-review/src/sections/SupervisionSection.tsx',out+'/src/sections/SupervisionSection.tsx');
console.log('Built component-only release',newEntry);
