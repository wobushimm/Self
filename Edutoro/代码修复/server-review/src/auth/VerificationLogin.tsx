import { useEffect, useRef, useState } from 'react'
import type { WritingUser } from './WritingAuthContext'

type Method = 'phone' | 'email' | 'password'
type Props = {
  onClose: () => void
  onAuthenticated: (token: string, user: WritingUser) => void
}
type AuthResponse = { token?: string; user?: WritingUser; message?: string; error?: string; retryAfter?: number }

export function VerificationLogin({ onClose, onAuthenticated }: Props) {
  const [method, setMethod] = useState<Method>('phone')
  const [account, setAccount] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [busy, setBusy] = useState<'send' | 'login' | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [policy, setPolicy] = useState<string | null>(null)
  const [clock, setClock] = useState(Date.now())
  const dialog = useRef<HTMLDialogElement>(null)
  const request = useRef<AbortController | null>(null)
  const locked = useRef(false)
  const cooldowns = useRef(new Map<string, number>())
  const normalizedAccount = account.trim().toLowerCase()
  const accountKey = `${method}:${normalizedAccount}`
  const valid = method === 'phone'
    ? /^1[3-9]\d{9}$/.test(normalizedAccount)
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedAccount)
  const remaining = Math.max(0, Math.ceil(((cooldowns.current.get(accountKey) || 0) - clock) / 1000))

  useEffect(() => {
    dialog.current?.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      request.current?.abort()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setClock(Date.now()), 500)
    return () => window.clearInterval(timer)
  }, [])

  function changeMethod(next: Method) {
    if (locked.current) return
    setMethod(next)
    setAccount('')
    setCode('')
    setPassword('')
    setError('')
    setNotice('')
    setClock(Date.now())
  }

  function close() {
    request.current?.abort()
    onClose()
  }

  async function post(path: string, body: object) {
    const controller = new AbortController()
    request.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      })
      let data: AuthResponse
      try { data = await response.json() as AuthResponse }
      catch { throw new Error('登录服务响应异常，请稍后重试。') }
      if (!response.ok) throw new Error(data.error || '请求失败，请稍后重试。')
      return data
    } finally {
      window.clearTimeout(timeout)
    }
  }

  function requestError(caught: unknown) {
    if (caught instanceof Error && caught.name === 'AbortError') return '请求已取消或超时，请稍后重试。'
    return caught instanceof Error ? caught.message : '网络连接失败，请稍后重试。'
  }

  async function send() {
    if (locked.current || !valid || method === 'password' || remaining > 0) return
    locked.current = true
    setBusy('send')
    setError('')
    setNotice('')
    try {
      const data = await post('/api/auth/code/send', { channel: method, account: normalizedAccount })
      cooldowns.current.set(accountKey, Date.now() + Math.max(60, Number(data.retryAfter) || 60) * 1000)
      setClock(Date.now())
      setNotice(data.message || '验证码已发送，10 分钟内有效。')
    } catch (caught) {
      setError(requestError(caught))
    } finally {
      locked.current = false
      setBusy(null)
    }
  }

  async function submit() {
    if (locked.current || !valid) return
    if (method !== 'password' && !agreed) {
      setError('请先阅读并同意用户协议与隐私政策。')
      return
    }
    if (method === 'password' ? !password : !/^\d{6}$/.test(code)) return
    locked.current = true
    setBusy('login')
    setError('')
    try {
      const data = method === 'password'
        ? await post('/api/auth/login', { email: normalizedAccount, password })
        : await post('/api/auth/code/login', { channel: method, account: normalizedAccount, code, agreed })
      if (!data.token || !data.user?.id) throw new Error('登录响应异常，请重试。')
      onAuthenticated(data.token, data.user)
      onClose()
    } catch (caught) {
      setError(requestError(caught))
    } finally {
      locked.current = false
      setBusy(null)
    }
  }

  return <dialog className="vl-dialog" ref={dialog} aria-labelledby="vl-title"
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <button className="vl-close" type="button" onClick={close} aria-label="关闭登录">✕</button>
    <div className="vl-brand">Edutoro <span>雅思</span></div>
    {policy ? <>
      <h2 id="vl-title">{policy}</h2>
      <div className="vl-policy">正式协议尚待运营主体确认，当前页面仅供功能验收。验证码登录会处理你主动提供的手机号或邮箱，用于身份验证与账号服务。公开上线前需补齐正式条款、联系方式及账号注销方式。</div>
      <button className="vl-submit" type="button" onClick={() => setPolicy(null)}>返回登录</button>
    </> : <>
      <h2 id="vl-title">登录 / 注册</h2>
      <p className="vl-subtitle">登录账号，同步学习记录和剩余积分。</p>
      <div className="vl-tabs" role="group" aria-label="登录方式">
        {([['phone', '手机号验证码'], ['email', '邮箱验证码'], ['password', '密码登录']] as const).map(([value, label]) =>
          <button key={value} type="button" aria-pressed={method === value} disabled={!!busy} onClick={() => changeMethod(value)}>{label}</button>)}
      </div>
      <form onSubmit={event => { event.preventDefault(); void submit() }} noValidate>
        <label className="vl-label" htmlFor="vl-account">{method === 'phone' ? '手机号' : '邮箱地址'}</label>
        <div className="vl-field">
          {method === 'phone' && <span className="vl-prefix">+86</span>}
          <input id="vl-account" type={method === 'phone' ? 'tel' : 'email'}
            autoComplete={method === 'phone' ? 'tel-national' : 'username'}
            maxLength={method === 'phone' ? 11 : 254} disabled={!!busy}
            placeholder={method === 'phone' ? '请输入 11 位手机号' : '请输入注册邮箱'} value={account}
            onChange={event => {
              setAccount(method === 'phone' ? event.target.value.replace(/\D/g, '') : event.target.value)
              setCode(''); setError(''); setNotice('')
            }} />
        </div>
        {method === 'password' ? <>
          <label className="vl-label" htmlFor="vl-password">密码</label>
          <div className="vl-field"><input id="vl-password" type="password" autoComplete="current-password"
            placeholder="请输入原账号密码" disabled={!!busy} value={password}
            onChange={event => { setPassword(event.target.value); setError('') }} /></div>
        </> : <>
          <label className="vl-label" htmlFor="vl-code">验证码</label>
          <div className="vl-field">
            <input id="vl-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6}
              placeholder="请输入 6 位验证码" value={code} disabled={!!busy}
              onChange={event => { setCode(event.target.value.replace(/\D/g, '')); setError('') }} />
            <button className="vl-send" type="button" onClick={() => void send()} disabled={!!busy || remaining > 0 || !valid}>
              {remaining > 0 ? `${remaining}s 后重新获取` : busy === 'send' ? '正在发送…' : '获取验证码'}
            </button>
          </div>
        </>}
        {error && <p className="vl-error" role="alert">{error}</p>}
        {notice && <p className="vl-code-note" role="status">{notice}</p>}
        {method !== 'password' && <div className="vl-consent">
          <input id="vl-consent" type="checkbox" checked={agreed} disabled={!!busy} onChange={event => setAgreed(event.target.checked)} />
          <label htmlFor="vl-consent">我已阅读并同意</label>
          <button type="button" onClick={() => setPolicy('用户协议')}>《用户协议》</button><span>和</span>
          <button type="button" onClick={() => setPolicy('隐私政策')}>《隐私政策》</button>
        </div>}
        <button className="vl-submit" type="submit" disabled={!!busy || !valid || (method === 'password' ? !password : code.length !== 6 || !agreed)}>
          {busy === 'login' ? '正在登录…' : method === 'password' ? '登录' : '登录 / 注册'}
        </button>
        <p className="vl-register">{method === 'password' ? '原有邮箱账号可继续使用密码登录' : `未注册的${method === 'phone' ? '手机号' : '邮箱'}验证通过后将自动注册`}</p>
      </form>
      <div className="vl-demo">手机号与邮箱暂不自动合并；原邮箱账号可使用邮箱登录保留原有记录。</div>
    </>}
  </dialog>
}
