export type WritingJob<T> = {
  jobId: string
  status: 'queued' | 'running' | 'committing' | 'completed' | 'failed'
  input: { taskType: 'Task 1' | 'Task 2'; prompt: string; essay: string; chartContext?: string }
  result?: T
  error?: string
}

export class WritingRequestError extends Error {
  constructor(message: string, public status: number) { super(message) }
}

async function request<T>(url: string, token: string, signal: AbortSignal, input?: unknown): Promise<T> {
  const controller = new AbortController()
  const abort = () => controller.abort()
  signal.addEventListener('abort', abort, { once: true })
  if (signal.aborted) abort()
  const timeout = window.setTimeout(abort, 20_000)
  try {
    const response = await fetch(url, {
      method: input === undefined ? 'GET' : 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: input === undefined ? undefined : JSON.stringify(input),
      signal: controller.signal,
    })
    const payload = await response.json().catch(() => null)
    if (!response.ok) throw new WritingRequestError(payload?.error || '读取批改任务失败，请稍后重试。', response.status)
    if (!payload || !('job' in payload)) throw new Error('批改服务返回格式异常，请稍后查看历史记录。')
    return payload as T
  } finally {
    window.clearTimeout(timeout)
    signal.removeEventListener('abort', abort)
  }
}

export async function startWritingJob<T>(input: unknown, token: string, signal: AbortSignal) {
  const payload = await request<{ job: WritingJob<T> }>('/api/writing-review', token, signal, input)
  return payload.job
}

export async function readWritingJob<T>(id: string, token: string, signal: AbortSignal) {
  const payload = await request<{ job: WritingJob<T> | null }>(`/api/writing-review-jobs/${encodeURIComponent(id)}`, token, signal)
  return payload.job
}

function pause(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const abort = () => { window.clearTimeout(timer); reject(new DOMException('Cancelled', 'AbortError')) }
    const timer = window.setTimeout(() => { signal.removeEventListener('abort', abort); resolve() }, 2000)
    signal.addEventListener('abort', abort, { once: true })
    if (signal.aborted) abort()
  })
}

export async function waitForWritingJob<T>(initial: WritingJob<T>, token: string, signal: AbortSignal, onStatus: (status: WritingJob<T>['status']) => void) {
  let job = initial
  let failures = 0
  const deadline = Date.now() + 15 * 60_000
  for (;;) {
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError')
    onStatus(job.status)
    if (job.status === 'completed' || job.status === 'failed') return job
    if (Date.now() > deadline) throw new Error('批改仍在处理中，请稍后重新打开作文页面查询，请勿重复提交。')
    await pause(signal)
    try {
      const next = await readWritingJob<T>(job.jobId, token, signal)
      if (!next) throw new WritingRequestError('批改任务不存在。', 404)
      job = next
      failures = 0
    } catch (error) {
      if (signal.aborted || error instanceof WritingRequestError && error.status < 500) throw error
      if (++failures >= 4) throw new Error('网络暂时中断，批改会在后台继续。重新打开作文页面可继续查询。')
    }
  }
}
