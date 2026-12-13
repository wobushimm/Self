import { useEffect, useRef, useState } from 'react'
const stories = [
  {name:'M同学',tag:'写作突破',result:'写作 5.5 → 7.5',extra:'总分 7.0',period:'12 节课＋一个多月督学',summary:'此前已经考过两次，写作仍停在 5.5。通过课程训练与一个多月督学，逐步调整写作方法、落实日常练习。',images:['m-1','m-2']},
  {name:'Z同学',tag:'口语突破',result:'口语 6.0 → 7.0',extra:'6 次课',period:'针对性口语训练',summary:'有一定词汇和语法基础，却长期卡分。训练聚焦理清思路、自然表达和稳定答题结构，让回答更贴合问题。',images:['z-1']},
  {name:'K同学',tag:'督学陪练',result:'总分 7.0',extra:'阅读 8.5 · 口语 6.5',period:'一个月督学陪练',summary:'考过两次仍未达到总分 7，阅读发挥不稳定，也因备考感到焦虑。通过每日督学、陪练与错题复盘，重新建立学习节奏。',images:['k-1','k-2']},
  {name:'H同学',tag:'短期备考',result:'总分 6.0',extra:'写作 6.5',period:'两周纸笔备考',summary:'四级险过，六级考了三次未过，只剩两周准备纸笔考试。原本预期 5.0–5.5，最终总分 6.0、写作 6.5。',images:['h-1']},
]
export function CaseStories(){
 const [active,setActive]=useState<number|null>(null),[photo,setPhoto]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement|null>(null)
 const open=active!==null
 useEffect(()=>{if(!open)return;dialog.current?.showModal();const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;trigger.current?.focus()}},[open])
 const close=()=>{dialog.current?.close();setActive(null)}
 const src=(name:string)=>`/testimonials/case-stories/${name}.png?v=2`
 return <section id="cases" className="case-stories"><div className="shell"><header className="cs-header"><div><p className="sf-eyebrow">真实学习记录</p><h1>每个人的起点不同，进步都有迹可循</h1><p>看看他们带着怎样的困惑开始，又怎样一步步走到出分。</p></div><span className="cs-count">精选学员故事</span></header><div className="cs-grid">{stories.map((story,index)=><article className="cs-card" key={story.name}><button className="cs-cover" type="button" aria-label={`查看${story.name}的反馈图片`} onClick={e=>{trigger.current=e.currentTarget;setPhoto(0);setActive(index)}}><img src={src(story.images[0])} alt={`${story.name}匿名成绩与学习反馈`} width="300" height="300" loading="lazy"/><span>{story.images.length} 张反馈 · 点击查看 ↗</span></button><div className="cs-copy"><div className="cs-person"><h2>{story.name}</h2><span>{story.tag}</span></div><p className="cs-result">{story.result}</p><p className="cs-extra">{story.extra}</p><p className="cs-summary">{story.summary}</p><div className="cs-period">{story.period}</div></div></article>)}</div></div>
 {active!==null&&<dialog className="sf-dialog" ref={dialog} aria-label={`${stories[active].name}反馈图片`} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} onKeyDown={e=>{if(e.key==='ArrowLeft')setPhoto(p=>(p+stories[active].images.length-1)%stories[active].images.length);if(e.key==='ArrowRight')setPhoto(p=>(p+1)%stories[active].images.length)}}><div className="sf-viewer"><div className="sf-toolbar"><span>{stories[active].name} · {photo+1} / {stories[active].images.length}</span><button autoFocus type="button" onClick={close} aria-label="关闭案例图片">关闭 ✕</button></div><img src={src(stories[active].images[photo])} alt={`${stories[active].name}反馈 ${photo+1}`}/>{stories[active].images.length>1&&<div className="sf-controls"><button type="button" onClick={()=>setPhoto(p=>(p+stories[active].images.length-1)%stories[active].images.length)}>← 上一张</button><button type="button" onClick={()=>setPhoto(p=>(p+1)%stories[active].images.length)}>下一张 →</button></div>}</div></dialog>}
 </section>
}
