import { useEffect, useState } from 'react'
import { ArrowRight, CalendarCheck, Check, MessageCircle, Target, UsersRound } from 'lucide-react'

interface SupervisionSectionProps {
  onContact: () => void
  compact?: boolean
}

const serviceSteps = [
  {
    icon: Target,
    code: '01',
    title: '入学诊断',
    subtitle: '找准薄弱项',
    text: '结合基础、目标分与考期，确定学习重点。',
  },
  {
    icon: CalendarCheck,
    code: '02',
    title: '每日计划',
    subtitle: '今天学什么，一目了然',
    text: '把备考目标拆成每天可完成的任务。',
  },
  {
    icon: MessageCircle,
    code: '03',
    title: '督学答疑',
    subtitle: '跟进进度，及时答疑',
    text: '跟进任务完成情况，及时调整学习节奏。',
  },
  {
    icon: UsersRound,
    code: '04',
    title: '中外教陪练',
    subtitle: '方法与表达一起练',
    text: '中教讲方法，外教练交流。',
  },
  { icon: Target, code: '05', title: '全科辅导', subtitle: '按需组合听说读写', text: '口语陪练、作文精批、听读复盘，重点补弱。' },
]

const caseTitles = ['入营需求与目标', '学员真实认可', '训练方案与执行陪伴', '口语表达逐条反馈', '口语诊断与练习方向', '学员出分与带练体验', '听力疑问，及时解答', '发音练习，老师指导']

export function SupervisionSection({ onContact, compact = false }: SupervisionSectionProps) {

  const [activeCase, setActiveCase] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActiveCase(value => (value + 1) % caseTitles.length), 3000)
    return () => window.clearInterval(timer)
  }, [paused])
  return (
    <section id="supervision" className={`${compact ? 'pb-[82px] pt-10 md:pb-[104px] md:pt-14' : 'section'} scroll-mt-24 bg-white`}>
      <div className="shell">
        <div>
          <div>
            <p className="eyebrow">定制化督学 · 雅思带学营</p>
            <h2 className="heading mt-3">
              <span className="block sm:inline">雅思带学营</span>
              <span className="mt-3 block text-xl font-bold text-[var(--ink-2)] md:text-2xl">每天知道怎么学，每一步都有人带。</span>
            </h2>
            <p className="lede whitespace-pre-line">
              {`定制计划、老师带练、每日跟进，让备考有方向，也有反馈。`}
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
            <div className="min-w-0 w-full max-w-[420px] self-start justify-self-center overflow-hidden rounded-xl border border-black/10 bg-[#f6f5ef]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)} aria-label="真实带学案例轮播">
              <div className="flex items-center justify-between px-5 py-4"><h3 className="font-black text-[var(--teal)]">真实带学 · 学员反馈</h3><button type="button" className="text-sm font-bold" onClick={() => setPaused(value => !value)}>{paused ? '播放' : '暂停'}</button></div>
              <div className="overflow-hidden">
                <div className="flex transition-transform duration-700 motion-reduce:transition-none" style={{ transform: `translateX(-${activeCase * 100}%)` }}>
                  {caseTitles.map((title, index) => <figure key={title} className="w-full shrink-0">
                    <a href={`/supervision/camp/real-${index + 1}.jpg`} target="_blank" rel="noreferrer" tabIndex={activeCase === index ? 0 : -1} aria-label={`查看${title}原图`}><img src={`/supervision/camp/real-${index + 1}.jpg`} alt={title} className="h-[360px] w-full object-contain md:h-[420px]" /></a>
                    <figcaption className="px-5 pt-5 text-center text-lg font-black">{title}</figcaption>
                  </figure>)}
                </div>
              </div>
              <div className="flex justify-center gap-2 px-5 py-5">{caseTitles.map((title, index) => <button key={title} type="button" onClick={() => setActiveCase(index)} aria-label={`查看${title}`} aria-pressed={activeCase === index} className={`h-3 rounded-full transition-all ${activeCase === index ? 'w-7 bg-[var(--teal)]' : 'w-3 bg-black/20'}`} />)}</div>
              <p className="pb-5 text-center text-sm text-[var(--ink-2)]">更多精彩，等你发现</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {serviceSteps.map(({ icon: Icon, code, title, subtitle, text }) => (
                <div key={title} className="min-h-[190px] rounded-[8px] border border-[#eadc9e] bg-[#fff8d9] p-5 shadow-[0_18px_42px_-32px_rgba(23,23,23,0.3)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#fff6cb] hover:shadow-[0_24px_48px_-32px_rgba(23,23,23,0.4)] md:p-6">
                  <div className="flex items-center justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-white text-[var(--teal)] shadow-[0_8px_22px_-18px_rgba(15,143,124,0.7)] ring-1 ring-black/10"><Icon size={21} /></span><span className="text-4xl font-black leading-none text-[#cfc18a] opacity-70">{code}</span></div>
                  <h3 className="mt-5 text-xl font-black text-[#151515]">{title}</h3>
                  <p className="mt-2 text-sm font-black leading-6 text-[#252218]">{subtitle}</p>
                  <p className="mt-3 text-[15px] leading-7 text-[#5b563f]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">28 天陪伴</p>
              <h2 className="heading mt-3">选择适合你的带学方案</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-2)]">按备考需求选择陪伴强度。</p>
          </div>
          <figure className="mt-8 overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_22px_70px_-42px_rgba(23,23,23,0.35)]">
            <img
              src="/supervision/accompaniment-services-20261023.png"
              alt="雅思选择适合你的带学方案内容对比表"
              className="block w-full object-contain"
            />
          </figure>
        </div>

        <div className="mt-12">
          <div className="rounded-[8px] bg-[var(--charcoal)] p-6 text-white md:p-8"><p className="text-xs font-black uppercase tracking-[0.15em] text-[var(--yellow)]">Service promise</p><h2 className="mt-3 text-3xl font-black leading-tight">服务保障</h2><div className="mt-7 space-y-4">{['购买后 7 天内支持无理由退款。', '特殊情况可申请累计最多 7 天暂停。', '已完成服务按实际完成部分正常结算。', '督学与老师协作，计划会随模考结果动态调整。'].map((item) => <p key={item} className="flex items-start gap-3 text-sm leading-7 text-white/78"><Check size={17} className="mt-1 shrink-0 text-[var(--yellow)]" strokeWidth={3} />{item}</p>)}</div><button type="button" onClick={onContact} className="btn btn-yellow mt-8">咨询带学方案 <ArrowRight size={16} /></button></div>
        </div>
      </div>


    </section>
  )
}
