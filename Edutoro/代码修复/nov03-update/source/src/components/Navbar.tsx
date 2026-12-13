import { CreditPacksModal } from './CreditPacksModal'
import { BookOpen, Gift, Gem, LogIn, LogOut, MessageCircle, RefreshCw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { AUTH_TOKEN_STORAGE_KEY, useWritingAuth } from '../auth/WritingAuthContext'
import { NAV_ITEMS, type PageId } from '../data/site'

const LOGO_SRC = `${import.meta.env.BASE_URL}edutoro-logo-yasi.png`
const MENU_ITEMS = [{ id: 'hero', label: '首页' }, ...NAV_ITEMS] as const
const USER_GUIDE_URL = 'https://ccn5g6lra74x.feishu.cn/wiki/PLZtwP8LMitTqFkHUwicXqaEnxe?from=from_copylink'

interface NavbarProps {
  activePage: PageId
  onNavigate: (page: PageId) => void
  onContact: () => void
}

export function Navbar({ activePage, onNavigate, onContact }: NavbarProps) {
  const [packsOpen, setPacksOpen] = useState(false)
  const navigate = (page: PageId) => onNavigate(page)
  const openGuide = (url: string) => window.open(url, '_blank', 'noopener,noreferrer')

  return (
    <header className="nav">
      <div className="hero-shell mx-auto grid min-h-[72px] grid-cols-[auto_1fr] items-center gap-x-4 px-0 md:min-h-[82px] lg:grid-cols-[auto_1fr_auto] lg:gap-x-6">
        <button type="button" onClick={() => navigate('hero')} className="flex items-center">
          <img src={LOGO_SRC} alt="Edutoro 雅思" className="h-11 w-auto object-contain md:h-14" />
        </button>

        <nav className="hidden flex-nowrap items-center justify-center gap-1 lg:flex" aria-label="主导航">
          {MENU_ITEMS.map((item) => {
            const on = activePage === item.id
            return <button key={item.id} type="button" onClick={() => navigate(item.id)} className="whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-extrabold transition xl:px-4 xl:text-[15px]" style={{ color: on ? 'var(--ink)' : 'var(--ink-2)', background: on ? '#fff' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px rgba(23,23,23,0.1)' : undefined }}>{item.label}</button>
          })}
        </nav>

        <div className="col-span-2 flex flex-wrap items-center justify-end gap-2 pb-2 lg:col-span-1 lg:flex-nowrap lg:pb-0">
          <button type="button" onClick={() => setPacksOpen(true)} className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--teal)] px-3.5 text-[13px] font-black text-white shadow-sm transition hover:opacity-90"><Gift size={17} />积分礼包</button>
          <UserStatusChip onOpenWriting={() => navigate('writing')} />
          <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
            <HeaderAction icon={BookOpen} label="操作手册" tone="blue" onClick={() => openGuide(USER_GUIDE_URL)} />
            <HeaderAction icon={MessageCircle} label="联系客服" onClick={onContact} />
          </div>
        </div>

        <nav className="col-span-2 grid grid-cols-3 border-t border-black/5 pb-2 pt-1 lg:hidden" aria-label="主导航">
          {MENU_ITEMS.map((item) => {
            const on = activePage === item.id
            return <button key={item.id} type="button" onClick={() => navigate(item.id)} className="min-w-0 rounded-[6px] px-1 py-2 text-xs font-extrabold transition sm:text-sm" style={{ color: on ? 'var(--ink)' : 'var(--ink-2)', background: on ? '#fff' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px rgba(23,23,23,0.1)' : undefined }}>{item.label}</button>
          })}
        </nav>
      </div>
      {packsOpen && <CreditPacksModal onClose={() => setPacksOpen(false)} />}
    </header>
  )
}

function HeaderAction({ icon: Icon, label, onClick, tone = 'default', wide = false }: { icon: typeof Gift; label: string; onClick: () => void; tone?: 'default' | 'blue'; wide?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={`inline-flex h-10 shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-[8px] border border-black/10 bg-white px-3.5 text-[13px] font-black shadow-sm transition hover:border-black/20 hover:bg-[var(--bg)] ${wide ? 'w-full' : ''} ${tone === 'blue' ? 'text-[var(--blue)]' : 'text-[var(--ink-3)]'}`}>
      <Icon size={17} className={tone === 'blue' ? 'text-[#d69b00]' : undefined} />
      {label}
    </button>
  )
}

function UserStatusChip({ onOpenWriting }: { onOpenWriting: () => void }) {
  const { currentUser, logout, openAuth, setCurrentUser } = useWritingAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('mousedown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  if (!currentUser) {
    return (
      <button
        type="button"
        onClick={() => openAuth('login', 'navbar')}
        className="inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-2 rounded-[8px] bg-white px-3.5 text-[13px] font-black text-[var(--ink-2)] ring-1 ring-black/10 transition hover:bg-[var(--bg)] hover:ring-black/20"
      >
        <LogIn size={15} className="shrink-0" />
        登录 / 注册
      </button>
    )
  }

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setMenuOpen((value) => !value)
          const token = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
          if (token) void fetch('/api/auth/session', { headers: { Authorization: `Bearer ${token}` } })
            .then((response) => response.ok ? response.json() : null)
            .then((payload) => { if (payload?.user) setCurrentUser(payload.user) })
            .catch(() => undefined)
        }}
        className="flex h-10 items-center gap-2 rounded-[8px] bg-white px-3.5 text-[13px] font-black text-[var(--ink-2)] ring-1 ring-black/10 transition hover:bg-[var(--bg)] hover:ring-black/20"
        aria-expanded={menuOpen}
        aria-haspopup="menu"
      >
        <Gem size={17} className="text-[var(--teal)]" />
        <span>{currentUser.writingCredits} 积分剩余</span>
        <RefreshCw size={15} className="text-[var(--ink-3)]" />
      </button>
      {menuOpen ? (
        <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-[220px] rounded-[10px] bg-white p-3 shadow-[var(--shadow)] ring-1 ring-black/10" role="menu">
          <p className="truncate text-sm font-black text-[var(--ink)]">{currentUser.displayName}</p>
          <p className="mt-0.5 truncate text-xs font-bold text-[var(--ink-3)]">{currentUser.email}</p>
          <p className="mt-3 rounded-[8px] bg-[var(--yellow-soft)] px-3 py-2 text-xs font-black text-[var(--ink)]">剩余 {currentUser.writingCredits} 积分（可用于作文批改）</p>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenWriting()
            }}
            className="mt-2 w-full rounded-[8px] px-3 py-2 text-left text-sm font-bold text-[var(--ink-2)] hover:bg-[var(--bg)]"
          >
            去作文批改
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              logout()
            }}
            className="mt-1 inline-flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-sm font-bold text-[var(--ink-2)] hover:bg-[var(--bg)]"
          >
            <LogOut size={15} />
            退出登录
          </button>
        </div>
      ) : null}
    </div>
  )
}
