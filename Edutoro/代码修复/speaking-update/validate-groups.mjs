import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
const req=createRequire(new URL('../server-review/package.json',import.meta.url)),ts=req('typescript')
const source=readFileSync(new URL('../server-review/src/sections/Speaking/high-frequency-topics.ts',import.meta.url),'utf8')
const {groupHighFrequencyTopics}=await import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(source,{compilerOptions:{target:7,module:99}}).outputText).toString('base64'))
const topics=JSON.parse(readFileSync(new URL('../server-review/src/data/speaking-topics.json',import.meta.url))),added=JSON.parse(readFileSync(new URL('../server-review/src/data/speaking-high-frequency-additions.json',import.meta.url)))
const {parse}=req('./node_modules/.pnpm/@babel+parser@7.29.9/node_modules/@babel/parser'),code=readFileSync(new URL('live/index-writing-42623053e362.js',import.meta.url),'utf8')
let original
for(const n of parse(code,{sourceType:'module'}).program.body)if(n.type==='VariableDeclaration')for(const d of n.declarations)if(d.id.name==='Ro')original=d.init.elements.map(n=>Object.fromEntries(n.properties.map(p=>[p.key.name,p.value.value])))
const input=[...added,...original],groups=groupHighFrequencyTopics(input,topics),questions=groups.flatMap(g=>g.questions)
assert.equal(new Set(groups.map(g=>g.id)).size,groups.length)
assert.equal(questions.length,input.length)
for(const old of original){const found=questions.find(q=>q.id===old.id);assert.equal(found.questionEn,old.question);assert.equal(found.questionZh,old.zh)}
for(const group of groups){assert.equal(group.questionCount,group.questions.length);for(const part of [1,2,3]){const list=group.questions.filter(q=>(q.part??1)===part).map(q=>Boolean(q.updatedAt));assert.deepEqual(list,[...list].sort((a,b)=>Number(b)-Number(a)))}}
console.log('PASS:',input.length,'prompts in',groups.length,'unique topic pages; all 6 original prompts preserved; new questions first in each Part.')
console.log('Work or Studies:',groups.find(g=>g.id==='hf-group-work-or-studies').questionCount,'questions')
