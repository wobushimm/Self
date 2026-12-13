import { BookOpen, CheckCircle2, Gift, ShoppingBag, X } from 'lucide-react'
import { createPortal } from 'react-dom'

export type WritingCreditsModalMode = 'purchase' | 'free' | 'insufficient'

interface WritingCreditsModalProps {
  mode: WritingCreditsModalMode | null
  remainingCredits?: number
  requiredCredits?: number
  onClose: () => void
}

const WECHAT_QR_SRC = `${import.meta.env.BASE_URL}iris-support-qr.jpg`

const productGuide = [
  '小作文 Task 1：每提交一篇作文消耗 3 积分。',
  '大作文 Task 2：每提交一篇作文消耗 5 积分。',
  'Task 1 识图：上传图表后先核对识别内容，再作为数据准确性的评分依据。',
  '历史记录：最近 8 份报告会保存在账号中，换设备登录也能查看。',
  '词汇本与提分指南：报告中的高分词和训练建议可以保存，方便集中复习。',
]

export function WritingCreditsModal({ mode, remainingCredits = 0, requiredCredits = 0, onClose }: WritingCreditsModalProps) {
  if (!mode) return null

  const isFree = mode === 'free'
  const isInsufficient = mode === 'insufficient'
  const Icon = isFree ? Gift : ShoppingBag
  const title = isFree ? '免费得积分' : isInsufficient ? '积分不足' : '购买积分'
  const description = isFree
    ? '先了解积分规则，再按下方方式领取免费积分。'
    : `当前剩余 ${remainingCredits} 积分，本次批改需要 ${requiredCredits} 积分。添加 Iris 获取积分。`

  return createPortal(
    <div className="fixed inset-0 z-[110] flex justify-center overflow-y-auto bg-black/55 p-3 sm:p-6" onClick={onClose} role="presentation">
      <div className="relative my-auto w-full max-w-[820px] rounded-[8px] bg-white p-5 shadow-[var(--shadow)] sm:p-7" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="writing-credits-title">
        <button type="button" onClick={onClose} className="absolute right-3 top-3 rounded-[6px] p-2 text-[var(--ink-3)] hover:bg-[var(--bg)] sm:right-5 sm:top-5" aria-label="关闭">
          <X size={19} />
        </button>
        <div className="flex items-start gap-3 pr-10">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] ${isFree ? 'bg-[var(--yellow-soft)] text-[var(--ink)]' : 'bg-blue-50 text-[var(--blue)]'}`}><Icon size={21} /></span>
          <div>
            <p className="text-xs font-black text-[var(--teal)]">作文批改积分</p>
            <h2 id="writing-credits-title" className="mt-1 text-2xl font-black text-[var(--ink)]">{title}</h2>
            <p className="mt-2 text-sm font-bold leading-7 text-[var(--ink-2)]">{description}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-[minmax(0,1.15fr)_280px]">
          <div className="border border-black/10 bg-[#fffdf6] p-5">
            {isFree ? (
              <>
                <h3 className="text-base font-black text-[var(--ink)]">积分使用说明</h3>
                <ul className="mt-4 space-y-3">
                  {productGuide.map((item) => <li key={item} className="flex items-start gap-2 text-sm font-bold leading-6 text-[var(--ink-2)]"><CheckCircle2 size={16} className="mt-1 shrink-0 text-[var(--teal)]" />{item}</li>)}
                </ul>
                <div className="mt-5 rounded-[6px] bg-[var(--yellow-soft)] p-4">
                  <p className="text-sm font-black text-[var(--ink)]">免费领取 10 积分</p>
                  <p className="mt-1 text-sm font-bold leading-6 text-[var(--ink-2)]">完成宣传活动后，联系 Iris 提交材料；审核通过后积分将发放至你的账号。</p>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-base font-black text-[var(--ink)]">积分购买方式</h3>
                <div className="mt-4 rounded-[6px] bg-white p-4 text-sm font-bold leading-7 text-[var(--ink-2)] ring-1 ring-black/10">添加 Iris 后，告知需要购买的积分数量和你的注册邮箱。客服确认套餐、完成支付后，会将积分直接发放至对应账号。</div>
                <p className="mt-4 text-xs font-bold leading-6 text-[var(--ink-3)]">积分到账后绑定当前账号使用；小作文每篇消耗 3 积分，大作文每篇消耗 5 积分。</p>
              </>
            )}
          </div>

          <div className="border border-black/10 bg-white p-5">
            <div className="flex items-center gap-2"><BookOpen size={18} className="text-[var(--teal)]" /><h3 className="text-sm font-black text-[var(--ink)]">添加 Iris</h3></div>
            <p className="mt-2 text-sm font-bold leading-6 text-[var(--ink-2)]">说明你要购买积分、参加活动，或处理积分问题；我们会在后台核对并发放至账号。</p>
            <img src={WECHAT_QR_SRC} alt="Edutoro 微信二维码" className="mt-4 w-full rounded-[6px] ring-1 ring-black/10" />
            <div className="mt-4 rounded-[6px] bg-[var(--yellow-soft)] px-3 py-2 text-center text-sm font-black text-[var(--ink)]">Iris 客服</div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
