import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
const here=dirname(fileURLToPath(import.meta.url)), root=resolve(here,'../server-review')
const require=createRequire(join(root,'package.json'))
const {parse}=require('@babel/parser')
const {build}=await import(pathToFileURL(join(dirname(require.resolve('vite/package.json')),'dist/node/index.js')).href)
const reactPlugin=(await import(pathToFileURL(require.resolve('@vitejs/plugin-react')).href)).default
const tailwind=require('tailwindcss')
const tailwindConfig=(await import(pathToFileURL(join(root,'tailwind.config.js')).href)).default
const autoprefixer=require('autoprefixer')
const snapshot=resolve(here,'../server-live-snapshot/dist')
const originalHTML=readFileSync(join(snapshot,'index.html'),'utf8')
const originalEntry=originalHTML.match(/<script[^>]+src="([^"]+\.js)"/)[1]
const originalCode=readFileSync(join(snapshot,originalEntry.replace(/^\//,'')),'utf8')
const tree=parse(originalCode,{sourceType:'module'})
const candidates=tree.program.body.filter(n=>n.type==='FunctionDeclaration'&&originalCode.slice(n.start,n.end).includes('正在批改')&&originalCode.slice(n.start,n.end).includes('chartContext'))
if(candidates.length!==1)throw new Error('Cannot uniquely identify the writing entry; refusing to patch')
const writing=candidates[0],oldFunction=originalCode.slice(writing.start,writing.end)
const reactName=oldFunction.match(/\b(\w+)\.useState\(/)[1]
const jsxName=oldFunction.match(/\b(\w+)\.jsx\(/)[1]
const authNode=tree.program.body.find(n=>n.type==='FunctionDeclaration'&&originalCode.slice(n.start,n.end).includes('useWritingAuth must be used within WritingAuthProvider'))
if(!authNode)throw new Error('Cannot identify the existing account context')
const authName=authNode.id.name
const sourceFiles=['src/sections/WritingReviewSection.tsx','src/sections/writing-review-client.ts','src/sections/writing-feedback.ts','src/sections/WritingDocumentUpload.tsx','src/components/WritingCreditsModal.tsx']
const version=createHash('sha256').update(originalCode).update(readFileSync(fileURLToPath(import.meta.url))).update(sourceFiles.map(f=>readFileSync(join(root,f))).join('\n')).digest('hex').slice(0,12)
const entryName=`index-writing-${version}.js`,entryURL=`/assets/${entryName}`,moduleDir=`writing-${version}`
const out=resolve(here,'output'),assets=join(out,'assets'),moduleOutput=join(assets,moduleDir)
mkdirSync(moduleOutput,{recursive:true})
const reactExports=['Children','Component','Fragment','PureComponent','StrictMode','Suspense','cloneElement','createContext','createElement','createRef','forwardRef','isValidElement','lazy','memo','startTransition','use','useActionState','useCallback','useContext','useDebugValue','useDeferredValue','useEffect','useEffectEvent','useId','useImperativeHandle','useInsertionEffect','useLayoutEffect','useMemo','useOptimistic','useReducer','useRef','useState','useSyncExternalStore','useTransition','version']
const bridge={
 react:`import{__writingReact as R}from${JSON.stringify(entryURL)};export default R;export const {${reactExports.join(',')}}=R;`,
 'react-dom':`import{__writingDOM as D,__writingReact as R}from${JSON.stringify(entryURL)};export const createPortal=(children,target,key)=>D.createPortal(R.createElement('div',{id:'edutoro-writing-modal'},children),target,key);`,
 'react/jsx-runtime':`import{__writingJsx as J}from${JSON.stringify(entryURL)};export const{jsx,jsxs,Fragment}=J;`,
 auth:`export{__writingAuth as useWritingAuth}from${JSON.stringify(entryURL)};export const AUTH_TOKEN_STORAGE_KEY='edutoro-writing-auth-token';`,
}
await build({
 configFile:false,root:here,publicDir:false,plugins:[{
  name:'use-existing-site-writing-runtime',
  enforce:'pre',
  resolveId(id){if(id===entryURL)return{id,external:true};if(id==='react'||id==='react-dom'||id==='react/jsx-runtime')return'\0writing:'+id;if(/WritingAuthContext$/.test(id))return'\0writing:auth'},
  load(id){if(id.startsWith('\0writing:'))return bridge[id.slice('\0writing:'.length)]},
 },reactPlugin()],
 css:{postcss:{plugins:[tailwind({...tailwindConfig,content:sourceFiles.map(f=>join(root,f)),important:':is(#edutoro-writing-island,#edutoro-writing-modal)',corePlugins:{preflight:false}}),autoprefixer(),{postcssPlugin:'writing-animation-scope',OnceExit(css){const names=new Map();css.walkAtRules(/keyframes$/,r=>{names.set(r.params,'edutoro-writing-'+r.params);r.params='edutoro-writing-'+r.params});css.walkDecls(/^animation/,d=>{for(const [name,prefixed]of names)d.value=d.value.replace(new RegExp('\\b'+name+'\\b','g'),prefixed)})}}]}},
 build:{emptyOutDir:true,outDir:moduleOutput,minify:true,lib:{entry:join(here,'entry.ts'),formats:['es'],cssFileName:'writing-module',fileName:()=> 'writing-module.js'},rollupOptions:{output:{assetFileNames:(asset)=>asset.name?.endsWith('.css')?'writing-module.css':'[name][extname]'}}},
})
const replacement=`function ${writing.id.name}(){const[C,S]=${reactName}.useState(null),[E,F]=${reactName}.useState(false);${reactName}.useEffect(()=>{let stopped=false;const css=${JSON.stringify('/assets/'+moduleDir+'/writing-module.css')};let link=document.querySelector('link[data-edutoro-writing-css]');if(!link){link=document.createElement('link');link.rel='stylesheet';link.href=css;link.dataset.edutoroWritingCss='true';document.head.appendChild(link)}import(${JSON.stringify('/assets/'+moduleDir+'/writing-module.js')}).then(m=>{if(!stopped)S(()=>m.WritingReviewSection)}).catch(()=>{if(!stopped)F(true)});return()=>{stopped=true}},[]);return ${reactName}.createElement('div',{id:'edutoro-writing-island'},C?${reactName}.createElement(C):${reactName}.createElement('div',{role:'status',style:{padding:'32px',textAlign:'center'}},E?'作文模块加载失败，请刷新后重试。':'正在加载作文批改…'))}`
const suffix=`\nexport{${reactName} as __writingReact,${jsxName} as __writingJsx,${authName} as __writingAuth,Mt as __writingDOM};\n`
const patched=originalCode.slice(0,writing.start)+replacement+originalCode.slice(writing.end)+suffix
// This equality is the deployment boundary: every other original byte is retained.
if(patched.slice(0,writing.start)!==originalCode.slice(0,writing.start)||patched.slice(writing.start+replacement.length,-suffix.length)!==originalCode.slice(writing.end))throw new Error('Non-writing code changed')
parse(patched,{sourceType:'module'})
const html=originalHTML.replace(originalEntry,entryURL)
if(html.replace(entryURL,originalEntry)!==originalHTML)throw new Error('Unexpected HTML change')
writeFileSync(join(assets,entryName),patched)
writeFileSync(join(out,'index.html'),html)
const hash=data=>createHash('sha256').update(data).digest('hex')
writeFileSync(join(out,'isolation-proof.json'),JSON.stringify({originalEntry,originalEntrySHA256:hash(originalCode),originalHTMLSHA256:hash(originalHTML),updatedEntry:entryURL,writingFunction:writing.id.name,writingRange:[writing.start,writing.end],unchangedPrefixSHA256:hash(originalCode.slice(0,writing.start)),unchangedSuffixSHA256:hash(originalCode.slice(writing.end)),unchangedHTMLTitle:originalHTML.match(/<title>(.*?)<\/title>/)[1],originalCSSReferences:[...originalHTML.matchAll(/href="([^"]+\.css)"/g)].map(m=>m[1]),existingCSSUnmodified:true},null,2))
console.log('Writing-only build:',out)
console.log('Preserved original HTML except the writing-enabled entry URL; original CSS and all other JS code preserved byte-for-byte.')
