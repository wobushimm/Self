import { readFileSync,writeFileSync,mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve,dirname,join } from 'node:path'
import { fileURLToPath,pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
const here=dirname(fileURLToPath(import.meta.url)),root=resolve(here,'../server-review'),req=createRequire(join(root,'package.json'))
const {parse}=req('./node_modules/.pnpm/@babel+parser@7.29.9/node_modules/@babel/parser')
const {build}=await import(pathToFileURL(req.resolve('vite')).href)
const reactPlugin=(await import(pathToFileURL(req.resolve('@vitejs/plugin-react')).href)).default
const tailwind=req('tailwindcss'),autoprefixer=req('autoprefixer')
const hash=s=>createHash('sha256').update(s).digest('hex')
const html=readFileSync(join(here,'live/index.html'),'utf8'),oldURL=html.match(/<script[^>]+src="([^"]+\.js)"/)[1],code=readFileSync(join(here,'live',oldURL.split('/').pop()),'utf8')
const highFrequencyAdditions=JSON.parse(readFileSync(join(root,'src/data/speaking-high-frequency-additions.json'),'utf8'))
const data=JSON.parse(readFileSync(join(root,'src/data/speaking-topics.json'),'utf8'))
const tree=parse(code,{sourceType:'module'}),fn=name=>tree.program.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===name)
if(!code.includes('export{Ne as __writingReact,s as __writingJsx,td as __writingAuth,Mt as __writingDOM}'))throw Error('Runtime bridge mismatch')
const main=fn('Cb'),detail=fn('Ob'),recalls=fn('Rb')
if(!main||!detail||!recalls)throw Error('Missing known presentation functions')
let dataInit,highFrequencyInit
for(const n of tree.program.body)if(n.type==='VariableDeclaration')for(const d of n.declarations){if(d.id.name==='Ab')dataInit=d.init;if(d.id.name==='Ro')highFrequencyInit=d.init}
if(!dataInit||dataInit.callee?.object?.name!=='JSON'||dataInit.callee?.property?.name!=='parse')throw Error('Data boundary mismatch')
if(JSON.stringify(JSON.parse(dataInit.arguments[0].quasis[0].value.cooked))!==JSON.stringify(JSON.parse(readFileSync(join(here,'live/server-speaking-topics.json'),'utf8'))))throw Error('Live bundle data differs from server data')
const groupingSource=readFileSync(join(root,'src/sections/Speaking/high-frequency-topics.ts'),'utf8')
const groupingJS=req('typescript').transpileModule(groupingSource,{compilerOptions:{target:7,module:99}}).outputText.replace('export function groupHighFrequencyTopics','function __edutoroGroupHighFrequencyTopics')
const reportSource=readFileSync(join(root,'src/sections/writing-report.ts'),'utf8')
const version=hash(reportSource+groupingSource+code+JSON.stringify(highFrequencyAdditions)+JSON.stringify(data)+readFileSync(join(here,'detail.tsx'))+readFileSync(fileURLToPath(import.meta.url))).slice(0,12)
const entryURL=`/assets/index-speaking-${version}.js`,folder=`speaking-${version}`,out=join(here,'release'),assets=join(out,'dist/assets'),moduleOut=join(assets,folder)
mkdirSync(moduleOut,{recursive:true})
const reactExports=['Children','Component','Fragment','PureComponent','StrictMode','Suspense','cloneElement','createContext','createElement','createRef','forwardRef','isValidElement','lazy','memo','startTransition','use','useActionState','useCallback','useContext','useDebugValue','useDeferredValue','useEffect','useEffectEvent','useId','useImperativeHandle','useInsertionEffect','useLayoutEffect','useMemo','useOptimistic','useReducer','useRef','useState','useSyncExternalStore','useTransition','version']
const bridge={react:`import{__writingReact as R}from${JSON.stringify(entryURL)};export default R;export const{${reactExports.join(',')}}=R;`,'react/jsx-runtime':`import{__writingJsx as J}from${JSON.stringify(entryURL)};export const{jsx,jsxs,Fragment}=J;`}
await build({configFile:false,root:here,publicDir:false,plugins:[{name:'shared-live-react',enforce:'pre',resolveId(id){if(id==='lucide-react')return resolve(dirname(req.resolve('lucide-react')),'../esm/lucide-react.js');if(id===entryURL)return {id,external:true};if(id in bridge)return '\0speaking:'+id},load(id){if(id.startsWith('\0speaking:'))return bridge[id.slice(10)]}},reactPlugin()],css:{postcss:{plugins:[tailwind({content:[join(here,'detail.tsx')],important:'#edutoro-speaking-detail',corePlugins:{preflight:false},theme:{extend:{}}}),autoprefixer()]}},build:{outDir:moduleOut,emptyOutDir:true,minify:true,lib:{entry:join(here,'detail.tsx'),formats:['es'],fileName:()=> 'detail.js',cssFileName:'detail'},rollupOptions:{output:{assetFileNames:a=>a.name?.endsWith('.css')?'detail.css':'[name][extname]'}}}})
await build({configFile:false,root,publicDir:false,build:{outDir:moduleOut,emptyOutDir:false,minify:true,lib:{entry:join(root,'src/sections/writing-report.ts'),formats:['es'],fileName:()=> 'report.js'},rollupOptions:{output:{assetFileNames:'report-[name][extname]'}}}})
function replaceOnce(s,a,b){if(s.split(a).length!==2)throw Error('Boundary not unique: '+a.slice(0,90));return s.replace(a,b)}
let mainCode=code.slice(main.start,main.end)
mainCode=replaceOnce(mainCode,'`${ee.titleEn} ${ee.titleZh}`','`${ee.titleEn} ${ee.titleZh} ${ee.questions.map(q=>`${q.questionEn} ${q.questionZh} ${q.cueCardTitle||""}`).join(" ")}`')
mainCode=replaceOnce(mainCode,'children:[W.questionCount," 道题目"]','children:[W.questionCount," 道题目",W.newQuestionCount?" · 新增 "+W.newQuestionCount+" 道":"",s.jsx(__edutoroSpeakingParts,{topic:W})]')
mainCode=replaceOnce(mainCode,'onPractice:()=>{A(null),k(Sc()),o("practice"),fe()}','onPractice:W=>{A(null),k({topic:er.find(ee=>ee.id===g),question:W}),o("practice"),fe()}')
mainCode=replaceOnce(mainCode,'Ro.filter(ee=>`${ee.title} ${ee.question}`.toLowerCase().includes(W)):Ro','__edutoroHighFrequencyGroups.filter(ee=>`${ee.titleEn} ${ee.titleZh} ${ee.questions.map(q=>q.questionEn+" "+q.questionZh).join(" ")}`.toLowerCase().includes(W)):__edutoroHighFrequencyGroups')
mainCode=replaceOnce(mainCode,'onClick:()=>{A(W),o("practice"),h(!1),fe()}','onClick:()=>{c(W.id),o("topic"),h(!1),fe()}')
mainCode=replaceOnce(mainCode,'children:"高频精选"','children:W.questions.some(q=>q.sourceStatus==="retained")?"保留题":W.questions.some(q=>q.sourceStatus==="evergreen")?"万年老题":"高频精选"')
mainCode=replaceOnce(mainCode,'children:W.title}),s.jsx("p",{className:"mt-3 text-sm font-bold leading-7 text-[var(--ink-2)]",children:W.question})','children:W.titleEn}),s.jsxs("p",{className:"mt-3 text-sm font-bold leading-7 text-[var(--ink-2)]",children:[W.questionCount," 道题目 · 新增 ",W.newQuestionCount||0," 道",s.jsx(__edutoroSpeakingParts,{topic:W})]})')
mainCode=replaceOnce(mainCode,'children:["开始录音练习 ",','children:["查看题目 ",')
mainCode=replaceOnce(mainCode,'topic:er.find(W=>W.id===g)','topic:[...er,...__edutoroHighFrequencyGroups].find(W=>W.id===g)')
mainCode=replaceOnce(mainCode,'topic:er.find(ee=>ee.id===g)','topic:[...er,...__edutoroHighFrequencyGroups].find(ee=>ee.id===g)')
let recallsCode=code.slice(recalls.start,recalls.end)
for(const[a,b]of [['完整 Part 1 本季题库','完整本季题库'],['来自 ielts_speaking.html 的完整本季新题，包含主题、英文题目和中文释义。','包含 Part 1、Part 2 题卡及 Part 3 讨论题；本次新增优先展示。'],['2026 年 5-8 月','2026 年 9—12 月'],[' 道 Part 1 题目',' 道题目'],['children:["Q",c+1]','children:["Part ",g.part||1," · Q",c+1]'],['className:"mt-1 text-sm font-black leading-6 text-[var(--ink)]",children:g.questionEn','className:"mt-1 text-sm font-black leading-6 text-[var(--ink)]",style:{whiteSpace:"pre-line"},children:g.questionEn'],['g.questionZh&&s.jsx','s.jsx(__edutoroSpeakingMetadata,{question:g}),g.questionZh&&s.jsx']])recallsCode=replaceOnce(recallsCode,a,b)
const wrapper=`function Ob(props){const[C,S]=Ne.useState(null),[E,F]=Ne.useState(false);Ne.useEffect(()=>{let stopped=false;let link=document.querySelector('link[data-edutoro-speaking-css]');if(!link){link=document.createElement('link');link.rel='stylesheet';link.href=${JSON.stringify('/assets/'+folder+'/detail.css')};link.dataset.edutoroSpeakingCss='true';document.head.appendChild(link)}import(${JSON.stringify('/assets/'+folder+'/detail.js')}).then(m=>{if(!stopped)S(()=>m.TopicDetail)}).catch(()=>{if(!stopped)F(true)});return()=>{stopped=true}},[]);return Ne.createElement('div',{id:'edutoro-speaking-detail'},C?Ne.createElement(C,{...props,key:props.topic.id}):Ne.createElement('p',{role:'status',style:{padding:'32px'}},E?'题库加载失败，请刷新后重试。':'正在加载题库…'))}`
const helpers='\n'+groupingJS+'\nvar __edutoroHighFrequencyGroups=__edutoroGroupHighFrequencyTopics(Ro,er);\n'+`\nfunction __edutoroSpeakingParts({topic}){return Ne.createElement('span',{style:{display:'flex',flexWrap:'wrap',gap:'8px',marginTop:'12px'}},[1,2,3].map(part=>{const count=topic.questions.filter(q=>(q.part||1)===part).length;return count?Ne.createElement('span',{key:part,style:{borderRadius:'999px',background:'var(--yellow-soft)',padding:'4px 10px',fontSize:'12px',color:'var(--ink)'}},'Part '+part+' · '+count):null}))}\nfunction __edutoroSpeakingMetadata({question:q}){return Ne.createElement('p',{style:{fontSize:'12px',color:'var(--ink-3)',marginTop:'8px'}},'出题考季：'+(q.season==='2026-09-12'?'2026 年 9—12 月':'历史题库 · 考季未记录')+(q.region==='international'?' · 非大陆地区':q.region==='mainland'?' · 大陆地区':'')+(q.updatedAt?' · 本次新增':''))}\n`
const oldWritingModuleURL='/assets/writing-42623053e362/writing-module.js'
const writingModule=readFileSync(join(here,'live/writing-module.js'),'utf8')
const writingTree=parse(writingModule,{sourceType:'module'})
const reportFunction=writingTree.program.body.find(n=>n.type==='FunctionDeclaration'&&writingModule.slice(n.start,n.end).includes('Edutoro IELTS 作文批改报告'))
if(!reportFunction||reportFunction.id.name!=='vu')throw Error('Cannot identify current Word exporter')
const newReportFunction=`async function vu(e,r,t){const stats=t.sentenceStats||qt(r),issues=Vi(t),plan=t.improvementPlan||(t.recommendations||[]).map(u=>({title:u,priority:"medium",detail:u}));return(await import(${JSON.stringify('/assets/'+folder+'/report.js')})).buildBrandedWritingReport(e,r,{...t,sentenceStats:stats,issueStats:issues,improvementPlan:plan})}`
const rewrittenWriting=writingModule.slice(0,reportFunction.start)+newReportFunction+writingModule.slice(reportFunction.end)
const writingBridge=replaceOnce(rewrittenWriting,oldURL,entryURL)
if(replaceOnce(writingBridge,entryURL,oldURL).replace(newReportFunction,writingModule.slice(reportFunction.start,reportFunction.end))!==writingModule)throw Error('Unrelated writing code changed')
parse(writingBridge,{sourceType:'module'})
writeFileSync(join(moduleOut,'writing-bridge.js'),writingBridge)
const writingURLLiteral=JSON.stringify(oldWritingModuleURL)
if(code.split(writingURLLiteral).length!==2)throw Error('Writing import boundary mismatch')
const writingURLStart=code.indexOf(writingURLLiteral)
const changes=[{start:code.indexOf('K0.createRoot(document.getElementById("root"))'),end:code.indexOf('K0.createRoot(document.getElementById("root"))'),text:'__edutoroHighFrequencyGroups=__edutoroGroupHighFrequencyTopics(Ro,er);',label:'initialize-high-frequency-groups'},{start:highFrequencyInit.start,end:highFrequencyInit.end,text:'['+JSON.stringify(highFrequencyAdditions).slice(1,-1)+','+code.slice(highFrequencyInit.start+1,highFrequencyInit.end-1)+']',label:'high-frequency-additions-preserving-originals'},{start:writingURLStart,end:writingURLStart+writingURLLiteral.length,text:JSON.stringify('/assets/'+folder+'/writing-bridge.js'),label:'existing-writing-runtime-import-url'},{start:dataInit.start,end:dataInit.end,text:'JSON.parse('+JSON.stringify(JSON.stringify(data))+')',label:'speaking-data'},{start:main.start,end:main.end,text:mainCode,label:'library-search-and-labels'},{start:detail.start,end:detail.end,text:wrapper,label:'topic-presentation'},{start:recalls.start,end:recalls.end,text:recallsCode,label:'recall-question-labels'}].sort((a,b)=>a.start-b.start)
let patched='',cursor=0;const unchanged=[]
for(const c of changes){const segment=code.slice(cursor,c.start);patched+=segment+c.text;unchanged.push({start:cursor,end:c.start,sha256:hash(segment)});cursor=c.end}
patched+=code.slice(cursor)+helpers;unchanged.push({start:cursor,end:code.length,sha256:hash(code.slice(cursor))});parse(patched,{sourceType:'module'})
// Independently reconstruct the original by reversing exactly the allowlisted edits.
let check=patched.slice(0,-helpers.length),offset=0
for(const c of changes){const at=c.start+offset;if(check.slice(at,at+c.text.length)!==c.text)throw Error('Patch verification failed');offset+=c.text.length-(c.end-c.start)}
let restored=patched.slice(0,-helpers.length);offset=0
for(const c of [...changes].reverse()){const at=c.start+changes.filter(x=>x.start<c.start).reduce((n,x)=>n+x.text.length-(x.end-x.start),0);restored=restored.slice(0,at)+code.slice(c.start,c.end)+restored.slice(at+c.text.length)}
if(restored!==code)throw Error('Unrelated live code changed')
writeFileSync(join(assets,entryURL.split('/').pop()),patched)
writeFileSync(join(out,'dist/index.html'),html.replace(oldURL,entryURL))
const source=['src/sections/WritingReviewSection.tsx','src/sections/writing-report.ts','src/data/speaking-high-frequency-additions.json','src/data/speaking-topics.json','src/sections/Speaking/SpeakingSection.tsx','src/sections/Speaking/high-frequency-topics.ts','src/types/index.ts']
for(const f of source){mkdirSync(dirname(join(out,f)),{recursive:true});writeFileSync(join(out,f),readFileSync(join(root,f)))}
const baselineFiles={'src/sections/WritingReviewSection.tsx':'server-WritingReviewSection.tsx','src/data/speaking-topics.json':'server-speaking-topics.json','src/sections/Speaking/SpeakingSection.tsx':'server-SpeakingSection.tsx','src/types/index.ts':'server-types.ts'}
const files=[...source,'dist/index.html',`dist/assets/${entryURL.split('/').pop()}`,`dist/assets/${folder}/detail.js`,`dist/assets/${folder}/detail.css`,`dist/assets/${folder}/writing-bridge.js`,`dist/assets/${folder}/report.js`].map(path=>({path,after:hash(readFileSync(join(out,path))),before:path==='dist/index.html'?hash(html):baselineFiles[path]?hash(readFileSync(join(here,'live',baselineFiles[path]))):null}))
const proof={baseEntry:oldURL,baseEntrySHA256:hash(code),entry:entryURL,changes:changes.map(({start,end,label})=>({start,end,label})),unchangedSegments:unchanged,unchangedHTMLTitle:html.match(/<title>(.*?)<\/title>/)[1],otherModulesPreserved:true,writingExportFunction:{name:reportFunction.id.name,start:reportFunction.start,end:reportFunction.end},originalWritingSHA256:hash(writingModule)}
writeFileSync(join(out,'isolation-proof.json'),JSON.stringify(proof,null,2));writeFileSync(join(out,'manifest.json'),JSON.stringify({version,files,proof},null,2))
console.log('Created isolated speaking update',version)
