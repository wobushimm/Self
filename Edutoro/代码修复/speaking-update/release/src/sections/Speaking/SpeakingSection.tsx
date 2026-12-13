import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Calendar, ChevronRight, Download, Eye, EyeOff, Library, MapPin, Mic, Pause, Search, Shuffle, Trash2 } from 'lucide-react'
import { AUTH_TOKEN_STORAGE_KEY, useWritingAuth, type WritingUser } from '../../auth/WritingAuthContext'
import recallsData from '../../data/recalls.json'
import speakingTopics from '../../data/speaking-topics.json'
import highFrequencyAdditions from '../../data/speaking-high-frequency-additions.json'
import type { ExamRecall, SpeakingQuestion, SpeakingTopic } from '../../types'
import { TopicIcon } from './TopicIcon'
import { groupHighFrequencyTopics } from './high-frequency-topics'

const topics = speakingTopics as SpeakingTopic[]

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
const allRecalls = recallsData as ExamRecall[]
interface HighFrequencyQuestion { id: string; title: string; question: string; zh: string; part?: number; sourceStatus?: string; season?: string }
const highFrequencyQuestions: HighFrequencyQuestion[] = [
  ...highFrequencyAdditions,
  { id: 'hf-1', title: 'Work or studies', question: 'Do you work or are you a student?', zh: '工作还是学习？' },
  { id: 'hf-2', title: 'Hometown', question: 'What do you like most about your hometown?', zh: '你最喜欢家乡的什么？' },
  { id: 'hf-3', title: 'Technology', question: 'What piece of technology do you use every day?', zh: '你每天都会用到什么科技产品？' },
  { id: 'hf-4', title: 'Describe a person', question: 'Describe someone who has influenced you.', zh: '描述一个影响过你的人。' },
  { id: 'hf-5', title: 'Describe a place', question: 'Describe a place you would like to visit.', zh: '描述一个你想去的地方。' },
  { id: 'hf-6', title: 'An important decision', question: 'Describe an important decision you have made.', zh: '描述一个你做过的重要决定。' },
]

const highFrequencyTopics = groupHighFrequencyTopics(highFrequencyQuestions, topics)

type View = 'library' | 'topic' | 'practice'
type LibraryTab = 'topics' | 'highFrequency' | 'recalls'
interface Recording { id: string; topicId: string; question: string; createdAt: string; durationSeconds?: number; audioUrl: string }

function pickQuestion(): { topic: SpeakingTopic; question: SpeakingQuestion } {
  const topic = topics[Math.floor(Math.random() * topics.length)]
  const question = topic.questions[Math.floor(Math.random() * topic.questions.length)]
  return { topic, question }
}

