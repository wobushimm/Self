import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { spawn, spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const essay = 'The chart shows changes in the use of three types of transport. Overall, the proportion of people travelling by train increased, while car use declined. In 2000, cars accounted for 60 percent of journeys, compared with only 20 percent for trains. By 2020, the figure for trains had risen to 50 percent. Car travel fell to 30 percent over the same period. Bus use remained unchanged at 20 percent in both years. The most significant change was therefore the growth of rail travel, which became the leading form of transport by the end of the period.'
const input = { async: true, taskType: 'Task 1', prompt: 'The chart shows the percentages of journeys by transport in 2000 and 2020. Summarise the information.', essay, chartContext: '类型：柱状图；单位：百分比。2000年：汽车60，火车20，公交20；2020年：汽车30，火车50，公交20。整体：火车增长，汽车下降，公交保持不变。' }

async function poll(check) {
  for (let i = 0; i < 300; i++) { const value = await check(); if (value) return value; await sleep(10) }
  throw new Error('Timed out')
}

test('Task 1 OCR, async review, fresh credits, history and Task 2 use the real API against a mock model', async (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'edutoro-flow-'))
  mkdirSync(join(cwd, 'data'))
  const usersPath = join(cwd, 'data/writing-users.json')
  writeFileSync(usersPath, JSON.stringify({ users: [
    { id: 'a', email: 'a@example.test', displayName: 'A', writingCredits: 20 },
    { id: 'b', email: 'b@example.test', displayName: 'B', writingCredits: 20 },
  ], sessions: [{ token: 'token-a', userId: 'a' }, { token: 'token-b', userId: 'b' }] }))
  let releaseScore
  let scoreGate = new Promise((resolve) => { releaseScore = resolve })
  let failScoring = false, failReport = false, scoreCalls = 0
  const modelInputs = []
  const model = http.createServer(async (req, res) => {
    let raw = ''
    for await (const chunk of req) raw += chunk
    const data = JSON.parse(raw)
    modelInputs.push(data)
    const isOCR = Array.isArray(data.messages[0].content)
    const isScore = !isOCR && data.messages[0].content.includes('唯一工作是评分')
    if (isScore) { scoreCalls++; await scoreGate }
    if (isScore && failScoring || !isScore && !isOCR && failReport) {
      res.writeHead(503, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: { message: 'mock unavailable' } }))
      return
    }
    const isTask1 = data.messages.at(-1).content?.includes?.('IELTS Task 1')
    const criterion = { band: 6, comment: '引用原文进行评分。', evidence: ['The chart shows changes'], upperBandGap: '需要更多精确对比。' }
    const result = isOCR ? { taskPrompt: input.prompt, chartContext: input.chartContext, confidence: 0.9, warnings: [] }
      : isScore ? { summary: '信息覆盖基本完整。', confidence: 0.8, criteria: { [isTask1 ? 'taskAchievement' : 'taskResponse']: criterion, coherenceCohesion: criterion, lexicalResource: criterion, grammar: criterion } }
        : { summary: '报告已生成。', annotations: [{ original: 'The chart shows changes', revision: 'The chart illustrates changes', severity: 'medium', issueType: 'Vocabulary', reason: '更正式的表达。' }], polishedEssay: essay, improvementPlan: [{ title: '对比主要趋势', priority: 'high', detail: '补充最高值与最低值。' }] }
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(result) } }] }))
  })
  await new Promise((resolve) => model.listen(0, '127.0.0.1', resolve))
  let output = '', base
  const child = spawn(process.execPath, [fileURLToPath(new URL('./deepseek-writing-review.mjs', import.meta.url))], {
    cwd, env: { ...process.env, HOST: '127.0.0.1', PORT: '0', USE_LOCAL_CALIBRATOR: 'false', DEEPSEEK_API_KEY: 'mock-test-key', DEEPSEEK_API_BASE: `http://127.0.0.1:${model.address().port}`, QWEN_OCR_BASE_URL: `http://127.0.0.1:${model.address().port}`, QWEN_OCR_API_KEY: 'mock-ocr-key' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  child.stdout.on('data', (data) => { output += data; const match = output.match(/http:\/\/127.0.0.1:(\d+)/); if (match) base = match[0] })
  child.stderr.on('data', (data) => { output += data })
  t.after(async () => { child.kill(); await new Promise((resolve) => child.exitCode !== null ? resolve() : child.once('exit', resolve)); await new Promise((resolve) => model.close(resolve)); rmSync(cwd, { recursive: true, force: true }) })
  await poll(() => base)
  async function api(path, body, token = 'token-a') {
    const response = await fetch(base + path, { method: body === undefined ? 'GET' : 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) })
    return { status: response.status, body: await response.json() }
  }
  async function completed(id) { return poll(async () => { const { body } = await api(`/api/writing-review-jobs/${id}`); return ['completed', 'failed'].includes(body.job?.status) && body.job }) }

  assert.equal((await api('/healthz')).body.ok, true)
  const documentFixture = spawnSync(process.env.PYTHON_BIN || 'python3', ['-c', `import io,zipfile,base64; b=io.BytesIO(); z=zipfile.ZipFile(b,"w"); z.writestr("word/document.xml",'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Describe the chart.</w:t></w:r></w:p></w:body></w:document>'); z.close(); print(base64.b64encode(b.getvalue()).decode())`], { encoding: 'utf8' })
  assert.equal(documentFixture.status, 0, documentFixture.stderr)
  const document = await api('/api/writing/extract-document', { fileName: 'question.docx', base64: documentFixture.stdout.trim() })
  assert.equal(document.status, 200, JSON.stringify(document.body))
  assert.equal(document.body.text, 'Describe the chart.')
  assert.equal((await api('/api/writing/extract-document', { fileName: 'question.doc', base64: documentFixture.stdout.trim() })).status, 400)
  assert.equal((await api('/api/writing/extract-document', { fileName: 'question.docx', base64: 'aGVsbG8=' })).status, 422)

  assert.equal((await api('/api/writing-review', input, '')).status, 401)
  const ocr = await api('/api/task1/extract-chart', { imageDataUrl: 'data:image/png;base64,aGVsbG8=' })
  assert.equal(ocr.status, 200)
  assert.equal(ocr.body.taskPrompt, input.prompt)
  assert.ok(ocr.body.chartContext.includes('汽车60'))
  assert.equal((await api('/api/writing-review', { ...input, chartContext: '' })).status, 400)
  const submitted = await api('/api/writing-review', input)
  assert.equal(submitted.status, 202)
  const id = submitted.body.job.jobId
  await poll(() => scoreCalls)
  assert.equal((await api('/api/writing-review', input)).body.job.jobId, id)
  assert.equal((await api('/api/writing-review', { ...input, essay: essay + ' Another essay.' })).status, 409)
  assert.equal((await api(`/api/writing-review-jobs/${id}`, undefined, 'token-b')).status, 404)
  // Simulate another administrator/account request while the model is busy.
  const store = JSON.parse(readFileSync(usersPath))
  store.users[0].writingCredits += 10
  store.users[0].displayName = 'Updated while reviewing'
  store.sessions.push({ token: 'new-session', userId: 'b' })
  writeFileSync(usersPath, JSON.stringify(store))
  releaseScore()
  const job = await completed(id)
  assert.equal(job.status, 'completed')
  assert.equal(job.result.user.writingCredits, 27)
  assert.equal(job.result.user.displayName, 'Updated while reviewing')
  assert.ok(job.result.criteria.taskAchievement)
  assert.equal(job.result.criteria.taskResponse, undefined)
  assert.equal(job.result.workspace.history[0].chartContext, input.chartContext.normalize('NFKC'))
  assert.equal((await api('/api/writing-review', input)).body.job.jobId, id)
  const history = (await api('/api/writing-workspace')).body.history
  assert.equal(history.length, 1)
  assert.equal(history[0].result.user, undefined)
  assert.equal(history[0].result.workspace, undefined)
  assert.equal(JSON.parse(readFileSync(usersPath)).sessions.length, 3)
  assert.ok(modelInputs.some((data) => data.messages.at(-1).content?.includes?.(input.chartContext.normalize('NFKC'))))
  for (const file of readdirSync(join(cwd, 'data/writing-jobs'))) {
    assert.ok(!readFileSync(join(cwd, 'data/writing-jobs', file), 'utf8').includes('token-a'))
  }
  scoreGate = Promise.resolve()
  const task2 = await api('/api/writing-review', { ...input, taskType: 'Task 2', chartContext: '', essay: essay + ' Task two example.' })
  const done2 = await completed(task2.body.job.jobId)
  assert.ok(done2.result.criteria.taskResponse)
  assert.equal(done2.result.user.writingCredits, 22)
  failScoring = true
  const failure = await api('/api/writing-review', { ...input, essay: essay + ' Fail scoring.' })
  assert.equal((await completed(failure.body.job.jobId)).status, 'failed')
  assert.equal(JSON.parse(readFileSync(usersPath)).users[0].writingCredits, 22)
  failScoring = false
  failReport = true
  const partial = await api('/api/writing-review', { ...input, essay: essay + ' Fail report only.' })
  const partialJob = await completed(partial.body.job.jobId)
  assert.equal(partialJob.status, 'completed')
  assert.equal(partialJob.result.fallback, true)
  assert.ok(partialJob.result.criteria.taskAchievement)
  assert.equal(partialJob.result.user.writingCredits, 22)
})

