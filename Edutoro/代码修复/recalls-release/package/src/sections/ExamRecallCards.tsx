import { Calendar, MapPin } from 'lucide-react'
import type { ExamRecall } from '../types'

function RecallContent({ content }: { content: string }) {
  const lines = content.replace(/\\+n/g, '\n').replace(/\r\n?/g, '\n').split('\n').map((line) => line.trim()).filter(Boolean)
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

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {recalls.length ? recalls.map((recall) => (
              <article key={recall.id} className="rounded-[8px] border border-black/8 bg-white p-5 shadow-[var(--shadow-sm)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill bg-[#ffe9e2] text-[#c63c23]">{{ exam: '综合考试', speaking: '口语', writing: '写作', listening: '听力', reading: '阅读' }[recall.subject] || recall.subject}</span>
                  <span className="pill bg-white text-[var(--ink-3)] ring-1 ring-black/10">真实回忆</span>
                </div>
                <div className="mt-4 grid gap-3 rounded-[8px] bg-[var(--bg)] p-3 text-sm font-bold text-[var(--ink-3)] md:grid-cols-2">
                  <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[var(--teal)]" />{recall.date}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-[var(--teal)]" />{[recall.city, recall.venue].filter(Boolean).join(' · ')}</span>
                </div>
                {recall.source && <p className="mt-3 text-xs text-[var(--ink-3)]">来源：{recall.source}</p>}
                <RecallContent content={recall.content} />
                {Boolean(recall.images?.length) && <div className="mt-4 flex flex-wrap gap-2">{recall.images?.map((image) => <a key={`${image.label}-${image.url}`} href={image.url} target="_blank" rel="noopener noreferrer" className="rounded-[6px] bg-[var(--teal-soft)] px-3 py-2 text-sm font-bold text-[var(--teal)]">查看{image.label}</a>)}</div>}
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
