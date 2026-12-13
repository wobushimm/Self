import { useState } from 'react'
import { ArrowRight, CalendarCheck, Check, ChevronRight, MessageCircle, Quote, Target, UsersRound, X } from 'lucide-react'

interface SupervisionSectionProps {
  onContact: () => void
  compact?: boolean
}

const serviceSteps = [
  {
    icon: Target,
    code: '01',
    title: '入学诊断',
    subtitle: '了解你的基础，找到提分重点',
    text: '分析目标分、考试时间和当前水平，制定专属备考方向。',
  },
  {
    icon: CalendarCheck,
    code: '02',
    title: '每日计划',
    subtitle: '每天都有明确学习任务',
    text: '根据备考阶段拆解任务，让学习更加高效。',
  },
  {
    icon: MessageCircle,
    code: '03',
    title: '督学答疑',
    subtitle: '陪你完成计划，解决学习难题',
    text: '早中晚跟进进度，及时反馈学习情况。',
  },
  {
    icon: UsersRound,
    code: '04',
    title: '中外教陪练',
    subtitle: '提升技巧，也练真实表达',
    text: '中教强化方法，外教模拟交流场景，提升口语实战能力。',
  },
]

const studentStories = [
  {
    name: '小文同学',
    tag: '二战突破',
    title: '12 节课后，写作从 5.5 到 7.5，总分 7',
    summary: '“我终于不用再怀疑自己了。原来不是要把句子写得越复杂越好，而是要写得准确、自然。”',
    facts: ['备考经历：已考过 2 次', '学习安排：12 节课 + 1 个多月督学', '结果：写作 5.5 → 7.5，总分 7'],
    paragraphs: [
      '我之前已经考过两次，最让我着急的是口语一直卡在 6 分。那时候我总觉得自己词汇和语法都堆得够多了，可分数就是不动。开始上课以后，老师先没有让我继续背“高级句”，而是带我一点点看回答到底有没有贴住问题。',
      '后来我才明白，真正的问题是表达的颗粒度：我以前回答看起来复杂，实际上常常没有说到考官最想听的点。有些句子是为了复杂而复杂，听起来并不自然。我们把每个题目拆开练，把“能用”但不合适的表达换成更准确、更顺的说法。',
      '督学阶段帮我把每天要做的事列得很清楚：哪天练口语、哪天整理写作问题、错题怎么复盘。一个多月后查到成绩时，我看到写作 7.5 真的不敢相信。总分 7 的那一刻，我第一个想法是：幸好没有在第二次考试后直接放弃。',
      '这次考试的阅读三篇都碰到了考题回忆里的原题方向，让我更确定备考不仅是刷得多，更要刷得有方向。对我来说，真正有用的是把薄弱项找准，再按计划一点点完成。',
    ],
    images: [
      { src: '/supervision/stories/xiaowen-1.png', alt: '小文同学写作 7.5 成绩反馈聊天截图（一）' },
      { src: '/supervision/stories/xiaowen-2.png', alt: '小文同学写作 7.5 成绩反馈聊天截图（二）' },
    ],
  },
  {
    name: '小凡同学',
    tag: '两周冲刺',
    title: '零基础起步，两周纸笔考拿到 6 分',
    summary: '“我原本觉得 5 分就可以了，没想到最后真的拿到了 6 分。”',
    facts: ['起点：零基础起步', '备考周期：2 周', '结果：雅思纸笔考 6 分'],
    paragraphs: [
      '我找到老师时已经临近考试，还是最后一次纸笔考试，时间非常紧。刚开始我其实没敢给自己定很高的目标，觉得能稳住 5 分就不错了。做完测评后，老师没有让我盲目补所有内容，而是先给我做了一份只针对这两周的学习计划。',
      '我跟着 Tony 老师练口语和写作，督学老师则每天早中晚跟进：今天的任务有没有完成、哪里没听懂、明天要不要调整。以前我一个人备考，卡住了就会拖着；那两周虽然强度很大，但每天都知道下一步做什么。',
      '出分时我看到总分 6.0，听力和阅读居然也拿到了 6，真的有点懵。对我来说，这不是“临时抱佛脚就一定能成功”，而是老师帮我在有限时间里抓住了最值得投入的事情，让我没有把时间浪费在不重要的地方。',
      '现在回头看，基础弱并不代表没有机会。找对方法、认真完成每天的小任务，再及时得到反馈，真的会比一个人硬扛轻松很多。',
    ],
    images: [
      { src: '/supervision/stories/xiaofan-1.png', alt: '小凡同学两周纸笔考出分 6.0 成绩反馈截图（一）' },
      { src: '/supervision/stories/xiaofan-2.png', alt: '小凡同学两周纸笔考出分 6.0 成绩反馈截图（二）' },
      { src: '/supervision/stories/xiaofan-3.png', alt: '小凡同学两周纸笔考出分 6.0 成绩反馈截图（三）' },
    ],
  },
]

