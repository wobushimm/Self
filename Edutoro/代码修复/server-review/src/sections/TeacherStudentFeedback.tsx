import { useEffect, useRef, useState } from 'react'

const conversations = [
  { id:653, tag:'口语进步', title:'从课堂练习，到看得见的进步', text:'学员分享了跟随老师练习口语的经历，以及考试后的进步与感受。' },
  { id:654, tag:'表达自信', title:'从不敢开口，到愿意主动表达', text:'家长与老师一起记录孩子的变化：更愿意用英语交流，也更有信心。' },
  { id:655, tag:'生活应用', title:'学到的英语，也用在了生活里', text:'一次日常办事后的分享，让课堂里的练习有了具体的回响。' },
  { id:650, tag:'成长分享', title:'新的成长时刻，也想告诉老师', text:'从课堂到新的校园生活，老师的祝福一直都在。' },
  { id:651, tag:'温暖回应', title:'暂别课堂，仍期待再次相见', text:'一次课程暂别中的相互感谢，留下对下一次见面的期待。' },
  { id:652, tag:'师生牵挂', title:'“我们都期待再回到你的课堂”', text:'考试期间的问候与鼓励，延续着课堂之外的联系。' },
  { id:656, tag:'课堂认可', title:'喜欢这堂课，所以想继续学', text:'家长传达孩子对课堂的喜爱，并与老师沟通后续上课时间。' },
  { id:657, tag:'初次体验', title:'一堂体验课，开启下一次期待', text:'体验后的积极反馈，自然接上了下一节课的安排。' },
  { id:658, tag:'学习沟通', title:'认真讨论每一步学习安排', text:'从课堂表现到长期学习计划，家长和老师保持耐心沟通。' },
  { id:659, tag:'持续陪伴', title:'“希望她能继续跟着你学习”', text:'假期前的排课交流里，是对老师的信任与持续学习的期待。' },
]
export function TeacherStudentFeedback() {
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const open = active !== null
  useEffect(() => {
    if (!open) return
    dialog.current?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous; trigger.current?.focus() }
  }, [open])
  const close = () => { dialog.current?.close(); setActive(null) }
  const step = (delta: number) => setActive(value => value === null ? null : (value + delta + conversations.length) % conversations.length)
  const src = (id: number) => `/testimonials/student-feedback/feedback-${id}.webp`
  return <section className="teacher-feedback" aria-labelledby="teacher-feedback-title">
    <div className="shell"><header className="sf-header tf-header"><div><p className="sf-eyebrow">师生之间 · 课堂内外</p><h2 id="teacher-feedback-title">课堂之外，也有认真回应</h2><p className="sf-description">一句鼓励、一次分享、一份继续学习的期待，记录着课堂内外的陪伴。</p></div><button type="button" className="sf-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? '▶ 继续播放' : 'Ⅱ 暂停滑动'}</button></header></div>
    <div className={`sf-wall tf-wall${paused || open ? ' sf-paused' : ''}`}><div className="sf-lane"><div className="sf-track tf-track">{[0,1].map(copy => <div className="sf-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>{conversations.map((item,index) => <article className="tf-card" key={item.id}>
      <button className="tf-image" type="button" tabIndex={copy === 1 ? -1 : 0} aria-label={`查看师生交流：${item.title}`} onClick={event => { trigger.current = event.currentTarget; setActive(index) }}><img src={src(item.id)} alt={`${item.tag}：老师与学员或家长的交流截图`} loading="lazy" width="204" height="230" /><span>查看完整对话 ↗</span></button>
      <div className="tf-copy"><span className="tf-tag">{item.tag}</span><h3>{item.title}</h3></div>
    </article>)}</div>)}</div></div></div>
    <p className="sf-hint">鼠标悬停可暂停 · 点击图片查看完整对话</p>
    {active !== null && <dialog ref={dialog} className="sf-dialog tf-dialog" aria-label="师生交流完整截图" onCancel={event => {event.preventDefault();close()}} onClick={event => {if(event.target === event.currentTarget)close()}} onKeyDown={event => {if(event.key === 'ArrowLeft')step(-1);if(event.key === 'ArrowRight')step(1)}}><div className="sf-viewer"><div className="sf-toolbar"><span>{conversations[active].tag} · {active + 1} / 10</span><button type="button" autoFocus aria-label="关闭师生交流图片" onClick={close}>关闭 ✕</button></div><img src={src(conversations[active].id)} alt={conversations[active].title} /><div className="sf-controls"><button type="button" onClick={() => step(-1)}>← 上一张</button><button type="button" onClick={() => step(1)}>下一张 →</button></div></div></dialog>}
  </section>
}
