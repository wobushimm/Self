import { ExamRecallCards } from '../ExamRecallCards'
import type { ExamRecall } from '../../types'

export function SpeakingRecalls({ recalls }: { recalls: ExamRecall[] }) {

  return (
    <div className="mt-7">
      <div className="rounded-[8px] bg-[var(--charcoal)] p-5 text-white shadow-[var(--shadow)] md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--yellow)]">IELTS Exam Recalls</p>
            <h3 className="mt-2 text-2xl font-black">口语考点回忆</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-white/68">浏览口语考场反馈，结合 Part 1、Part 2 和 Part 3 题目备考。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-black text-white/80">口语考场反馈</span>
            <span className="rounded-full bg-[var(--yellow)] px-4 py-2 text-sm font-black text-[var(--ink)]">{recalls.length} 条口语回忆</span>
          </div>
        </div>
      </div>

      <ExamRecallCards recalls={recalls} title="口语考场回忆" />

    </div>
  )
}
