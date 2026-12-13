import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import recallsData from '../data/recalls.json'
import type { ExamRecall } from '../types'
import { ExamRecallCards } from './ExamRecallCards'
import { SpeakingRecalls } from './Speaking/SpeakingRecalls'

const TABS = [
  { id: 'speaking', label: '口语回忆' },
  { id: 'computer', label: '机考回忆' },
  { id: 'paper', label: '纸考回忆' },
] as const
const recalls = (recallsData as ExamRecall[]).slice().sort((a, b) => b.date.localeCompare(a.date) || (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))

export function RecallsSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('speaking')
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const filteredRecalls = useMemo(() => recalls.filter((item) => (tab === 'speaking' ? item.subject === 'speaking' : item.subject !== 'speaking' && (item.examMode ?? 'computer') === tab) && (!query ||
    `${item.date} ${item.city} ${item.venue} ${item.content}`.toLowerCase().includes(query))), [query, tab])
  const label = TABS.find((item) => item.id === tab)!.label

  return (
    <section id="recalls" className="section scroll-mt-24 bg-white">
      <div className="shell">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-[var(--teal)]">IELTS Exam Recalls</p>
        <h1 className="mb-3 text-3xl font-black tracking-tight text-[var(--ink)] sm:text-4xl">考点回忆</h1>
        <p className="text-sm leading-7 text-[var(--ink-3)]">汇集考场反馈，按口语、机考和纸考浏览近期考情。</p>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap rounded-[8px] bg-[var(--bg)] p-1 ring-1 ring-black/10" role="group" aria-label="考点回忆分类">
            {TABS.map((item) => (
              <button key={item.id} type="button" aria-pressed={tab === item.id} aria-controls="recalls-content" onClick={() => { setTab(item.id); setSearch('') }}
                className="rounded-[6px] px-4 py-2 text-sm font-black transition"
                style={{ background: tab === item.id ? 'var(--charcoal)' : 'transparent', color: tab === item.id ? '#fff' : 'var(--ink-2)' }}>
                {item.label}
              </button>
            ))}
          </div>
          {(
            <label className="relative block w-full max-w-sm">
              <span className="sr-only">搜索{label}</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-3)]" size={17} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索城市、考点或题目关键词"
                className="w-full rounded-full border border-black/10 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--teal)]" />
            </label>
          )}
        </div>
        <div id="recalls-content">
          {tab === 'speaking' ? <SpeakingRecalls recalls={filteredRecalls} /> : (
            <ExamRecallCards recalls={filteredRecalls} title={`${label} · 听力 / 阅读 / 写作`} />
          )}
        </div>
      </div>
    </section>
  )
}