function blobToBase64(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

function authHeaders(): Record<string, string> {
  const token = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY) || ''
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export function SpeakingSection() {
  const { currentUser, openAuth } = useWritingAuth()
  const [view, setView] = useState<View>('library')
  const [libraryTab, setLibraryTab] = useState<LibraryTab>('topics')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [search, setSearch] = useState('')
  const [practice, setPractice] = useState(() => pickQuestion())
  const [practiceHighFrequency, setPracticeHighFrequency] = useState<(typeof highFrequencyQuestions)[number] | null>(null)
  const [recording, setRecording] = useState(false)
  const [recordingBlob, setRecordingBlob] = useState<Blob | null>(null)
  const [audioUrl, setAudioUrl] = useState('')
  const [recordingError, setRecordingError] = useState('')
  const [recordings, setRecordings] = useState<Recording[]>([])
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase()
    return query ? topics.filter((topic) => `${topic.titleEn} ${topic.titleZh} ${topic.questions.map((q) => `${q.questionEn} ${q.questionZh} ${q.cueCardTitle ?? ''}`).join(' ')}`.toLowerCase().includes(query)) : topics
  }, [search])
  const filteredHighFrequency = useMemo(() => {
    const query = search.trim().toLowerCase()
    return query ? highFrequencyTopics.filter((item) => `${item.titleEn} ${item.titleZh} ${item.questions.map((q) => `${q.questionEn} ${q.questionZh}`).join(' ')}`.toLowerCase().includes(query)) : highFrequencyTopics
  }, [search])
  const filteredRecalls = useMemo(() => {
    const query = search.trim().toLowerCase()
    return allRecalls.filter((item) => !query || `${item.subject} ${item.city} ${item.venue} ${item.content}`.toLowerCase().includes(query))
  }, [search])
  const filteredRecallTopics = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return topics
    return topics.filter((topic) => `${topic.titleEn} ${topic.titleZh} ${topic.questions.map((question) => `${question.questionEn} ${question.questionZh}`).join(' ')}`.toLowerCase().includes(query))
  }, [search])
  const activeQuestion = practiceHighFrequency ? practiceHighFrequency.question : practice.question.questionEn
  const activeTopicLabel = practiceHighFrequency ? '本季高频精选' : practice.topic.titleEn

  useEffect(() => {
    if (!currentUser) {
      setRecordings([])
      return
    }
    const load = async () => {
      try {
        const response = await fetch('/api/speaking-recordings', { headers: authHeaders() })
        if (response.ok) setRecordings((await response.json()).recordings || [])
      } catch { /* API may be unavailable during static preview. */ }
    }
    void load()
  }, [currentUser?.id])

  useEffect(() => () => {
    if (audioUrl.startsWith('blob:')) URL.revokeObjectURL(audioUrl)
    recorderRef.current?.stream.getTracks().forEach((track) => track.stop())
  }, [audioUrl])

  const startPractice = (highFrequency = false) => {
    if (highFrequency) {
      setPracticeHighFrequency(highFrequencyQuestions[Math.floor(Math.random() * highFrequencyQuestions.length)])
    } else {
      setPracticeHighFrequency(null)
      setPractice(pickQuestion())
    }
    setView('practice')
    setShowAnswer(false)
    clearTake()
  }

  const clearTake = () => {
    if (audioUrl.startsWith('blob:')) URL.revokeObjectURL(audioUrl)
    setAudioUrl('')
    setRecordingBlob(null)
    setRecordingError('')
  }

  const startRecording = async () => {
    try {
      if (!currentUser) {
        openAuth('login', 'navbar')
        throw new Error('请先登录，录音会跟随账号保存。')
      }
      const isLocalhost = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)
      if (!window.isSecureContext && !isLocalhost) {
        throw new Error('浏览器录音需要 HTTPS 域名或 localhost；当前页面可能会被浏览器拦截麦克风。')
      }
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('当前浏览器不支持录音')
      clearTake()
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []
      recorder.ondataavailable = (event) => { if (event.data.size > 0) chunksRef.current.push(event.data) }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        setRecordingBlob(blob)
        setAudioUrl(URL.createObjectURL(blob))
        stream.getTracks().forEach((track) => track.stop())
      }
      recorderRef.current = recorder
      recorder.start()
      setRecordingError('')
      setRecording(true)
    } catch (error) {
      setRecordingError(error instanceof Error ? error.message : '无法获取麦克风权限，请检查浏览器设置。')
    }
  }

  const stopRecording = () => { recorderRef.current?.stop(); setRecording(false) }

  const saveRecording = async () => {
    if (!recordingBlob) return
    try {
      if (!currentUser) {
        openAuth('login', 'navbar')
        throw new Error('请先登录后再保存录音。')
      }
      setRecordingError('')
      const audioBase64 = await blobToBase64(recordingBlob)
      const response = await fetch('/api/speaking-recordings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ topicId: practiceHighFrequency?.id || practice.topic.id, question: activeQuestion, mimeType: recordingBlob.type, audioBase64 }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || '录音保存失败')
      setRecordings((current) => [payload.recording, ...current])
      setRecordingError('录音已保存到你的练习库')
    } catch (error) {
      setRecordingError(error instanceof Error ? error.message : '录音保存失败，请稍后重试。')
    }
  }

  const deleteRecording = async (id: string) => {
    try {
      await fetch(`/api/speaking-recordings/${id}`, { method: 'DELETE', headers: authHeaders() })
      setRecordings((current) => current.filter((item) => item.id !== id))
    } catch { setRecordingError('删除录音失败，请稍后重试。') }
  }

  return <section id="speaking" className="section scroll-mt-24 bg-white"><div className="shell">
    <h1 className="mb-3 text-3xl font-black tracking-tight text-[var(--ink)] sm:text-4xl">口语练习</h1>

    {view !== 'library' && <button type="button" onClick={() => { setView('library'); setSelectedId(null); setPracticeHighFrequency(null); clearTake() }} className="mt-8 inline-flex items-center gap-1.5 text-sm font-black text-[var(--teal)]"><ArrowLeft size={16} />返回题库</button>}

    {view === 'library' && <><div className="mt-9 flex flex-wrap items-center justify-between gap-4"><div className="flex flex-wrap rounded-[8px] bg-[var(--bg)] p-1 ring-1 ring-black/10"><button type="button" onClick={() => setLibraryTab('topics')} className="rounded-[6px] px-4 py-2 text-sm font-black" style={{ background: libraryTab === 'topics' ? 'var(--charcoal)' : 'transparent', color: libraryTab === 'topics' ? '#fff' : 'var(--ink-2)' }}><Library size={15} className="mr-2 inline" />完整题库</button><button type="button" onClick={() => setLibraryTab('highFrequency')} className="rounded-[6px] px-4 py-2 text-sm font-black" style={{ background: libraryTab === 'highFrequency' ? 'var(--charcoal)' : 'transparent', color: libraryTab === 'highFrequency' ? '#fff' : 'var(--ink-2)' }}>本季高频</button><button type="button" onClick={() => setLibraryTab('recalls')} className="rounded-[6px] px-4 py-2 text-sm font-black" style={{ background: libraryTab === 'recalls' ? 'var(--charcoal)' : 'transparent', color: libraryTab === 'recalls' ? '#fff' : 'var(--ink-2)' }}>考点回忆</button></div><label className="relative block w-full max-w-sm"><Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-3)]" size={17} /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={libraryTab === 'recalls' ? '搜索已录入回忆或题库' : '搜索主题或题目'} className="w-full rounded-full border border-black/10 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--teal)]" /></label></div>
      {libraryTab === 'topics' && <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filteredTopics.map((topic) => <button key={topic.id} type="button" onClick={() => { setSelectedId(topic.id); setView('topic'); setShowAnswer(false) }} className="card card-lift group flex min-h-[176px] flex-col p-6 text-left"><div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[var(--yellow-soft)] text-[var(--ink)]"><TopicIcon name={topic.icon} /></div><span className="pill bg-[var(--bg)] text-[var(--ink-3)]">#{String(topic.num).padStart(2, '0')}</span></div><h3 className="mt-5 text-[18px] font-black text-[var(--ink)]">{topic.titleEn}</h3><p className="mt-1 text-sm font-bold text-[var(--ink-3)]">{topic.questionCount} 道题目{topic.newQuestionCount ? ` · 新增 ${topic.newQuestionCount} 道` : ''}</p><div className="mt-3 flex flex-wrap gap-2">{([1, 2, 3] as const).map((part) => { const count = topic.questions.filter((q) => (q.part ?? 1) === part).length; return count ? <span key={part} className="pill bg-[var(--yellow-soft)] text-[var(--ink)]">Part {part} · {count}</span> : null })}</div><span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-black text-[var(--teal)]">进入练习 <ChevronRight size={16} className="transition group-hover:translate-x-0.5" /></span></button>)}</div>}
      {libraryTab === 'highFrequency' && <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filteredHighFrequency.map((topic) => <button key={topic.id} type="button" onClick={() => { setSelectedId(topic.id); setView('topic'); setShowAnswer(false) }} className="card card-lift group min-h-[170px] p-6 text-left"><span className="pill bg-[var(--yellow-soft)] text-[var(--ink)]">{topic.questions.some((q) => q.sourceStatus === 'retained') ? '保留题' : topic.questions.some((q) => q.sourceStatus === 'evergreen') ? '万年老题' : '高频精选'}</span><h3 className="mt-4 text-xl font-black">{topic.titleEn}</h3><p className="mt-3 text-sm text-[var(--ink-3)]">{topic.questionCount} 道题目 · 新增 {topic.newQuestionCount ?? 0} 道</p><div className="mt-3 flex flex-wrap gap-2">{([1, 2, 3] as const).map((part) => { const count = topic.questions.filter((q) => (q.part ?? 1) === part).length; return count ? <span key={part} className="pill bg-[var(--yellow-soft)]">Part {part} · {count}</span> : null })}</div><p className="mt-4 text-sm font-black text-[var(--teal)]">查看题目 <ChevronRight size={16} className="inline" /></p></button>)}</div>}
      {libraryTab === 'recalls' && <SpeakingRecalls recalls={filteredRecalls} topics={filteredRecallTopics} />}
    </>}

    {view === 'topic' && selectedId && <TopicDetail key={selectedId} topic={[...topics, ...highFrequencyTopics].find((topic) => topic.id === selectedId)!} onPractice={(question) => { setPracticeHighFrequency(null); setPractice({ topic: [...topics, ...highFrequencyTopics].find((topic) => topic.id === selectedId)!, question }); setView('practice'); clearTake() }} showAnswer={showAnswer} setShowAnswer={setShowAnswer} />}
    {view === 'practice' && <PracticePanel question={activeQuestion} topicLabel={activeTopicLabel} showAnswer={showAnswer} setShowAnswer={setShowAnswer} recording={recording} audioUrl={audioUrl} recordingError={recordingError} onStart={startRecording} onStop={stopRecording} onSave={saveRecording} onNext={() => startPractice(Boolean(practiceHighFrequency))} currentUser={currentUser} onLogin={() => openAuth('login', 'navbar')} recordings={recordings} onDelete={deleteRecording} />}
  </div></section>
}

