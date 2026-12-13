import { VerificationLogin } from './VerificationLogin'
import { AUTH_TOKEN_STORAGE_KEY, useWritingAuth } from './WritingAuthContext'
import '../sections/student-feedback.css'

export function WritingAuthModal() {
  const { authOpen, closeAuth, setCurrentUser } = useWritingAuth()
  if (!authOpen) return null
  return <VerificationLogin onClose={closeAuth} onAuthenticated={(token, user) => {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
    setCurrentUser(user)
  }} />
}
