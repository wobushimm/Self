import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

async function load(name) {
  const source = readFileSync(new URL(`../src/sections/${name}.ts`, import.meta.url), 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } })
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}
const feedback = await load('writing-feedback')
const client = await load('writing-review-client')

test('input cleaning preserves paragraph boundaries and removes control characters', () => {
  assert.equal(feedback.cleanWritingInput('First.\r\n\r\nSecond.\u0000'), 'First.\n\nSecond.')
})

test('feedback sorts severity first then category without mutating model output', () => {
  const items = [{ severity: 'low', issueType: 'Grammar' }, { severity: 'high', issueType: 'Vocabulary' }, { severity: 'high', issueType: 'Task Achievement' }]
  assert.deepEqual(feedback.sortWritingAnnotations(items).map((item) => item.issueType), ['Task Achievement', 'Vocabulary', 'Grammar'])
  assert.equal(items[0].severity, 'low')
})

test('polling tolerates transient errors, uses account token and eventually returns the full report', async (t) => {
  const original = globalThis.fetch
  const oldWindow = globalThis.window
  globalThis.window = { setTimeout: (fn, ms) => setTimeout(fn, ms === 2000 ? 1 : ms), clearTimeout }
  t.after(() => { globalThis.fetch = original; globalThis.window = oldWindow })
  let calls = 0
  globalThis.fetch = async (_url, options) => {
    assert.equal(options.headers.Authorization, 'Bearer account-a')
    calls++
    return calls < 3 ? new Response(JSON.stringify({ error: 'temporarily unavailable' }), { status: 503 })
      : new Response(JSON.stringify({ job: { jobId: 'job-a', status: 'completed', result: { overallBand: 6 } } }), { status: 200 })
  }
  const result = await client.waitForWritingJob({ jobId: 'job-a', status: 'running' }, 'account-a', new AbortController().signal, () => {})
  assert.equal(result.result.overallBand, 6)
  assert.equal(calls, 3)
})

test('logout/unmount abort stops polling before another request is sent', async (t) => {
  const original = globalThis.fetch, oldWindow = globalThis.window
  globalThis.window = { setTimeout, clearTimeout }
  let calls = 0
  globalThis.fetch = async () => { calls++; throw new Error('should not be called') }
  t.after(() => { globalThis.fetch = original; globalThis.window = oldWindow })
  const abort = new AbortController()
  const work = client.waitForWritingJob({ jobId: 'job-a', status: 'running' }, 'a', abort.signal, () => {})
  abort.abort()
  await assert.rejects(work, { name: 'AbortError' })
  assert.equal(calls, 0)
})

test('expired login is surfaced without automatic resubmission', async (t) => {
  const original = globalThis.fetch, oldWindow = globalThis.window
  globalThis.window = { setTimeout: (fn, ms) => setTimeout(fn, ms === 2000 ? 1 : ms), clearTimeout }
  globalThis.fetch = async () => new Response(JSON.stringify({ error: 'expired' }), { status: 401 })
  t.after(() => { globalThis.fetch = original; globalThis.window = oldWindow })
  await assert.rejects(client.waitForWritingJob({ jobId: 'a', status: 'running' }, 'a', new AbortController().signal, () => {}), { status: 401 })
})