function TopicDetail({ topic, onPractice, showAnswer, setShowAnswer }: { topic: SpeakingTopic; onPractice: (question: SpeakingQuestion) => void; showAnswer: boolean; setShowAnswer: (value: boolean) => void }) {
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

function SpeakingRecalls({ recalls, topics: recallTopics }: { recalls: ExamRecall[]; topics: SpeakingTopic[] }) {
  const totalQuestions = recallTopics.reduce((sum, topic) => sum + topic.questionCount, 0)

  return (
    <div className="mt-7">
      <div className="rounded-[8px] bg-[var(--charcoal)] p-5 text-white shadow-[var(--shadow)] md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--yellow)]">IELTS Exam Recalls</p>
            <h3 className="mt-2 text-2xl font-black">雅思考点回忆</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-white/68">已录入的口语、写作、听力和阅读考点都会以卡片形式展示，不再按地区筛选。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-black text-white/80">全部真实回忆</span>
            <span className="rounded-full bg-[var(--yellow)] px-4 py-2 text-sm font-black text-[var(--ink)]">{recallTopics.length} 个主题 · {totalQuestions} 题</span>
          </div>
        </div>
      </div>

      <div className="mt-7 rounded-[8px] border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)] md:p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h4 className="text-lg font-black text-[var(--ink)]">全部考点回忆</h4>
            <p className="mt-1 text-sm leading-7 text-[var(--ink-2)]">按卡片浏览每一次已录入的真实考场反馈，可通过上方搜索查找城市、科目或关键词。</p>
          </div>
          <span className="rounded-full bg-[var(--teal-soft)] px-4 py-2 text-sm font-black text-[var(--teal)]">真实录入 {recalls.length} 条</span>
        </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {recalls.length ? recalls.map((recall) => (
              <article key={recall.id} className="rounded-[8px] border border-black/8 bg-white p-5 shadow-[var(--shadow-sm)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill bg-[#ffe9e2] text-[#c63c23]">{{ speaking: '口语', writing: '写作', listening: '听力', reading: '阅读' }[recall.subject] || recall.subject}</span>
                  {recall.difficulty && <span className="pill bg-[var(--bg)] text-[var(--ink-3)]">{recall.difficulty}</span>}
                  <span className="pill bg-white text-[var(--ink-3)] ring-1 ring-black/10">真实回忆</span>
                </div>
                <div className="mt-4 grid gap-3 rounded-[8px] bg-[var(--bg)] p-3 text-sm font-bold text-[var(--ink-3)] md:grid-cols-2">
                  <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[var(--teal)]" />{recall.date}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-[var(--teal)]" />{recall.city} · {recall.venue}</span>
                </div>
                <p className="mt-4 text-[15px] leading-8 text-[var(--ink-2)]">{recall.content}</p>
              </article>
            )) : (
              <div className="rounded-[8px] border border-black/8 bg-[var(--bg)] p-8 text-center">
                <p className="text-lg font-black text-[var(--ink)]">暂时没有匹配的考点回忆</p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-2)]">换一个城市、科目或题目关键词再试。</p>
              </div>
            )}
          </div>
      </div>

      <div className="mt-9 flex flex-col gap-2 border-t border-black/10 pt-7 md:flex-row md:items-end md:justify-between">
        <div>
          <h4 className="text-lg font-black text-[var(--ink)]">完整本季题库</h4>
          <p className="mt-1 text-sm leading-7 text-[var(--ink-2)]">包含 Part 1、Part 2 题卡和 Part 3 讨论题；本次新增置前，历史题目继续保留。</p>
        </div>
        <span className="text-sm font-black text-[var(--teal)]">2026 年 9—12 月</span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {recallTopics.length ? recallTopics.map((topic) => (
          <article key={topic.id} className="card overflow-hidden">
            <div className="flex items-start justify-between gap-4 border-b border-black/8 bg-[var(--bg)] p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--yellow)] font-black text-[var(--ink)]">{String(topic.num).padStart(2, '0')}</span>
                <div>
                  <h5 className="font-black text-[var(--ink)]">{topic.titleEn}</h5>
                  <p className="text-xs font-bold text-[var(--ink-3)]">{topic.questionCount} 道题目 · Part 1 / 2 / 3</p>
                </div>
              </div>
              <TopicIcon name={topic.icon} />
            </div>
            <div className="divide-y divide-black/8">
              {topic.questions.map((question, index) => (
                <div key={question.id} className="p-4">
                  <p className="text-xs font-black text-[var(--teal)]">Part {question.part ?? 1} · Q{index + 1}</p>
                  <p className="mt-1 whitespace-pre-line text-sm font-black leading-6 text-[var(--ink)]">{question.questionEn}</p>
                  {question.questionZh && <p className="mt-1 text-xs font-bold leading-5 text-[var(--ink-3)]">{question.questionZh}</p>}<QuestionMetadata question={question} />
                </div>
              ))}
            </div>
          </article>
        )) : (
          <div className="card p-8 text-center lg:col-span-2">
            <p className="text-lg font-black text-[var(--ink)]">暂时没有匹配的题库主题</p>
            <p className="mt-2 text-sm leading-7 text-[var(--ink-2)]">换一个搜索关键词再试。</p>
          </div>
        )}
      </div>

    </div>
  )
}

