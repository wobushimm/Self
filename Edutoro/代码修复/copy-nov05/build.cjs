const fs=require('fs'),path=require('path'),crypto=require('crypto');
const {parse}=require('../server-review/node_modules/.pnpm/@babel+parser@7.29.9/node_modules/@babel/parser');
const root=__dirname,base=root+'/baseline',out=root+'/package',prefix='/assets/copy-nov05-v1';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const html=fs.readFileSync(base+'/dist/index.html','utf8');
const queue=[...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)(?:\?[^" ]*)?"/g)].map(x=>x[1]);
const seen=new Set(),sources=new Map();
function walk(n,fn){if(!n||typeof n!=='object')return;fn(n);for(const [k,v]of Object.entries(n))if(k!=='loc')if(Array.isArray(v))v.forEach(x=>walk(x,fn));else if(v&&typeof v==='object')walk(v,fn)}
while(queue.length){let p=queue.shift();if(seen.has(p))continue;seen.add(p);const s=fs.readFileSync(base+'/dist'+p,'utf8');sources.set(p,s);if(p.endsWith('.js'))walk(parse(s,{sourceType:'module'}),n=>{if(n.type==='StringLiteral'&&/\.js(?:\?.*)?$/.test(n.value)){let v=n.value.split('?')[0];if(v.startsWith('/assets/'))queue.push(v);else if(v.startsWith('.'))queue.push(path.posix.normalize(path.posix.dirname(p)+'/'+v));}});}
const remove=new Set(['新用户注册即送 2 次免费作文批改。可随时点右上角登录；未登录时，提交批改才会弹出提醒。批改完成后，可在「历史记录」中查找往期报告。','小作文 Task 1 每次批改消耗 3 积分；大作文 Task 2 每次批改消耗 5 积分。','先选任务，再放题目，最后输入作文并获得即时统计与完整报告。','历史、词汇本、提分指南会保存在你的账号里，换设备登录也能看到。','上传后 AI 会整理标题、注释、单位、数据和趋势。你只需核对识别结果，无需逐项填写。','可直接修改任何识别错误']);
const replacements=new Map([['点击上传，也可以拖入或粘贴图片','上传图片（支持拖入或粘贴）'],['识别到的图表信息，请核对后再提交','图表信息（请核对）'],['上传图片后将在这里显示识别结果。\n\n也可以直接输入：图表类型、标题、单位、时间范围、主要数据、整体趋势、关键对比和不确定信息。','上传后自动识别，也可手动填写图表信息。'],['温馨提示：AI 评分仅供学习参考，高分段可能存在一定波动，建议结合四项评分与批改反馈综合判断。','评分仅供参考。']]);
let counts={removed:0,shortened:0,parts:0,hero:0};
for(let [p,s]of sources){if(p.endsWith('.js')){const changes=[];walk(parse(s,{sourceType:'module'}),n=>{
 if(n.type==='TemplateLiteral'&&n.expressions.length===0&&replacements.has(n.quasis[0].value.cooked)){changes.push([n.start,n.end,JSON.stringify(replacements.get(n.quasis[0].value.cooked))]);counts.shortened++;}
 if(n.type==='StringLiteral'&&replacements.has(n.value)){changes.push([n.start,n.end,JSON.stringify(replacements.get(n.value))]);counts.shortened++;}
 if(n.type==='ArrayExpression'&&n.elements[0]?.value==='Part '&&n.elements.length===4&&n.elements[2]?.value===' · '){changes.push([n.start,n.end,'['+s.slice(n.elements[0].start,n.elements[1].end)+']']);counts.parts++;}
 if(n.type!=='CallExpression'||n.arguments[1]?.type!=='ObjectExpression')return;
 const props=n.arguments[1].properties;const child=props.find(x=>x.key?.name==='children')?.value;
 if(child&&(remove.has(child.value)||(child.type==='ArrayExpression'&&child.elements.some(x=>x?.value===' · 本次新增优先展示')))){changes.push([n.start,n.end,'null']);counts.removed++;}
 if(n.arguments[0]?.value==='img'&&props.find(x=>x.key?.name==='className')?.value?.value==='h-full w-full object-cover'){
 const src=props.find(x=>x.key?.name==='src')?.value;if(src?.type!=='MemberExpression'||src.property.name!=='image'||!props.some(x=>x.key?.name==='draggable'))return;
 const obj=s.slice(src.object.start,src.object.end),fn=s.slice(n.callee.start,n.callee.end);
 changes.push([n.end,n.end,`, ${obj}.id === "writing" && ${fn}("div",{style:{position:"absolute",display:"flex",alignItems:"center",borderRadius:"4px",background:"#edf9f3",fontWeight:700,color:"#0c8e77",left:"40%",top:"87.8%",width:"33%",height:"6%",paddingLeft:"1%",fontSize:"clamp(5px, .65vw, 11px)"},children:"✓ 批改完成，报告已生成，可下载 Word"})`]);counts.hero++;
 }
 });changes.sort((a,b)=>b[0]-a[0]);let boundary=s.length+1;for(const[a,b,c]of changes){if(b>boundary)throw Error('Overlapping edits '+p);s=s.slice(0,a)+c+s.slice(b);boundary=a;}s=s.replaceAll('/assets/',prefix+'/');try{parse(s,{sourceType:'module'});}catch(e){fs.writeFileSync(root+'/debug.js',s);console.log(p);throw e;}}
 const target=out+'/dist'+p.replace('/assets/',prefix+'/');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,s);
}
fs.mkdirSync(out+'/dist',{recursive:true});fs.writeFileSync(out+'/dist/index.html',html.replaceAll('/assets/',prefix+'/'));
for(const rel of ['src/sections/Hero.tsx','src/sections/WritingReviewSection.tsx','src/sections/Speaking/SpeakingSection.tsx']){let s=fs.readFileSync(base+'/'+rel,'utf8');if(rel.includes('Speaking/')){s=s.replaceAll('Part {part} · {count}','Part {part}').replaceAll('Part {value} · {count}','Part {value}');s=s.split('\n').filter(x=>!x.includes('本次新增优先展示</p>')).join('\n');}else s=fs.readFileSync(root+'/../server-review/'+rel,'utf8');fs.mkdirSync(path.dirname(out+'/'+rel),{recursive:true});fs.writeFileSync(out+'/'+rel,s);}
const files=[];function scan(dir,rel=''){for(const e of fs.readdirSync(dir,{withFileTypes:true})){let p=rel+e.name;if(e.isDirectory())scan(dir+'/'+e.name,p+'/');else files.push({path:p,sha256:sha(fs.readFileSync(dir+'/'+e.name)),before:fs.existsSync(base+'/'+p)?sha(fs.readFileSync(base+'/'+p)):null});}}scan(out);
const guards=[...sources.keys()].map(p=>({path:'dist'+p,sha256:sha(fs.readFileSync(base+'/dist'+p))}));fs.writeFileSync(out+'/manifest.json',JSON.stringify({files,guards,counts},null,2));console.log({counts,files:files.length,dependencies:sources.size});
if(counts.hero!==2||counts.parts<3||counts.shortened<4||counts.removed<7)throw Error('Missing expected edits');
