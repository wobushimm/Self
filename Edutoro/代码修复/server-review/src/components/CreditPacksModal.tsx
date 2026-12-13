import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Gift, MessageCircle, X } from 'lucide-react'

const packs = [
  { name: '体验包', credits: 40, price: '19.90', note: '先体验，再找到练习节奏' },
  { name: '进阶包', credits: 120, price: '49.90', note: '持续练习，逐步打磨表达' },
  { name: '冲刺包', credits: 280, price: '99.90', note: '集中备考，留足练习空间' },
]

export function CreditPacksModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-credit-dialog] button, [data-credit-dialog] a'))
        const first = nodes[0], last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown', key); previous?.focus() }
  }, [onClose])
  return (<div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onClick={onClose}>
    <section data-credit-dialog role="dialog" aria-modal="true" aria-labelledby="credit-packs-title" onClick={e => e.stopPropagation()} className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#fffdf6] p-6 shadow-2xl sm:p-9">
      <button ref={closeRef} type="button" onClick={onClose} aria-label="关闭积分礼包" className="absolute right-5 top-5 rounded-full bg-white p-2 text-slate-500 ring-1 ring-black/10 hover:bg-yellow-100"><X size={21} /></button>
      <div className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1.5 text-xs font-black text-yellow-800"><Gift size={15} />为下一次进步，准备一点积分</div>
      <h2 id="credit-packs-title" className="mt-4 text-3xl font-black text-slate-900">{selected === null ? '选一份适合你的积分礼包' : '添加 Iris，购买积分礼包'}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">小作文 Task 1 每次 3 积分 · 大作文 Task 2 每次 5 积分</p>
      {selected === null ? <>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{packs.map((pack, index) => <div key={pack.name} className={`relative flex flex-col rounded-2xl border p-5 ${index === 1 ? 'border-teal-600 bg-teal-700 text-white shadow-lg' : 'border-slate-200 bg-white text-slate-900'}`}>
          {index === 1 && <span className="absolute right-4 top-4 rounded-full bg-yellow-300 px-2 py-1 text-xs font-black text-slate-900">推荐选择</span>}
          <p className="text-base font-black">{pack.name}</p><p className="mt-5 flex items-baseline gap-1"><span className="text-4xl font-black">{pack.credits}</span><span className="text-sm">积分</span></p>
          <p className={`mt-3 text-xs leading-5 ${index === 1 ? 'text-teal-100' : 'text-slate-500'}`}>{pack.note}</p>
          <p className="mb-5 mt-6 text-3xl font-black"><span className="mr-1 text-lg">¥</span>{pack.price}</p>
          <button type="button" onClick={() => setSelected(index)} className={`mt-auto flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-black ${index === 1 ? 'bg-yellow-300 text-slate-900 hover:bg-yellow-200' : 'bg-slate-900 text-white hover:bg-slate-700'}`}>购买{pack.name}<ArrowRight size={16} /></button>
        </div>)}</div>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500"><MessageCircle size={16} />通过客服 Iris 微信购买，确认付款后人工充值</p>
      </> : <div className="mt-7 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5"><p className="text-sm font-bold text-slate-500">已选礼包</p><p className="mt-3 text-xl font-black text-slate-900">{packs[selected].name} · {packs[selected].credits} 积分</p><p className="mt-4 text-4xl font-black text-teal-700">¥{packs[selected].price}</p><ol className="mt-7 space-y-4 text-sm leading-6 text-slate-600"><li>1. 扫码添加客服 Iris 的微信</li><li>2. 发送礼包名称及你的网站注册账号，向 Iris 确认支付方式并付款</li><li>3. Iris 确认后人工充值，返回网站刷新积分余额</li></ol><button type="button" onClick={() => setSelected(null)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-700"><ArrowLeft size={16} />重新选择礼包</button></div>
        <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 text-center"><p className="font-black text-teal-800">客服 Iris · 微信购买</p><img src={`${import.meta.env.BASE_URL}iris-support-qr.png`} alt="添加客服 Iris 的微信二维码" className="mx-auto mt-4 w-56 max-w-full rounded-xl bg-white p-2" /><p className="mt-4 text-sm font-bold text-teal-800">这是客服微信名片，请添加好友后付款</p><p className="mt-2 text-xs leading-5 text-slate-500">发送「{packs[selected].name} {packs[selected].credits} 积分」给 Iris</p></div>
      </div>}
    </section>
  </div>)
}