function PracticePanel({ question, topicLabel, showAnswer, setShowAnswer, recording, audioUrl, recordingError, onStart, onStop, onSave, onNext, currentUser, onLogin, recordings, onDelete }: { question: string; topicLabel: string; showAnswer: boolean; setShowAnswer: (value: boolean) => void; recording: boolean; audioUrl: string; recordingError: string; onStart: () => void; onStop: () => void; onSave: () => void; onNext: () => void; currentUser: WritingUser | null; onLogin: () => void; recordings: Recording[]; onDelete: (id: string) => void }) {
  return <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"><div className="card overflow-hidden"><div className="flex items-center justify-between bg-[var(--charcoal)] px-6 py-4 text-white"><p className="text-sm font-bold text-white/70">模拟练习</p><span className="pill bg-[var(--yellow)] text-[var(--ink)]">{topicLabel}</span></div><div className="p-6 md:p-8"><div className="rounded-[8px] bg-[var(--yellow-soft)] p-6"><p className="text-xl font-black leading-snug md:text-2xl">{question}</p></div><div className="mt-5 flex items-start gap-2 rounded-[8px] bg-[var(--bg)] p-4 text-sm leading-7 text-[var(--ink-2)]"><Mic size={16} className="mt-1 text-[var(--teal)]" />建议先用 20-30 秒组织思路，再完整回答。录音会保存到当前登录账号，换设备登录后也能回听。</div><div className="mt-5 rounded-[8px] bg-white p-4 ring-1 ring-black/10"><div className="flex flex-wrap items-center gap-3"><button type="button" onClick={recording ? onStop : onStart} className="btn btn-yellow !min-h-0 !px-4 !py-2.5 text-sm">{recording ? <Pause size={15} /> : <Mic size={15} />}{recording ? '停止录音' : '开始录音'}</button>{audioUrl && <><button type="button" onClick={onSave} className="btn btn-dark !min-h-0 !px-4 !py-2.5 text-sm"><Download size={15} />保存到练习库</button><audio src={audioUrl} controls className="w-full" /></>} </div>{recordingError && <p className="mt-3 text-sm font-bold text-[var(--teal)]">{recordingError}</p>}</div><div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => setShowAnswer(!showAnswer)} className="btn btn-outline">{showAnswer ? <EyeOff size={16} /> : <Eye size={16} />}{showAnswer ? '隐藏提示' : '查看提示'}</button><button type="button" onClick={onNext} className="btn btn-outline"><Shuffle size={16} />下一题</button></div>{showAnswer && <div className="mt-6 rounded-[8px] bg-[var(--teal-soft)] p-5 text-sm leading-7 text-[var(--ink-2)]">先给出直接回答，再补充一个具体例子，最后用一句让步或结果句收束。避免背诵完整模板。</div>}</div></div><aside className="space-y-4"><div className="rounded-[8px] bg-[var(--bg)] p-5 ring-1 ring-black/10"><p className="text-sm font-black">我的录音库</p><p className="mt-1 text-xs leading-6 text-[var(--ink-3)]">录音按登录账号云保存，可在不同设备同步查看。</p>{currentUser ? <div className="mt-4 rounded-[8px] bg-white p-3 ring-1 ring-black/10"><p className="text-xs font-black text-[var(--ink-3)]">当前账号</p><p className="mt-1 truncate text-sm font-black text-[var(--ink)]">{currentUser.displayName || currentUser.email}</p></div> : <button type="button" onClick={onLogin} className="btn btn-outline mt-4 w-full !min-h-0 !py-2.5 text-sm">登录后同步录音</button>}</div><div className="rounded-[8px] bg-white p-5 ring-1 ring-black/10"><div className="flex items-center justify-between gap-3"><p className="text-sm font-black">已保存 {recordings.length} 条</p><Library size={17} className="text-[var(--teal)]" /></div><div className="mt-4 space-y-3">{recordings.length === 0 ? <p className="text-xs leading-6 text-[var(--ink-3)]">{currentUser ? '完成一次录音并点击保存，这里会出现可回听的记录。' : '登录后会读取你的云端录音库。'}</p> : recordings.slice(0, 8).map((item) => <div key={item.id} className="rounded-[6px] bg-[var(--bg)] p-3"><p className="line-clamp-2 text-xs font-bold leading-5 text-[var(--ink-2)]">{item.question}</p><audio src={item.audioUrl} controls className="mt-2 w-full" /><button type="button" onClick={() => onDelete(item.id)} className="mt-2 inline-flex items-center gap-1 text-xs font-black text-[var(--red)]"><Trash2 size={13} />删除</button></div>)}</div></div></aside></div>
}
