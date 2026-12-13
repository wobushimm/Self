import { Calendar, MapPin } from 'lucide-react'
import type { ExamRecall } from '../types'

function RecallContent({ content }: { content: string }) {
  const lines = content.replace(/雅思哥/g, '').replace(/\\+n/g, '\n').replace(/\r\n?/g, '\n').split('\n').map((line) => line.trim()).filter(Boolean)
  const blocks: Array<{ title: string; lines: string[] }> = []
  for (const line of lines) {
    if (/^(听力|阅读|写作|考官印象)$/.test(line)) blocks.push({ title: line, lines: [] })
    else {
      if (!blocks.length) blocks.push({ title: '', lines: [] })
      blocks[blocks.length - 1].lines.push(line)
    }
  }
  return <div className="mt-4 space-y-6 text-[15px] leading-6 text-[var(--ink-2)]">
    {blocks.map((block, index) => <div key={index}>
      {block.title && <h5 className="font-black text-[var(--ink)]">{block.title}</h5>}
      {block.lines.map((line, lineIndex) => /^(Section|Passage|Task|Part)\s*[1-4]\s*[:：]?$/i.test(line)
        ? <h6 key={lineIndex} className={`${lineIndex > 0 ? 'mt-2' : ''} font-bold text-[var(--ink)]`}>{line}</h6>
        : <p key={lineIndex} className="break-words">{line}</p>)}
    </div>)}
  </div>
}

export function ExamRecallCards({ recalls, title }: { recalls: ExamRecall[]; title: string }) {
  return (
      <div className="mt-7 rounded-[8px] border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)] md:p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h4 className="text-lg font-black text-[var(--ink)]">{title}</h4>
            <p className="mt-1 text-sm leading-7 text-[var(--ink-2)]">按考试日期从新到旧排列，可通过上方搜索查找城市、考点或关键词。</p>
          </div>
          <span className="rounded-full bg-[var(--teal-soft)] px-4 py-2 text-sm font-black text-[var(--teal)]">真实录入 {recalls.length} 条</span>
        </div>

          <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
            {recalls.length ? recalls.map((recall) => (
              <article key={recall.id} className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold text-[var(--ink)]"><Calendar size={15} className="shrink-0 text-[var(--teal)]" />{recall.date}</span>
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="rounded-md bg-[var(--teal-soft)] px-2 py-1 text-[var(--teal)]">{{ exam: '综合考试', speaking: '口语', writing: '写作', listening: '听力', reading: '阅读' }[recall.subject] || recall.subject}</span>
                    <span className="text-[var(--ink-3)]">真实回忆</span>
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-2 border-b border-slate-100 pb-4 text-sm leading-6 text-[var(--ink-2)]">
                  <MapPin size={16} className="mt-1 shrink-0 text-[var(--teal)]" />
                  <span className="min-w-0 break-words">{[recall.city, recall.venue].filter(Boolean).join(' · ')}</span>
                </div>
                <RecallContent content={recall.content} />
              </article>
            )) : (
              <div className="rounded-[8px] border border-black/8 bg-[var(--bg)] p-8 text-center">
                <p className="text-lg font-black text-[var(--ink)]">暂时没有匹配的考点回忆</p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-2)]">换一个城市、考点或题目关键词再试。</p>
              </div>
            )}
          </div>
      </div>

  )
}