test('restart after credit debit restores the saved report without charging again', async (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'edutoro-recovery-'))
  mkdirSync(join(cwd, 'data/writing-jobs'), { recursive: true })
  const id = 'abc-4'
  const criterion = { band: 6, comment: 'ok' }
  const result = { overallBand: 6, summary: 'Saved before restart', criteria: { taskAchievement: criterion, coherenceCohesion: criterion, lexicalResource: criterion, grammar: criterion }, annotations: [], warnings: [] }
  const usersPath = join(cwd, 'data/writing-users.json')
  writeFileSync(usersPath, JSON.stringify({ users: [{ id: 'a', writingCredits: 17, chargedWritingJobIds: [id] }], sessions: [{ userId: 'a', token: 'token-a' }] }))
  writeFileSync(join(cwd, `data/writing-jobs/${id}.json`), JSON.stringify({ id, userId: 'a', status: 'committing', createdAt: new Date().toISOString(), input, result }))
  let output = '', base
  const child = spawn(process.execPath, [fileURLToPath(new URL('./deepseek-writing-review.mjs', import.meta.url))], { cwd, env: { ...process.env, HOST: '127.0.0.1', PORT: '0', USE_LOCAL_CALIBRATOR: 'false' }, stdio: ['ignore', 'pipe', 'pipe'] })
  child.stdout.on('data', (data) => { output += data; base = output.match(/http:\/\/127.0.0.1:\d+/)?.[0] })
  t.after(async () => { child.kill(); await new Promise((resolve) => child.exitCode !== null ? resolve() : child.once('exit', resolve)); rmSync(cwd, { recursive: true, force: true }) })
  await poll(() => base)
  const response = await fetch(`${base}/api/writing-review-jobs/${id}`, { headers: { Authorization: 'Bearer token-a' } })
  const payload = await response.json()
  assert.equal(payload.job.status, 'completed')
  assert.equal(payload.job.result.user.writingCredits, 17)
  assert.equal(payload.job.result.workspace.history[0].id, id)
  assert.equal(JSON.parse(readFileSync(usersPath)).users[0].writingCredits, 17)
})
