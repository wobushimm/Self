import { useState } from 'react'
import { Mic, Eye } from 'lucide-react'
import { TopicIcon } from '../server-review/src/sections/Speaking/TopicIcon'
import type { SpeakingTopic, SpeakingQuestion } from '../server-review/src/types'
import './speaking.css'
function splitCueCard(text: string) {
  const match = /\s*You should say\s*[:：]\s*/i.exec(text)
  return match
    ? { prompt: text.slice(0, match.index).trim(), cues: text.slice(match.index + match[0].length).trim() }
    : { prompt: text, cues: '' }
}

function questionPeriod(question: SpeakingQuestion) {
  return question.season === '2026-09-12' ? '2026 年 9—12 月' : '历史题库 · 考季未记录'
}

function questionRegion(question: SpeakingQuestion) {
  return question.region === 'international' ? '非大陆地区' : question.region === 'mainland' ? '大陆地区' : ''
}

function QuestionMetadata({ question }: { question: SpeakingQuestion }) {
  return <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-[var(--ink-3)]">
    <span>Part {question.part ?? 1}</span>
    <span>出题考季：{questionPeriod(question)}</span>
    {questionRegion(question) && <span>{questionRegion(question)}</span>}
    {question.updatedAt && <span className="text-[var(--teal)]">本次新增</span>}
  </div>
}
export function TopicDetail({ topic, onPractice, showAnswer, setShowAnswer }: { topic: SpeakingTopic; onPractice: (question: SpeakingQuestion) => void; showAnswer: boolean; setShowAnswer: (value: boolean) => void }) {
  const availableParts = ([1, 2, 3] as const).filter((part) => topic.questions.some((q) => (q.part ?? 1) === part))
  const [part, setPart] = useState<1 | 2 | 3>(availableParts[0] ?? 1)
  const questions = topic.questions.filter((q) => (q.part ?? 1) === part)
  return <div className="mt-9 space-y-4">
    <div className="card p-6">
      <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-[var(--yellow-soft)]"><TopicIcon name={topic.icon} /></div><div><p className="text-xs font-black text-[var(--teal)]">Topic {topic.num}</p><h3 className="text-xl font-black">{topic.titleEn}</h3>{topic.titleZh && <p className="mt-1 text-sm text-[var(--ink-3)]">{topic.titleZh}</p>}</div></div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="选择口语考试 Part">
        {([1, 2, 3] as const).map((value) => { const count = topic.questions.filter((q) => (q.part ?? 1) === value).length; return <button key={value} type="button" disabled={!count} aria-pressed={part === value} onClick={() => { setPart(value); setShowAnswer(false) }} className="btn btn-outline !min-h-0 !px-4 !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-40" style={{ background: part === value ? 'var(--charcoal)' : 'transparent', color: part === value ? '#fff' : 'var(--ink-2)' }}>Part {value} · {count}</button> })}
      </div>
      <p className="mt-4 text-sm text-[var(--ink-3)]">{part === 1 ? 'Part 1 日常问答' : part === 2 ? 'Part 2 个人陈述题卡' : 'Part 3 延伸讨论'} · 本次新增优先展示</p>
    </div>
    {questions.map((question, index) => <article key={question.id} className="card overflow-hidden">
      <div className="p-6" style={{ borderLeft: '5px solid var(--yellow)' }}>
        <span className="pill bg-[var(--yellow-soft)] text-[var(--ink)]">Part {part} · Q{index + 1}</span>
        {question.cueCardTitle && <h4 className="mt-3 text-sm font-black text-[var(--teal)]">{question.cueCardTitle}</h4>}
        <p className="mt-3 whitespace-pre-line text-lg font-black leading-relaxed">{splitCueCard(question.questionEn).prompt}</p>
        {question.questionZh && part !== 2 && <p className="mt-2 text-sm leading-7 text-[var(--ink-3)]">{question.questionZh}</p>}
        <QuestionMetadata question={question} />
        <button type="button" onClick={() => onPractice(question)} className="btn btn-yellow mt-4 !min-h-0 !px-4 !py-2.5 text-sm"><Mic size={16} />练习这道题</button>
      </div>
      {showAnswer && <div className="border-t border-black/8 bg-[var(--yellow-soft)] px-6 py-5">
        {splitCueCard(question.questionEn).cues && <div className="mb-5 text-[15px] leading-[1.8] text-[var(--ink-2)]"><p className="font-bold">You should say:</p><p className="whitespace-pre-line">{splitCueCard(question.questionEn).cues}</p></div>}
        <p className="text-xs font-black tracking-wide text-[var(--teal)]">MODEL ANSWER</p>
        <p className="mt-3 text-[15px] leading-[1.8] text-[var(--ink-2)]">{question.modelAnswerEn.trim() || `Practice prompt: Give a 30-45 second answer about ${topic.titleEn}. Include one personal example and one reason.`}</p>
      </div>}
    </article>)}
    <button type="button" onClick={() => setShowAnswer(!showAnswer)} className="btn btn-outline"><Eye size={16} />{showAnswer ? '隐藏示例答案' : '显示示例答案'}</button>
  </div>
}
