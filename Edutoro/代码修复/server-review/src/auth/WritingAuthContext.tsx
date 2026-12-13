import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export const AUTH_TOKEN_STORAGE_KEY = 'edutoro-writing-auth-token'

export type WritingUser = {
  id: string
  email: string
  phone?: string
  displayName: string
  writingCredits: number
  createdAt: string
}

export type AuthMode = 'login' | 'register' | 'forgot'
export type AuthSource = 'navbar' | 'writing'

type WritingAuthContextValue = {
  currentUser: WritingUser | null
  setCurrentUser: (user: WritingUser | null) => void
  logout: () => void
  authOpen: boolean
  authMode: AuthMode
  authSource: AuthSource
  authLoading: boolean
  authError: string
  authErrorCode: string
  authNotice: string
  openAuth: (mode?: AuthMode, source?: AuthSource) => void
  closeAuth: () => void
  setAuthMode: (mode: AuthMode) => void
  submitAuth: (input: { displayName: string; email: string; password: string; verificationCode?: string }) => Promise<void>
}

const WritingAuthContext = createContext<WritingAuthContextValue | null>(null)

function parseJson(raw: string) {
  try {
    return JSON.parse(raw) as { user?: WritingUser; token?: string; promotion?: string; message?: string; error?: string; code?: string }
  } catch {
    return {}
  }
}

export function WritingAuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<WritingUser | null>(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [authSource, setAuthSource] = useState<AuthSource>('navbar')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authErrorCode, setAuthErrorCode] = useState('')
  const [authNotice, setAuthNotice] = useState('')

  useEffect(() => {
    setAuthError('')
    setAuthErrorCode('')
  }, [authMode])

  useEffect(() => {
    setAuthError('')
    setAuthErrorCode('')
  }, [authMode])

  useEffect(() => {
    const token = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
    if (!token) return
    fetch('/api/auth/session', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const payload = parseJson(await response.text())
        if (!response.ok || !payload.user) throw new Error(payload.error || '登录状态已失效')
        setCurrentUser(payload.user)
      })
      .catch(() => {
        window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
        setCurrentUser(null)
      })
  }, [])

  const openAuth = useCallback((mode: AuthMode = 'login', source: AuthSource = 'navbar') => {
    setAuthMode(mode)
    setAuthSource(source)
    setAuthError('')
    setAuthErrorCode('')
    setAuthOpen(true)
  }, [])

  const closeAuth = useCallback(() => {
    setAuthOpen(false)
    setAuthError('')
    setAuthErrorCode('')
  }, [])

  const submitAuth = useCallback(async ({ displayName, email, password, verificationCode }: { displayName: string; email: string; password: string; verificationCode?: string }) => {
    setAuthLoading(true)
    setAuthError('')
    setAuthErrorCode('')
    setAuthNotice('')
    try {
      const endpoint = authMode === 'register' ? '/api/auth/register' : authMode === 'forgot' ? '/api/auth/reset-password' : '/api/auth/login'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayName, email, password, verificationCode }),
      })
      const payload = parseJson(await response.text())
      if (!response.ok) {
        setAuthErrorCode(payload.code || '')
        throw new Error(payload.error || '操作失败，请稍后重试。')
      }
      if (authMode === 'forgot') {
        setAuthNotice(payload.message || '密码已修改，请使用新密码登录。')
        setAuthMode('login')
        return
      }
      if (!payload.token || !payload.user) throw new Error(payload.error || '登录失败，请稍后重试。')
      window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, payload.token)
      setCurrentUser(payload.user)
      setAuthNotice(payload.promotion || '')
      setAuthOpen(false)
    } catch (authRequestError) {
      setAuthError(authRequestError instanceof Error ? authRequestError.message : '登录失败，请稍后重试。')
    } finally {
      setAuthLoading(false)
    }
  }, [authMode])

  const logout = useCallback(() => {
    window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
    setCurrentUser(null)
    setAuthNotice('')
  }, [])

  const value = useMemo<WritingAuthContextValue>(() => ({
    currentUser,
    setCurrentUser,
    logout,
    authOpen,
    authMode,
    authSource,
    authLoading,
    authError,
    authErrorCode,
    authNotice,
    openAuth,
    closeAuth,
    setAuthMode,
    submitAuth,
  }), [authError, authErrorCode, authLoading, authMode, authNotice, authOpen, authSource, closeAuth, currentUser, logout, openAuth, submitAuth])

  return <WritingAuthContext.Provider value={value}>{children}</WritingAuthContext.Provider>
}

export function useWritingAuth() {
  const context = useContext(WritingAuthContext)
  if (!context) throw new Error('useWritingAuth must be used within WritingAuthProvider')
  return context
}

export function userInitial(name: string) {
  const trimmed = name.trim()
  return (trimmed[0] || 'E').toUpperCase()
}
