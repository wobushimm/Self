import { BookOpen, Users, X } from 'lucide-react'
import { SITE } from '../data/site'

const WECHAT_QR_SRC = `${import.meta.env.BASE_URL}wechat-cloudtutor.png`
const COMMUNITY_GROUP_SRC = `${import.meta.env.BASE_URL}community-group.png`
const IRIS_QR_SRC = `${import.meta.env.BASE_URL}iris-support-qr.png`

interface ContactModalProps {
  open: boolean
  mode: 'community' | 'support'
  onClose: () => void
}

export function ContactModal({ open, mode, onClose }: ContactModalProps) {
  if (!open) return null

  const isSupport = mode === 'support'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/60 p-3 sm:p-6" onClick={onClose} role="presentation">
      <div className="fade-up relative max-h-[calc(100dvh-24px)] w-full max-w-xl overflow-hidden rounded-[8px] bg-white shadow-[var(--shadow)] sm:max-h-[calc(100dvh-48px)]" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <button type="button" onClick={onClose} className="absolute right-3 top-3 z-10 rounded-[8px] bg-white/95 p-2 text-[var(--ink-3)] shadow-sm hover:bg-[var(--bg)] sm:right-5 sm:top-5" aria-label="关闭">
          <X size={20} />
        </button>
        <div className="max-h-[calc(100dvh-24px)] overflow-y-auto p-5 pt-6 sm:max-h-[calc(100dvh-48px)] sm:p-8">
          <p className="eyebrow">{isSupport ? 'Iris 客服' : '雅思学习社群'}</p>
          <h2 id="contact-title" className="mt-2 pr-10 text-2xl font-black leading-tight text-[var(--ink)]">{isSupport ? '次数修改、操作问题，加 Iris 解答' : '加入学习社群，获取备考资料，和小伙伴一起交流备考'}</h2>
          {isSupport ? (
            <div className="mt-5">
              <div className="mx-auto w-full min-w-[180px] rounded-[8px] bg-white p-3 ring-1 ring-black/10" style={{ maxWidth: 'min(260px, 42dvh)' }}>
                <img src={IRIS_QR_SRC} alt="Iris 客服二维码" className="w-full rounded-[6px] object-contain" />
              </div>
              <p className="mt-4 text-center text-sm font-bold leading-7 text-[var(--ink-2)]">积分次数修改、页面操作或使用问题，扫码添加 Iris 获取解答。</p>
            </div>
          ) : <>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:items-center">
            <div className="w-full min-w-[180px] rounded-[8px] bg-white p-3 ring-1 ring-black/10" style={{ maxWidth: 'min(240px, 36dvh)' }}>
              <img src={WECHAT_QR_SRC} alt={`${SITE.staffName} 微信二维码`} className="w-full rounded-[6px] object-contain" />
            </div>
            <figure className="overflow-hidden rounded-[8px] bg-[var(--bg)] p-2 ring-1 ring-black/10">
              <img src={COMMUNITY_GROUP_SRC} alt="雅思学习交流社群" className="mx-auto max-h-[240px] w-full rounded-[5px] object-contain" />
              <figcaption className="px-1 pb-1 pt-2 text-center text-xs font-black text-[var(--teal)]">雅思学习交流社群</figcaption>
            </figure>
          </div>
          <div className="mt-5 rounded-[8px] bg-[var(--yellow)] px-4 py-3 text-center text-sm font-bold text-[var(--ink)]">微信号：<span className="font-black">{SITE.wechatId}</span></div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-[8px] bg-[var(--bg)] p-4"><BookOpen className="mt-0.5 shrink-0 text-[var(--teal)]" size={18} /><div><p className="text-sm font-black">领取备考资料</p><p className="mt-1 text-sm leading-6 text-[var(--ink-2)]">获取口语题库、阅读思路和当季重点内容。</p></div></li>
            <li className="flex items-start gap-3 rounded-[8px] bg-[var(--bg)] p-4"><Users className="mt-0.5 shrink-0 text-[var(--teal)]" size={18} /><div><p className="text-sm font-black">预约试听或督学咨询</p><p className="mt-1 text-sm leading-6 text-[var(--ink-2)]">说说目标分和备考节奏，再匹配合适的服务。</p></div></li>
          </ul>
          </>}
        </div>
      </div>
    </div>
  )
}