export function SupervisionSection({ onContact, compact = false }: SupervisionSectionProps) {
  const [selectedStory, setSelectedStory] = useState<(typeof studentStories)[number] | null>(null)

  return (
    <section id="supervision" className={`${compact ? 'pb-[82px] pt-10 md:pb-[104px] md:pt-14' : 'section'} scroll-mt-24 bg-white`}>
      <div className="shell">
        <div>
          <div>
            <p className="eyebrow">督学</p>
            <h2 className="heading mt-3 lg:whitespace-nowrap">
              <span className="block sm:inline">没有方向？总是拖延？</span>
              <span className="block sm:inline">不知道如何做计划？</span>
            </h2>
            <p className="lede whitespace-pre-line">
              {`很多同学不是不知道怎么学，而是坚持不到最后。\n我们帮你拆目标、排任务、记进度、动态调整，并同步安排中外教陪练。`}
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
            <figure className="flex min-h-[260px] items-center overflow-hidden rounded-[8px] bg-[var(--bg)] p-3 shadow-[0_24px_70px_-42px_rgba(23,23,23,0.34)] ring-1 ring-black/10 sm:min-h-[360px] lg:min-h-[452px]">
              <img src="/supervision/custom-plan-workspace.svg" alt="微信聊天、Excel 表格和 Word 文档组成的定制学习计划页面" className="block h-full w-full object-contain object-center" />
            </figure>

            <div className="grid gap-4 sm:grid-cols-2">
              {serviceSteps.map(({ icon: Icon, code, title, subtitle, text }) => (
                <div key={title} className="min-h-[218px] rounded-[8px] border border-[#eadc9e] bg-[#fff8d9] p-5 shadow-[0_18px_42px_-32px_rgba(23,23,23,0.3)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#fff6cb] hover:shadow-[0_24px_48px_-32px_rgba(23,23,23,0.4)] md:p-6">
                  <div className="flex items-center justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-white text-[var(--teal)] shadow-[0_8px_22px_-18px_rgba(15,143,124,0.7)] ring-1 ring-black/10"><Icon size={21} /></span><span className="text-4xl font-black leading-none text-[#cfc18a] opacity-70">{code}</span></div>
                  <h3 className="mt-5 text-xl font-black text-[#151515]">{title}</h3>
                  <p className="mt-2 text-sm font-black leading-6 text-[#252218]">{subtitle}</p>
                  <p className="mt-3 text-[15px] leading-7 text-[#5b563f]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">28 天陪伴</p>
              <h2 className="heading mt-3">全程陪伴督学服务</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-2)]">不同目标对应不同陪伴强度，重点放在计划执行、口语陪练、作文精批和每日反馈。</p>
          </div>
          <figure className="mt-8 overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_22px_70px_-42px_rgba(23,23,23,0.35)]">
            <img
              src="/supervision/plans-20260928-v2.png"
              alt="雅思全程陪伴督学服务内容对比表"
              className="block w-full object-contain"
            />
          </figure>
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Student stories</p>
              <h2 className="heading mt-3">学员经验分享</h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-[var(--ink-2)]">以下案例均已匿名处理。点击卡片，查看不同基础、时间安排与备考重点下的学习过程。</p>
          </div>

          <div className="mt-8 grid max-w-5xl gap-5 md:grid-cols-2">
            {studentStories.map((story) => (
              <button
                key={story.name}
                type="button"
                onClick={() => setSelectedStory(story)}
                className="group flex min-h-[238px] flex-col rounded-[8px] border border-black/10 bg-white p-5 text-left shadow-[0_18px_42px_-32px_rgba(23,23,23,0.42)] transition duration-200 hover:-translate-y-1 hover:border-[#d8b929] hover:shadow-[0_26px_48px_-30px_rgba(23,23,23,0.45)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[var(--yellow-soft)] px-3 py-1 text-xs font-black text-[#554711]">{story.tag}</span>
                  <ChevronRight size={18} className="text-[var(--teal)] transition group-hover:translate-x-1" />
                </div>
                <p className="mt-8 text-xl font-black text-[#151515]">{story.name}</p>
                <h3 className="mt-2 text-xl font-black leading-snug text-[#151515]">{story.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--ink-2)]">{story.summary}</p>
                <span className="mt-auto pt-5 text-sm font-black text-[var(--teal)]">查看完整经验分享</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="rounded-[8px] bg-[var(--charcoal)] p-6 text-white md:p-8"><p className="text-xs font-black uppercase tracking-[0.15em] text-[var(--yellow)]">Service promise</p><h2 className="mt-3 text-3xl font-black leading-tight">规则先讲清楚，学习才有安全感。</h2><div className="mt-7 space-y-4">{['购买后 7 天内支持无理由退款。', '特殊情况可申请累计最多 7 天暂停。', '已完成服务按实际完成部分正常结算。', '督学与老师协作，计划会随模考结果动态调整。'].map((item) => <p key={item} className="flex items-start gap-3 text-sm leading-7 text-white/78"><Check size={17} className="mt-1 shrink-0 text-[var(--yellow)]" strokeWidth={3} />{item}</p>)}</div><button type="button" onClick={onContact} className="btn btn-yellow mt-8">询问适合我的档位 <ArrowRight size={16} /></button></div>
        </div>
      </div>

      {selectedStory && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`${selectedStory.name}的经验分享`}>
          <div className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-[12px] bg-white shadow-2xl sm:max-h-[calc(100dvh-3rem)]">
            <div className="flex items-start justify-between gap-5 border-b border-black/10 bg-[#fff8d9] px-6 py-5">
              <div>
                <p className="text-sm font-black text-[var(--teal)]">学员经验分享 · 已匿名</p>
                <h3 className="mt-1 text-2xl font-black text-[#151515]">{selectedStory.name}：{selectedStory.title}</h3>
              </div>
              <button type="button" onClick={() => setSelectedStory(null)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#151515] ring-1 ring-black/10 transition hover:bg-black hover:text-white" aria-label="关闭经验分享"><X size={20} /></button>
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8">
              <div className="flex gap-3 rounded-[8px] border border-[#eadc9e] bg-[#fffdf4] p-4 text-[var(--ink-2)]"><Quote size={20} className="mt-0.5 shrink-0 text-[var(--teal)]" /><p className="text-base font-bold leading-7">{selectedStory.summary}</p></div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">{selectedStory.facts.map((fact) => <div key={fact} className="rounded-[8px] bg-[var(--bg)] px-4 py-3 text-sm font-black leading-6 text-[#252218]">{fact}</div>)}</div>
              <div className="mt-7">
                <p className="text-sm font-black uppercase tracking-[0.14em] text-[var(--teal)]">我的备考故事</p>
                <div className="mt-3 space-y-4 text-[16px] leading-8 text-[var(--ink-2)]">{selectedStory.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </div>
              <div className="mt-7 border-t border-black/10 pt-6">
                <p className="text-sm font-black uppercase tracking-[0.14em] text-[var(--teal)]">学员原始反馈</p>
                <div className={`mt-4 grid gap-4 ${selectedStory.images.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
                  {selectedStory.images.map((image) => <a key={image.src} href={image.src} target="_blank" rel="noreferrer" className="flex h-[320px] items-center justify-center overflow-hidden rounded-[8px] border border-black/10 bg-[var(--bg)] sm:h-[380px]"><img src={image.src} alt={image.alt} className="block h-full w-full object-contain transition duration-200 hover:scale-[1.02]" /></a>)}
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm leading-6 text-[var(--ink-2)]">每位同学的基础和节奏不同，可联系顾问了解适合自己的方案。</p><button type="button" onClick={() => { setSelectedStory(null); onContact() }} className="btn btn-yellow shrink-0">咨询督学方案 <ArrowRight size={16} /></button></div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
