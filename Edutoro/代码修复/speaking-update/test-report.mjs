import { readFileSync, writeFileSync, copyFileSync } from 'node:fs'
const base=new URL('.',import.meta.url),src=new URL('release/dist/assets/speaking-d0e289895f70/report.js',base),tmp=new URL('test-report-module.mjs',base)
copyFileSync(src,tmp)
const {buildBrandedWritingReport}=await import(tmp.href)
const input=JSON.parse(readFileSync(new URL('report-sample-input.json',base)))
const blob=await buildBrandedWritingReport(input.prompt,input.essay,input.result,{logo:new Uint8Array(readFileSync(new URL('live/edutoro-logo-yasi.png',base))),watermark:new Uint8Array(readFileSync(new URL('report-watermark.png',base)))})
writeFileSync(new URL('Edutoro报告_实际导出样例.docx',base),Buffer.from(await blob.arrayBuffer()))
console.log('Actual exporter generated',blob.size,'bytes')
