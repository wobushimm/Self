import { useEffect, useRef, useState } from 'react'
import './student-feedback.css'
import { TeacherStudentFeedback } from './TeacherStudentFeedback'

// Curated from feedback/: repeated crops and teacher exchanges are excluded.
const ids = [597,598,599,600,601,602,603,605,606,609,610,611,612,613,614,615,616,618,619,621,624,625,626,627,628,629,630,635,636,637,638,640,641,642,643,644,645]
export function StudentFeedback() {
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const src = (index: number) => `/testimonials/student-feedback/feedback-${ids[index]}.webp`
  useEffect(() => {
    if (active === null) return
    dialog.current?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous; trigger.current?.focus() }
  }, [active === null])
  const close = () => { dialog.current?.close(); setActive(null) }
  const step = (delta: number) => setActive(current => current === null ? null : (current + delta + ids.length) % ids.length)
  return <><section className="student-feedback" aria-labelledby="feedback-title">
    <div className="shell sf-header">
      <div><p className="sf-eyebrow">每一份努力，都值得被看见</p><h2 id="feedback-title">更多进步，藏在这些真实反馈里</h2><p className="sf-description">从备考时的陪伴，到出分后的分享，听听同学们怎么说。</p></div>
      <button className="sf-toggle" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? '▶ 继续播放' : 'Ⅱ 暂停滑动'}</button>
    </div>
    <div className={`sf-wall${paused || active !== null ? ' sf-paused' : ''}`}>
      {[ids].map((row, rowIndex) => <div className={`sf-lane sf-lane-${rowIndex}`} key={rowIndex}>
        <div className="sf-track">{[0,1].map(copy => <div className="sf-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>{row.map(id => {
          const index = ids.indexOf(id)
          return <button type="button" key={id} tabIndex={copy === 1 ? -1 : 0} className="sf-card" onClick={event => { trigger.current = event.currentTarget; setActive(index) }} aria-label={`放大学员反馈 ${index + 1}`}>
            <img src={src(index)} alt={`学员学习与出分反馈截图 ${index + 1}`} loading="lazy" width="250" height="310" />
            <span>查看完整反馈 ↗</span>
          </button>
        })}</div>)}</div>
      </div>)}
    </div>
    <p className="sf-hint">鼠标悬停可暂停 · 点击图片查看完整反馈</p>
    {active !== null && <dialog ref={dialog} className="sf-dialog" aria-label="学员反馈大图" onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) close() }} onKeyDown={event => { if(event.key === 'ArrowLeft') step(-1); if(event.key === 'ArrowRight') step(1) }}>
      <div className="sf-viewer"><div className="sf-toolbar"><span>学员反馈 {active + 1} / {ids.length}</span><button type="button" onClick={close} aria-label="关闭图片" autoFocus>关闭 ✕</button></div><img src={src(active)} alt={`学员反馈 ${active + 1} 完整截图`} /><div className="sf-controls"><button type="button" onClick={() => step(-1)}>← 上一张</button><button type="button" onClick={() => step(1)}>下一张 →</button></div></div>
    </dialog>}
  </section><TeacherStudentFeedback /></>
}

export { CaseStories } from './CaseStories'

export { VerificationLoginPreview } from '../auth/VerificationLoginPreview'
