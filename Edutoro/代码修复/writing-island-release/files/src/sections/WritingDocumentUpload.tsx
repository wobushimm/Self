import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { AUTH_TOKEN_STORAGE_KEY, useWritingAuth } from '../auth/WritingAuthContext'

export function WritingDocumentUpload({ onText, maxCharacters = 4000 }: { onText: (text: string) => void; maxCharacters?: number }) {
  const { currentUser, openAuth } = useWritingAuth()
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const controller = useRef<AbortController | null>(null)
  const account = useRef(currentUser?.id)
  account.current = currentUser?.id
  useEffect(() => {
    setBusy(false)
    setNotice('')
    return () => controller.current?.abort()
  }, [currentUser?.id])

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || busy) return
    if (!currentUser) { openAuth('login', 'writing'); return }
    if (!/\.docx$/i.test(file.name) || file.size > 5 * 1024 * 1024) {
      setNotice('请上传不超过 5 MB 的 .docx 文件；旧版 .doc 请先另存为 .docx。')
      return
    }
    const userId = currentUser.id
    controller.current?.abort()
    const request = new AbortController()
    controller.current = request
    const timer = window.setTimeout(() => request.abort(), 25_000)
    setBusy(true)
    setNotice('正在提取 Word 文字…')
    try {
      const token = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY) || ''
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result).split(',')[1])
        reader.onerror = () => reject(new Error('读取文件失败，请重试。'))
        reader.readAsDataURL(file)
      })
      if (request.signal.aborted || account.current !== userId) return
      const response = await fetch('/api/writing/extract-document', {
        method: 'POST', signal: request.signal,
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: file.name, base64 }),
      })
      const result = await response.json().catch(() => ({})) as { text?: string; hasImages?: boolean; error?: string }
      if (request.signal.aborted || account.current !== userId) return
      if (response.status === 401) openAuth('login', 'writing')
      if (!response.ok || !result.text) throw new Error(result.error || '文档提取失败，请直接粘贴题目。')
      if (result.text.length > maxCharacters) throw new Error('文字超出题目长度限制，请只保留本次题目后上传。')
      onText(result.text)
      setNotice(result.hasImages ? '文字已填入下方，请核对；文档中的图表请另行上传原图识别。' : '文字已填入下方，请核对并删除不属于题目的内容。')
    } catch (error) {
      if (account.current === userId) setNotice(request.signal.aborted ? '文件提取已中断或超时，请重试。' : error instanceof Error ? error.message : '提取失败，请重试。')
    } finally {
      window.clearTimeout(timer)
      if (account.current === userId) setBusy(false)
    }
  }

  return <div className="mt-3">
    <label className="inline-flex cursor-pointer items-center rounded-[6px] border border-black/10 px-3 py-2 text-xs font-bold">
      {busy ? '正在提取…' : '导入 Word 题目（.docx）'}
      <input type="file" accept=".docx" disabled={busy} className="hidden" onChange={upload} />
    </label>
    {notice && <p role="status" className="mt-2 text-xs font-bold leading-6 text-[var(--ink-3)]">{notice}</p>}
  </div>
}
