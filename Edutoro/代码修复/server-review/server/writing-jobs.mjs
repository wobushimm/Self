import { mkdirSync, readdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs'
import { join } from 'node:path'
import { createHash, randomUUID } from 'node:crypto'

const active = (job) => ['queued', 'running', 'committing'].includes(job.status)

export function readWritingBody(req, { maxBytes = 180_000, tooLargeMessage = '作文内容过长。' } = {}) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let bytes = 0, oversized = false
    req.on('data', (chunk) => {
      bytes += chunk.length
      if (oversized) return
      if (bytes > maxBytes) {
        oversized = true
        chunks.length = 0
        reject(Object.assign(new Error(tooLargeMessage), { status: 413 }))
      } else chunks.push(chunk)
    })
    req.on('end', () => { if (!oversized) resolve(Buffer.concat(chunks).toString('utf8')) })
    req.on('error', reject)
    req.on('aborted', () => reject(Object.assign(new Error('上传已中断，请重试。'), { status: 400 })))
  })
}

// One worker keeps model requests and memory use bounded on small servers.
export function createWritingJobs({ directory, execute, commit }) {
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const jobs = new Map()
  let working = false
  const fingerprintOf = (input) => createHash('sha256').update(JSON.stringify(input)).digest('hex')
  const compact = (job) => {
    const { input, result, ...metadata } = job
    return { ...metadata, fallback: Boolean(result?.fallback ?? metadata.fallback) }
  }
  function save(job) {
    const file = join(directory, `${job.id}.json`)
    writeFileSync(`${file}.tmp`, JSON.stringify(job), { mode: 0o600 })
    renameSync(`${file}.tmp`, file)
    jobs.set(job.id, job.status === 'completed' || job.status === 'failed' ? compact(job) : job)
  }
  for (const file of readdirSync(directory).filter((name) => /^[\da-f-]+\.json$/.test(name))) {
    let job
    try { job = JSON.parse(readFileSync(join(directory, file), 'utf8')) }
    catch (error) {
      // A damaged writing task must not prevent the rest of the site from starting.
      console.error('[writing-jobs] unreadable task record:', file, error.message)
      continue
    }
    jobs.set(job.id, job.status === 'completed' || job.status === 'failed' ? compact(job) : job)
    if (job.status === 'running') {
      save({ ...job, status: 'failed', error: '服务重启中断了批改，请重新提交；本次未扣积分。' })
    }
  }
  async function drain() {
    if (working) return
    working = true
    try {
      for (;;) {
        const job = [...jobs.values()].find((item) => ['queued', 'committing'].includes(item.status))
        if (!job) break
        try {
          if (job.status === 'queued') {
            job.status = 'running'
            save(job)
            job.result = await execute(job.input)
            job.status = 'committing'
            save(job)
          }
          await commit(job)
          job.status = 'completed'
          job.completedAt = new Date().toISOString()
          save(job)
        } catch (error) {
          // Keep completed model output for idempotent recovery after storage failures.
          if (job.status === 'committing') {
            job.error = '报告保存暂时失败，请稍后重试查询；请勿重复提交。'
            save(job)
            break
          }
          job.status = 'failed'
          job.error = error?.message || '批改失败，请重试。'
          job.errorStatus = error?.status || 502
          save(job)
        }
      }
    } finally {
      working = false
    }
  }
  function submit(userId, input) {
    const fingerprint = fingerprintOf(input)
    const pending = [...jobs.values()].find((job) => job.userId === userId && active(job))
    if (pending) {
      if (pending.fingerprint === fingerprint) return pending
      throw Object.assign(new Error('已有作文正在批改，请等待完成后再提交。'), { status: 409 })
    }
    const recent = reusable(userId, input)
    if (recent) return recent
    if ([...jobs.values()].filter(active).length >= 20) {
      throw Object.assign(new Error('批改队列已满，请稍后再试。'), { status: 429 })
    }
    const job = { id: randomUUID(), userId, input, fingerprint, status: 'queued', createdAt: new Date().toISOString() }
    save(job)
    void drain().catch((error) => console.error('[writing-jobs] persistence error:', error.message))
    return job
  }
  function get(userId, id) {
    const job = jobs.get(id)
    if (!job || job.userId !== userId) return null
    if (!active(job)) return JSON.parse(readFileSync(join(directory, `${job.id}.json`), 'utf8'))
    if (job.status === 'committing' && !working) void drain().catch((error) => console.error('[writing-jobs] persistence error:', error.message))
    return job
  }
  function reusable(userId, input) {
    const fingerprint = fingerprintOf(input)
    const job = [...jobs.values()].find((item) => item.userId === userId && item.fingerprint === fingerprint
      && item.status === 'completed' && !item.fallback && Date.now() - Date.parse(item.completedAt) < 10 * 60_000)
    return job ? get(userId, job.id) : null
  }
  void drain().catch((error) => console.error('[writing-jobs] recovery error:', error.message))
  return {
    submit, get, reusable,
    pending: (userId) => [...jobs.values()].find((job) => job.userId === userId && active(job)) || null,
  }
}
