import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createWritingJobs } from './writing-jobs.mjs'

function directory(t) {
  const path = mkdtempSync(join(tmpdir(), 'writing-jobs-'))
  t.after(() => rmSync(path, { recursive: true, force: true }))
  return path
}
async function done(jobs, user, id) {
  for (let i = 0; i < 100; i++) {
    const job = jobs.get(user, id)
    if (['completed', 'failed'].includes(job.status)) return job
    await new Promise((resolve) => setTimeout(resolve, 5))
  }
  throw new Error('Job did not finish')
}

test('duplicate submissions share one model execution and commit; accounts are isolated', async (t) => {
  let calls = 0, commits = 0, release
  const gate = new Promise((resolve) => { release = resolve })
  const jobs = createWritingJobs({ directory: directory(t), execute: async () => { calls++; await gate; return { band: 6 } }, commit: () => { commits++ } })
  const job = jobs.submit('a', { essay: 'same' })
  assert.equal(jobs.submit('a', { essay: 'same' }).id, job.id)
  assert.equal(jobs.get('b', job.id), null)
  assert.throws(() => jobs.submit('a', { essay: 'different' }), { status: 409 })
  release()
  assert.equal((await done(jobs, 'a', job.id)).status, 'completed')
  assert.equal(jobs.submit('a', { essay: 'same' }).id, job.id)
  assert.equal(calls, 1)
  assert.equal(commits, 1)
})

test('one worker processes different users sequentially', async (t) => {
  let running = 0, maximum = 0
  const jobs = createWritingJobs({ directory: directory(t), execute: async () => {
    maximum = Math.max(maximum, ++running)
    await new Promise((resolve) => setTimeout(resolve, 10))
    running--
    return {}
  }, commit: () => {} })
  const a = jobs.submit('a', {}), b = jobs.submit('b', {})
  await Promise.all([done(jobs, 'a', a.id), done(jobs, 'b', b.id)])
  assert.equal(maximum, 1)
})

test('failed scoring never reaches the credit/history commit', async (t) => {
  let commits = 0
  const jobs = createWritingJobs({ directory: directory(t), execute: async () => { throw new Error('provider unavailable') }, commit: () => { commits++ } })
  const job = jobs.submit('a', {})
  assert.equal((await done(jobs, 'a', job.id)).error, 'provider unavailable')
  assert.equal(commits, 0)
})

test('restart reports interrupted work and recovers already generated reports without rescoring', async (t) => {
  const path = directory(t)
  const records = [
    { id: 'abc-1', userId: 'a', status: 'running', input: {} },
    { id: 'abc-2', userId: 'b', status: 'committing', input: {}, result: { band: 7 } },
    { id: 'abc-3', userId: 'c', status: 'queued', input: {} },
  ]
  for (const record of records) writeFileSync(join(path, `${record.id}.json`), JSON.stringify(record))
  let executions = 0
  const committed = []
  const jobs = createWritingJobs({ directory: path, execute: async () => { executions++; return {} }, commit: (job) => committed.push(job.id) })
  assert.equal(jobs.get('a', 'abc-1').status, 'failed')
  await done(jobs, 'b', 'abc-2')
  await done(jobs, 'c', 'abc-3')
  assert.equal(executions, 1)
  assert.deepEqual(committed, ['abc-2', 'abc-3'])
})

test('temporary commit failure can be retried without another model call', async (t) => {
  let calls = 0, attempts = 0
  const jobs = createWritingJobs({ directory: directory(t), execute: async () => { calls++; return {} }, commit: () => { if (++attempts === 1) throw new Error('disk busy') } })
  const job = jobs.submit('a', {})
  await new Promise((resolve) => setTimeout(resolve, 10))
  assert.equal((await done(jobs, 'a', job.id)).status, 'completed')
  assert.equal(calls, 1)
  assert.equal(attempts, 2)
})

test('incomplete free reports can be retried rather than being reused as a finished review', async (t) => {
  let calls = 0
  const jobs = createWritingJobs({ directory: directory(t), execute: async () => { calls++; return { fallback: true } }, commit: () => {} })
  const first = jobs.submit('a', {})
  await done(jobs, 'a', first.id)
  const second = jobs.submit('a', {})
  assert.notEqual(first.id, second.id)
  await done(jobs, 'a', second.id)
  assert.equal(calls, 2)
})

test('oversized UTF-8 upload returns 413 without destroying the connection', async () => {
  const { readWritingBody } = await import('./writing-jobs.mjs')
  const { EventEmitter } = await import('node:events')
  const request = new EventEmitter()
  request.destroyed = false
  request.destroy = () => { request.destroyed = true }
  const body = readWritingBody(request, { maxBytes: 4 })
  request.emit('data', Buffer.from('中文'))
  request.emit('end')
  await assert.rejects(body, { status: 413 })
  assert.equal(request.destroyed, false)
})
