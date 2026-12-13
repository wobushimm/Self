import { createVerificationAuth, createCodeDelivery } from './verification-auth.mjs'
import { createWritingJobs, readWritingBody } from './writing-jobs.mjs'
import http from 'node:http'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { createHash, randomBytes, randomInt, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'
import { URL, fileURLToPath } from 'node:url'
import {
  SCORING_SYSTEM_PROMPT,
  analyzeEssayText,
  buildScoringPrompt,
  filterAnnotations,
  issueStatsFromAnnotations,
  normalizeScoringResult,
} from './writing-scoring.mjs'

loadDotEnv()

const PORT = Number(process.env.PORT || 8787)
const HOST = process.env.HOST || '127.0.0.1'
const DEEPSEEK_MAX_TOKENS = Number(process.env.DEEPSEEK_MAX_TOKENS || 8000)
const DEEPSEEK_SCORING_MAX_TOKENS = Number(process.env.DEEPSEEK_SCORING_MAX_TOKENS || 4000)
const DEEPSEEK_TIMEOUT_MS = Number(process.env.DEEPSEEK_TIMEOUT_MS || 90_000)
const WRITING_SCORE_OFFSET = Number(process.env.WRITING_SCORE_OFFSET ?? 0)
const QWEN_OCR_BASE = process.env.QWEN_OCR_BASE_URL || process.env.QWEN_BASE_URL || ''
const QWEN_OCR_KEY = process.env.QWEN_OCR_API_KEY || process.env.QWEN_API_KEY || ''
const QWEN_OCR_MODEL = process.env.QWEN_OCR_MODEL || 'qwen-vl-ocr-latest'
const RESEND_API_KEY = process.env.RESEND_API_KEY || ''
const EMAIL_FROM = process.env.EMAIL_FROM || ''
const EMAIL_DEV_MODE = process.env.EMAIL_DEV_MODE === 'true'
const EMAIL_FIXED_VERIFICATION_CODE = EMAIL_DEV_MODE && process.env.NODE_ENV !== 'production' ? (process.env.EMAIL_FIXED_VERIFICATION_CODE || '') : ''
const EMAIL_CODE_TTL_MS = 10 * 60 * 1000
const EMAIL_CODE_SECRET = process.env.EMAIL_CODE_SECRET || RESEND_API_KEY || randomBytes(32).toString('hex')
const USER_STORE_PATH = resolve(process.cwd(), 'data', 'writing-users.json')
const WORKSPACE_STORE_PATH = resolve(process.cwd(), 'data', 'writing-workspaces.json')
const RECORDINGS_DIR = resolve(process.cwd(), 'data', 'speaking-recordings')
const RECORDINGS_INDEX_PATH = resolve(RECORDINGS_DIR, 'index.json')
const FREE_WRITING_CREDITS = 20
const WRITING_CREDITS_BY_TASK = Object.freeze({ 'Task 1': 3, 'Task 2': 5 })
const HISTORY_LIMIT = 8
const VOCAB_LIMIT = 30
const TRAINING_LIMIT = 30
const verificationCodes = new Map()

function writingCreditsForTask(taskType) {
  return WRITING_CREDITS_BY_TASK[taskType] || WRITING_CREDITS_BY_TASK['Task 2']
}

const REPORT_SYSTEM_PROMPT = `
你是资深 IELTS Academic Writing 批改老师。评分已经由独立评分阶段锁定，你只负责根据锁定结果生成有用、具体的中文反馈。

必须遵守：
1. 不得修改、重新解释或覆盖锁定分数。
2. 批注必须针对原文中的具体短语或句子，original 必须逐字来自学生原文。
3. annotations 给 5-10 条，优先覆盖会影响分数的问题；不要把整篇文章塞进 original。
4. vocabularyUpgrades 和 collocations 各给 3-6 个真正值得积累的表达或词汇搭配，不堆砌生僻词。
5. recommendations 和 improvementPlan 必须是下一次写作可直接执行的训练动作。
6. polishedEssay 写一篇切题、自然、考场风格的高质量参考作文。
7. 只返回 JSON，不要 Markdown，不要在结果中返回 overallBand、criteria、sentenceStats 或 issueStats。
`

function loadDotEnv() {
  const envPath = resolve(process.cwd(), '.env')
  if (!existsSync(envPath)) return
  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const index = trimmed.indexOf('=')
    if (index === -1) continue
    const key = trimmed.slice(0, index).trim()
    const value = trimmed.slice(index + 1).trim().replace(/^["']|["']$/g, '')
    if (!process.env[key]) process.env[key] = value
  }
}

function ensureUserStore() {
  const storeDir = dirname(USER_STORE_PATH)
  if (!existsSync(storeDir)) mkdirSync(storeDir, { recursive: true })
  if (!existsSync(USER_STORE_PATH)) {
    writeFileSync(USER_STORE_PATH, JSON.stringify({ users: [], sessions: [] }, null, 2))
  }
}

function readUserStore() {
  ensureUserStore()
  try {
    const parsed = JSON.parse(readFileSync(USER_STORE_PATH, 'utf8'))
    return {
      users: Array.isArray(parsed?.users) ? parsed.users : [],
      sessions: Array.isArray(parsed?.sessions) ? parsed.sessions : [],
    }
  } catch {
    throw new Error('账号存储读取失败，请恢复有效备份后重试。')
  }
}

function writeUserStore(store) {
  ensureUserStore()
  const tempPath = `${USER_STORE_PATH}.tmp`
  writeFileSync(tempPath, JSON.stringify(store, null, 2))
  renameSync(tempPath, USER_STORE_PATH)
}

function emptyWorkspace() {
  return { history: [], vocabulary: [], training: [] }
}

function ensureWorkspaceStore() {
  const storeDir = dirname(WORKSPACE_STORE_PATH)
  if (!existsSync(storeDir)) mkdirSync(storeDir, { recursive: true })
  if (!existsSync(WORKSPACE_STORE_PATH)) {
    writeFileSync(WORKSPACE_STORE_PATH, JSON.stringify({ workspaces: {} }, null, 2))
  }
}

function readWorkspaceStore() {
  ensureWorkspaceStore()
  try {
    const parsed = JSON.parse(readFileSync(WORKSPACE_STORE_PATH, 'utf8'))
    return { workspaces: parsed?.workspaces && typeof parsed.workspaces === 'object' ? parsed.workspaces : {} }
  } catch {
    return { workspaces: {} }
  }
}

function writeWorkspaceStore(store) {
  ensureWorkspaceStore()
  const tempPath = `${WORKSPACE_STORE_PATH}.tmp`
  writeFileSync(tempPath, JSON.stringify(store, null, 2))
  renameSync(tempPath, WORKSPACE_STORE_PATH)
}

function ensureRecordingStore() {
  if (!existsSync(RECORDINGS_DIR)) mkdirSync(RECORDINGS_DIR, { recursive: true })
  if (!existsSync(RECORDINGS_INDEX_PATH)) writeFileSync(RECORDINGS_INDEX_PATH, '[]', 'utf8')
}

function readRecordingIndex() {
  ensureRecordingStore()
  try {
    const parsed = JSON.parse(readFileSync(RECORDINGS_INDEX_PATH, 'utf8'))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeRecordingIndex(items) {
  ensureRecordingStore()
  const tempPath = `${RECORDINGS_INDEX_PATH}.tmp`
  writeFileSync(tempPath, JSON.stringify(items, null, 2), 'utf8')
  renameSync(tempPath, RECORDINGS_INDEX_PATH)
}

function safeRecordingMime(value) {
  const mimeType = cleanText(value, { maxLength: 80 }).split(';')[0].toLowerCase()
  return ['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/wav', 'audio/mpeg'].includes(mimeType) ? mimeType : 'audio/webm'
}

function recordingExtension(mimeType) {
  return ({ 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/wav': 'wav', 'audio/mpeg': 'mp3' })[mimeType] || 'webm'
}

function publicRecordingItem(item, token = '') {
  const query = token ? `?token=${encodeURIComponent(token)}` : ''
  return {
    id: item.id,
    topicId: item.topicId,
    question: item.question,
    createdAt: item.createdAt,
    durationSeconds: item.durationSeconds,
    topicTitle: item.topicTitle,
    part: item.part,
    questionNumber: item.questionNumber,
    mimeType: item.mimeType,
    audioUrl: `/api/speaking-recordings/${item.id}${query}`,
  }
}

function sanitizeHistoryItem(item) {
  if (!item || typeof item !== 'object') return null
  const result = item.result && typeof item.result === 'object' ? { ...item.result } : {}
  delete result.user
  delete result.remainingCredits
  delete result.workspace
  delete result.historyItem
  const taskType = item.taskType === 'Task 1' ? 'Task 1' : 'Task 2'
  return {
    id: cleanText(item.id, { maxLength: 80 }) || randomUUID(),
    createdAt: cleanText(item.createdAt, { maxLength: 40 }) || new Date().toISOString(),
    taskType,
    prompt: cleanText(item.prompt, { maxLength: 4000 }),
    essay: cleanText(item.essay, { maxLength: 24_000 }),
    chartContext: cleanText(item.chartContext, { maxLength: 6000 }),
    result,
  }
}

function sanitizeWorkspace(raw = {}) {
  const history = Array.isArray(raw.history) ? raw.history.map(sanitizeHistoryItem).filter(Boolean).slice(0, HISTORY_LIMIT) : []
  const vocabulary = Array.isArray(raw.vocabulary)
    ? raw.vocabulary.filter((item) => item && typeof item === 'object').slice(0, VOCAB_LIMIT)
    : []
  const training = Array.isArray(raw.training)
    ? raw.training.filter((item) => item && typeof item === 'object').slice(0, TRAINING_LIMIT)
    : []
  return { history, vocabulary, training }
}

function getWorkspace(userId) {
  const store = readWorkspaceStore()
  return sanitizeWorkspace(store.workspaces[userId] || emptyWorkspace())
}

function saveWorkspace(userId, patch) {
  const store = readWorkspaceStore()
  const current = sanitizeWorkspace(store.workspaces[userId] || emptyWorkspace())
  const next = sanitizeWorkspace({
    history: patch.history !== undefined ? patch.history : current.history,
    vocabulary: patch.vocabulary !== undefined ? patch.vocabulary : current.vocabulary,
    training: patch.training !== undefined ? patch.training : current.training,
  })
  store.workspaces[userId] = { ...next, updatedAt: new Date().toISOString() }
  writeWorkspaceStore(store)
  return next
}

function appendWorkspaceHistory(userId, item) {
  const current = getWorkspace(userId)
  const nextHistory = [sanitizeHistoryItem(item), ...current.history.filter((entry) => entry.id !== item.id)].filter(Boolean).slice(0, HISTORY_LIMIT)
  return saveWorkspace(userId, { history: nextHistory })
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase()
}

function sanitizeDisplayName(value) {
  return cleanText(value, { maxLength: 60 }) || 'Edutoro 学员'
}

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  return {
    salt,
    hash: scryptSync(String(password), salt, 64).toString('hex'),
  }
}

function verifyPassword(password, passwordHash, passwordSalt) {
  if (!passwordHash || !passwordSalt) return false
  const actual = Buffer.from(passwordHash, 'hex')
  const expected = Buffer.from(scryptSync(String(password), passwordSalt, 64).toString('hex'), 'hex')
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

function createSession(userId, store) {
  const token = randomBytes(24).toString('hex')
  store.sessions = store.sessions.filter((session) => session.userId !== userId)
  store.sessions.push({ token, userId, createdAt: new Date().toISOString() })
  return token
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email || '',
    phone: user.phone ? user.phone.slice(0,3) + '****' + user.phone.slice(-4) : '',
    displayName: user.displayName,
    writingCredits: Number(user.writingCredits || 0),
    createdAt: user.createdAt,
  }
}

function findUserByToken(token) {
  if (!token) return null
  const store = readUserStore()
  const session = store.sessions.find((item) => item.token === token)
  if (!session) return null
  const user = store.users.find((item) => item.id === session.userId)
  return user ? { store, user, session } : null
}

function extractTokenFromRequest(req, rawInput = {}) {
  const authHeader = req.headers.authorization || ''
  if (authHeader.toLowerCase().startsWith('bearer ')) return authHeader.slice(7).trim()
  const fromBody = cleanText(rawInput.authToken, { maxLength: 200 })
  if (fromBody) return fromBody
  try {
    return cleanText(new URL(req.url, `http://${req.headers.host || 'localhost'}`).searchParams.get('token'), { maxLength: 200 })
  } catch {
    return ''
  }
}

function requestPath(req) {
  try {
    return new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname
  } catch {
    return String(req.url || '').split('?')[0]
  }
}

function requireUser(req, rawInput = {}) {
  const matched = findUserByToken(extractTokenFromRequest(req, rawInput))
  if (!matched) {
    const error = new Error('请先登录。')
    error.status = 401
    throw error
  }
  return matched
}

function clientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return forwarded || req.socket?.remoteAddress || 'unknown'
}

function allowedOrigin(req) {
  const origin = String(req?.headers?.origin || '')
  const configured = String(process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
  const host = String(req?.headers?.host || '').split(',')[0].trim()
  const proto = String(req?.headers['x-forwarded-proto'] || 'http').split(',')[0].trim() || 'http'
  const sameOrigin = host ? [`${proto}://${host}`, `http://${host}`, `https://${host}`] : []
  const allowed = new Set([...configured, ...sameOrigin])
  if (origin && allowed.has(origin)) return origin
  return sameOrigin[0] || configured[0] || ''
}

const rateBuckets = new Map()
setInterval(() => {
  const now = Date.now()
  for (const [key, bucket] of rateBuckets) {
    if (now - bucket.resetAt > 30 * 60 * 1000) rateBuckets.delete(key)
  }
  for (const [key, record] of verificationCodes) {
    if (now > record.expiresAt) verificationCodes.delete(key)
  }
}, 60_000).unref()

function allowRate(key, max, windowMs) {
  const now = Date.now()
  const bucket = rateBuckets.get(key)
  if (!bucket || now - bucket.resetAt >= windowMs) {
    rateBuckets.set(key, { count: 1, resetAt: now })
    return true
  }
  if (bucket.count >= max) return false
  bucket.count += 1
  return true
}

function sendJson(res, status, payload) {
  const origin = allowedOrigin(res.req)
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  }
  if (origin) headers['Access-Control-Allow-Origin'] = origin
  res.writeHead(status, headers)
  res.end(status === 204 ? undefined : JSON.stringify(payload))
}

function readBody(req, options = {}) {
  const maxBytes = options.maxBytes || 180_000
  const tooLargeMessage = options.tooLargeMessage || '作文内容过长，请控制在约 12000 字以内。'
  return new Promise((resolveBody, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
      if (body.length > maxBytes) {
        req.destroy()
        reject(new Error(tooLargeMessage))
      }
    })
    req.on('end', () => resolveBody(body))
    req.on('error', reject)
  })
}

function buildReportPrompt(input, lockedScore) {
  const chartText = input.taskType === 'Task 1' && input.chartContext
    ? `\nTask 1 图表信息确认框（这是用户核对后的图表事实，也是判断作文数据准确性、信息覆盖和 Overview 的唯一图表依据；不要根据常识补写或修改其中的数据）：\n${input.chartContext}\n`
    : ''

  return `
请根据已经锁定的评分结果，为这篇 IELTS ${input.taskType || 'Writing'} 作文生成批改报告。

题目（必须作为评分依据，必须判断是否跑题/回应充分）：
${input.prompt || '用户未提供题目'}

学生原文：
${input.essay}

${chartText}

锁定评分（只能引用，不得修改）：
${JSON.stringify({
    overallBand: lockedScore.overallBand,
    criteria: lockedScore.criteria,
    scoringSummary: lockedScore.summary,
  }, null, 2)}

请返回以下 JSON 结构：
{
  "summary": "结合锁定评分写一句总体判断，但不要在此重复数字",
  "essayOutline": {
    "questionType": "观点表达 / 双边讨论 / 利弊分析 / 原因方案 / 图表描述",
    "position": "学生立场是否清楚，以及是否与题目匹配",
    "bodyLogic": "主体段推进逻辑，指出最主要的断点"
  },
  "annotations": [
    {
      "original": "原文短语或句子",
      "revision": "建议改法",
      "issueType": "Task Response | Coherence | Vocabulary | Grammar | Style",
      "severity": "high | medium | low",
      "reason": "中文解释"
    }
  ],
  "vocabularyUpgrades": [
    {
      "original": "原文里较普通或不自然的词/短语",
      "upgrade": "更自然、更贴合 IELTS 的替换",
      "context": "适合使用的上下文",
      "reason": "中文说明为什么更好"
    }
  ],
  "collocations": [
    {
      "phrase": "可积累语料",
      "example": "结合本题或同类题的英文例句",
      "useCase": "适用题型或语境"
    }
  ],
  "improvementPlan": [
    {
      "title": "下一次训练动作标题",
      "priority": "high | medium | low",
      "detail": "中文说明具体怎么练"
    }
  ],
  "recommendations": ["3-6 条中文建议"],
  "warnings": ["影响评分可靠性的提醒，没有则空数组"],
  "polishedEssay": "8 分版参考作文"
}

注意：
- vocabularyUpgrades 必须返回 3-6 个真正值得替换的词或短语；如果原文词汇问题不明显，也要选择可更精确的表达。
- collocations 必须返回 3-6 个可积累的词汇搭配；必须给英文例句和中文适用语境。
- improvementPlan 必须是学生下一次写作能直接执行的训练任务，不要写空泛鼓励。
- 如果题目、图表信息或作文原文不完整，需要在 warnings 中提醒评分可靠性下降。
`
}

function cleanText(value, options = {}) {
  const maxLength = options.maxLength || 24_000
  return String(value || '')
    .normalize('NFKC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
    .slice(0, maxLength)
}

function countEnglishWords(value) {
  return (value.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || []).length
}

function validateInput(input) {
  const errors = []
  const warnings = []
  const taskType = input.taskType === 'Task 1' ? 'Task 1' : 'Task 2'
  const prompt = cleanText(input.prompt, { maxLength: 4000 })
  const essay = cleanText(input.essay, { maxLength: 24_000 })
  const chartContext = cleanText(input.chartContext, { maxLength: 6000 })
  const wordCount = countEnglishWords(essay)

  if (prompt.length < 20) warnings.push('题目过短或未提供，跑题/任务回应评分可靠性会下降。')
  if (essay.length < 80) errors.push('请至少提交 80 个字符以上的作文原文。')
  if (wordCount < 120) warnings.push(`当前约 ${wordCount} words，明显短于 IELTS 建议字数，评分会保守。`)
  if (taskType === 'Task 2' && wordCount > 0 && wordCount < 250) {
    warnings.push('Task 2 少于 250 words，Task Response 可能被扣分。')
  }
  if (taskType === 'Task 1' && wordCount > 0 && wordCount < 150) {
    warnings.push('Task 1 少于 150 words，Task Achievement 可能被扣分。')
  }
  if (taskType === 'Task 1' && chartContext.length < 40) {
    warnings.push('Task 1 图表信息未提供或过短，数据准确性与信息覆盖判断的可靠性会下降。')
  }
  if (/[\u4e00-\u9fff]/.test(essay)) warnings.push('作文原文包含中文字符，请确认是否误粘贴中文说明。')
  if (!/[.!?]/.test(essay)) warnings.push('原文缺少明显英文句末标点，可能影响语法和连贯性判断。')

  return { errors, warnings, clean: { taskType, prompt, essay, wordCount, chartContext } }
}

function resolveDeepSeekModel() {
  const explicit = process.env.DEEPSEEK_MODEL
  if (explicit) return explicit
  return explicit || 'deepseek-chat'
}

function runLocalCalibrator(prompt, essay) {
  if (process.env.USE_LOCAL_CALIBRATOR !== 'true') return Promise.resolve(null)
  const script = resolve(process.cwd(), 'scorers/ielts_calibrated_scorer.py')
  if (!existsSync(script)) return Promise.resolve(null)

  return new Promise((resolveScore) => {
    let settled = false
    const finish = (value) => {
      if (settled) return
      settled = true
      resolveScore(value)
    }

    let child
    try {
      child = spawn('python', [script], {
        cwd: process.cwd(),
        env: process.env,
        stdio: ['pipe', 'pipe', 'pipe'],
      })
    } catch (error) {
      finish({ unavailable: true, reason: error?.message || 'Local calibrator failed to start.' })
      return
    }

    let stdout = ''
    let stderr = ''
    const timeout = setTimeout(() => {
      child.kill('SIGTERM')
      finish({ unavailable: true, reason: 'Local calibrator timed out.' })
    }, 15_000)

    child.on('error', (error) => {
      clearTimeout(timeout)
      finish({ unavailable: true, reason: error?.message || 'Local calibrator failed to start.' })
    })
    child.stdout.on('data', (chunk) => {
      stdout += chunk
    })
    child.stderr.on('data', (chunk) => {
      stderr += chunk
    })
    child.on('close', (code) => {
      clearTimeout(timeout)
      if (code !== 0) {
        finish({ unavailable: true, reason: stderr.trim() || `Local calibrator exited with code ${code}.` })
        return
      }
      try {
        finish(JSON.parse(stdout))
      } catch {
        finish({ unavailable: true, reason: 'Local calibrator returned invalid JSON.' })
      }
    })

    child.stdin.end(JSON.stringify({ prompt, essay }))
  })
}

function parseModelJson(content) {
  const clean = content.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim()
  try {
    return JSON.parse(clean)
  } catch {
    const match = clean.match(/\{[\s\S]*\}/)
    if (!match) throw new Error('模型没有返回可解析的 JSON。')
    return JSON.parse(match[0])
  }
}

function validateImageDataUrl(value) {
  const match = String(value || '').match(/^data:(image\/[A-Za-z0-9.+-]+);base64,([A-Za-z0-9+/=\r\n]+)$/)
  if (!match) return null
  return { mimeType: match[1], base64: match[2] }
}

function legacyChartFactsToContext(raw) {
  const input = raw && typeof raw === 'object' ? raw : {}
  return [
    ['图表类型', input.chartType],
    ['标题 / 主题', input.title],
    ['单位 / 时间范围', input.unit],
    ['整体特征', input.overview],
    ['最高值 / 最大项', input.highest],
    ['最低值 / 最小项', input.lowest],
    ['主要趋势 / 过程 / 变化', input.trends],
    ['关键对比', input.comparisons],
  ].map(([label, value]) => `${label}：${cleanText(value, { maxLength: 1200 }) || '未识别'}`).join('\n')
}

function structuredChartValueToText(value, depth = 0) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return cleanText(String(value), { maxLength: 2400 })
  }
  if (Array.isArray(value)) {
    return value
      .map((item, index) => {
        const text = structuredChartValueToText(item, depth + 1)
        return text ? `${depth ? '- ' : `${index + 1}. `}${text}` : ''
      })
      .filter(Boolean)
      .join('\n')
  }
  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([label, item]) => {
        const text = structuredChartValueToText(item, depth + 1)
        if (!text) return ''
        return typeof item === 'object' && item !== null ? `${label}：\n${text}` : `${label}：${text}`
      })
      .filter(Boolean)
      .join('\n')
  }
  return ''
}

function modelChartContextToText(result) {
  const primary = structuredChartValueToText(result?.chartContext)
  const additional = Object.entries(result && typeof result === 'object' ? result : {})
    .filter(([key]) => !['chartContext', 'chartFacts', 'confidence', 'warnings'].includes(key))
    .map(([key, value]) => {
      const text = structuredChartValueToText(value)
      return text ? `${key}：\n${text}` : ''
    })
    .filter(Boolean)
  return cleanText([primary, ...additional].filter(Boolean).join('\n\n'), { maxLength: 6000 })
}

function modelTaskPromptToText(result) {
  const direct = structuredChartValueToText(result?.taskPrompt)
  if (direct) return cleanText(direct, { maxLength: 3000 })
  const context = result?.chartContext
  if (context && typeof context === 'object' && !Array.isArray(context)) {
    const title = structuredChartValueToText(context['题目要求'] || context['标题 / 主题'] || context.title)
    const instruction = structuredChartValueToText(context['写作要求'] || context.instruction)
    return cleanText([title, instruction].filter(Boolean).join('\n'), { maxLength: 3000 })
  }
  return ''
}

function hasUsableChartContext(value) {
  const context = cleanText(value, { maxLength: 6000 })
  if (context.length < 40) return false
  return !/^(?:不适用|未识别|识别不清|暂无(?:识别)?结果)[。！？.!\s]*$/u.test(context)
}

function buildChartExtractionPrompt(prompt) {
  const taskPrompt = cleanText(prompt, { maxLength: 2000 })
  return `
Read this IELTS Academic Writing Task 1 image. Return exactly one valid JSON object, without markdown or any text before or after it:
{"taskPrompt":"...","chartContext":"...","confidence":0.0,"warnings":[]}

taskPrompt and chartContext MUST both be JSON strings. Do not use an object or array for either field. Escape line breaks inside strings as \\n. warnings MUST be an array of JSON strings.

taskPrompt must contain the complete visible English question and writing instruction from the image. Extract the visible task instructions, chart title, axes, labels, legends, units, percentages, table headers, table cells and every readable data point. For a line or bar chart, list every series with its value at every visible year/category. Do not stop after reading only the legend and axis labels.

Use these Chinese headings where they apply: 题目要求、图表类型、标题 / 主题、图例 / 对象、单位 / 时间范围、主要数据、整体特征、关键对比、不确定信息。

Never return only “不适用”. Record every figure exactly as visible. If text is too small to read, state what is unclear under 不确定信息 instead of inventing a value. This will be shown to a learner for manual checking.
${taskPrompt ? `The learner also supplied this task prompt; use it only to help read labels, never to invent missing figures:\n${taskPrompt}` : ''}
`
}

async function requestTask1Chart(imageDataUrl, prompt, retry = false, timeoutMs = 90_000) {
  const response = await fetch(`${QWEN_OCR_BASE.replace(/\/$/, '')}/chat/completions`, {
    signal: AbortSignal.timeout(timeoutMs),
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${QWEN_OCR_KEY}`,
    },
    body: JSON.stringify({
      model: QWEN_OCR_MODEL,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: retry
              ? `${buildChartExtractionPrompt(prompt)}\nYour previous response was invalid JSON or omitted the chart values. Read the image again and return a complete, compact JSON object that follows the schema exactly.`
              : buildChartExtractionPrompt(prompt) },
            { type: 'image_url', image_url: { url: imageDataUrl }, min_pixels: 65536, max_pixels: 2073600 },
          ],
        },
      ],
      stream: false,
      temperature: 0,
      max_tokens: 1800,
    }),
  })

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = `图片文字读取服务暂时没有响应（${response.status}），请稍后重试。`
    const error = new Error(message)
    error.status = response.status
    throw error
  }

  const content = payload?.choices?.[0]?.message?.content
  if (!content) {
    const error = new Error('图片中没有读取到清晰文字，请换一张更清晰的图片。')
    error.status = 502
    throw error
  }

  return parseModelJson(content)
}

function hasDetailedChartData(result, chartContext) {
  if (typeof result?.chartContext !== 'string') return false
  const numericTokens = chartContext.match(/(?:^|\D)\d+(?:\.\d+)?(?=\D|$)/g) || []
  return numericTokens.length >= 5 || /(?:流程|过程|阶段|地图|位置|布局|变化)/u.test(chartContext)
}

async function extractTask1Chart(imageDataUrl, prompt) {
  if (!QWEN_OCR_BASE || !QWEN_OCR_KEY) {
    const error = new Error('图片文字读取服务暂不可用，请稍后重试或直接粘贴题目与图表信息。')
    error.status = 500
    throw error
  }

  const startedAt = Date.now()
  let result
  let firstError
  try {
    result = await requestTask1Chart(imageDataUrl, prompt)
  } catch (error) {
    if (error?.status || ['TimeoutError', 'AbortError'].includes(error?.name)) throw error
    firstError = error
  }

  let chartContext = result?.chartContext ? modelChartContextToText({ chartContext: result.chartContext })
    : result?.chartFacts ? legacyChartFactsToContext(result.chartFacts) : ''
  if (!result || !hasUsableChartContext(chartContext) || !hasDetailedChartData(result, chartContext)) {
    try {
      const retryTimeoutMs = Math.max(10_000, 110_000 - (Date.now() - startedAt))
      result = await requestTask1Chart(imageDataUrl, prompt, true, retryTimeoutMs)
      chartContext = result?.chartContext ? modelChartContextToText({ chartContext: result.chartContext })
        : result?.chartFacts ? legacyChartFactsToContext(result.chartFacts) : ''
    } catch (error) {
      if (error?.status) throw error
      const formatted = new Error('图片已读取，但识别结果格式异常。请重新上传，或在确认框中手动填写题目和图表信息。')
      formatted.status = 502
      formatted.cause = error || firstError
      throw formatted
    }
  }

  const confidence = Math.max(0, Math.min(1, Number(result?.confidence) || 0))
  if (!hasUsableChartContext(chartContext) || !hasDetailedChartData(result, chartContext)) {
    const error = new Error('图表内容未能完整识别。请重新上传更清晰的原图，或直接在确认框补充题目和图表数据。')
    error.status = 422
    throw error
  }
  return {
    chartContext,
    taskPrompt: modelTaskPromptToText(result),
    confidence,
    warnings: Array.isArray(result?.warnings) ? result.warnings.map((item) => cleanText(item, { maxLength: 240 })).filter(Boolean) : [],
    model: QWEN_OCR_MODEL,
  }
}






function normalizeReviewResult(result) {
  const source = result && typeof result === 'object' && !Array.isArray(result) ? result : {}
  const text = (value, maxLength = 4000) => typeof value === 'string' ? cleanText(value, { maxLength }) : ''
  const objects = (key) => Array.isArray(source[key]) ? source[key].filter((item) => item && typeof item === 'object' && !Array.isArray(item)) : []
  const priority = (value) => ['high', 'medium', 'low'].includes(value) ? value : 'medium'
  return {
    summary: text(source.summary),
    polishedEssay: text(source.polishedEssay, 24_000),
    annotations: objects('annotations').map((item) => ({ original: text(item.original), revision: text(item.revision), issueType: text(item.issueType, 80) || 'Style', severity: priority(item.severity), reason: text(item.reason) })).filter((item) => item.original && item.revision),
    vocabularyUpgrades: objects('vocabularyUpgrades').map((item) => ({ original: text(item.original), upgrade: text(item.upgrade), context: text(item.context), reason: text(item.reason) })).filter((item) => item.original && item.upgrade).slice(0, 20),
    collocations: objects('collocations').map((item) => ({ phrase: text(item.phrase), example: text(item.example), useCase: text(item.useCase) })).filter((item) => item.phrase && item.example).slice(0, 20),
    improvementPlan: objects('improvementPlan').map((item) => ({ title: text(item.title), detail: text(item.detail), priority: priority(item.priority) })).filter((item) => item.title && item.detail).slice(0, 20),
    recommendations: Array.isArray(source.recommendations) ? source.recommendations.map((item) => text(item)).filter(Boolean).slice(0, 20) : [],
    warnings: Array.isArray(source.warnings) ? source.warnings.map((item) => text(item)).filter(Boolean).slice(0, 20) : [],
    essayOutline: source.essayOutline && typeof source.essayOutline === 'object' ? { questionType: text(source.essayOutline.questionType), position: text(source.essayOutline.position), bodyLogic: text(source.essayOutline.bodyLogic) } : null,
  }
}

const VOCABULARY_FALLBACKS = [
  { pattern: /\bimportant\b/i, original: 'important', upgrade: 'significant / essential', context: '强调影响、原因或政策必要性时', reason: '比 important 更具体，适合 IELTS 议论文中表达重要性。' },
  { pattern: /\bgood\b/i, original: 'good', upgrade: 'beneficial / effective', context: '描述积极影响或解决方案效果时', reason: '避免使用过于口语化的 good，让评价更准确。' },
  { pattern: /\bbad\b/i, original: 'bad', upgrade: 'harmful / problematic', context: '描述负面影响、社会问题或风险时', reason: '比 bad 更正式，也能更清楚地说明问题性质。' },
  { pattern: /\bthings?\b/i, original: 'things', upgrade: 'factors / issues / aspects', context: '概括原因、问题或方面时', reason: 'thing 语义过宽，换成具体名词能提升词汇准确度。' },
  { pattern: /\bmany people\b/i, original: 'many people', upgrade: 'a growing number of people', context: '描述社会趋势或人群变化时', reason: '表达更自然，也能体现趋势感。' },
  { pattern: /\bhelp\b/i, original: 'help', upgrade: 'enable / encourage / support', context: '说明某措施如何产生作用时', reason: '根据语境选择更精确的动词，比 help 更有区分度。' },
]

const DEFAULT_COLLOCATIONS = [
  {
    phrase: 'provide concrete evidence',
    example: 'Writers should provide concrete evidence rather than relying only on general claims.',
    useCase: '用于展开主体段，补足例子或数据支持。',
  },
  {
    phrase: 'address the root cause',
    example: 'Governments need to address the root cause of this problem instead of offering short-term fixes.',
    useCase: '适合原因方案题，说明解决问题要抓核心原因。',
  },
  {
    phrase: 'have a long-term impact on',
    example: 'This trend may have a long-term impact on young people’s career choices.',
    useCase: '适合讨论社会趋势、教育、科技和工作类话题。',
  },
]

function fallbackVocabularyUpgrades(result, essay = '') {
  const upgrades = []
  const seen = new Set()
  for (const annotation of result.annotations || []) {
    const issueType = String(annotation?.issueType || '')
    const original = cleanText(annotation?.original, { maxLength: 140 })
    const revision = cleanText(annotation?.revision, { maxLength: 180 })
    if (!original || !revision || original === revision || !/Vocabulary|Style|Lexical/i.test(issueType)) continue
    const key = `${original}->${revision}`.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    upgrades.push({
      original,
      upgrade: revision,
      context: '来自逐句批注中的表达修改',
      reason: cleanText(annotation?.reason, { maxLength: 260 }) || '这处表达可以更准确、更自然，适合在同类题目中复用。',
    })
    if (upgrades.length >= 4) return upgrades
  }
  for (const item of VOCABULARY_FALLBACKS) {
    if (!item.pattern.test(essay)) continue
    const key = item.original.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    upgrades.push({ original: item.original, upgrade: item.upgrade, context: item.context, reason: item.reason })
    if (upgrades.length >= 4) break
  }
  return upgrades.length ? upgrades : [
    { original: 'general claims', upgrade: 'specific evidence-based arguments', context: '主体段展开观点时', reason: '把笼统判断改成有证据支撑的表达，论证会更像高分作文。' },
    { original: 'solve the problem', upgrade: 'address the underlying issue', context: '原因方案题或社会问题类题目', reason: '表达更正式，也更强调解决深层原因。' },
    { original: 'make people know', upgrade: 'raise public awareness of', context: '讨论教育、环保、健康等公共议题时', reason: '这是更自然的学术写作搭配。' },
  ]
}

function fallbackCollocations(result, input) {
  const fromUpgrades = (result.vocabularyUpgrades || []).slice(0, 2).map((item) => ({
    phrase: cleanText(item.upgrade, { maxLength: 80 }),
    example: `This expression can make the argument more precise: ${cleanText(item.upgrade, { maxLength: 120 })}.`,
    useCase: cleanText(item.context || item.reason, { maxLength: 160 }) || '适合替换原文中较笼统的表达。',
  })).filter((item) => item.phrase)
  const merged = [...fromUpgrades, ...DEFAULT_COLLOCATIONS]
  const seen = new Set()
  return merged.filter((item) => {
    const key = item.phrase.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }).slice(0, input?.taskType === 'Task 1' ? 3 : 4)
}

async function requestDeepSeekJson({ systemPrompt, userPrompt, temperature, maxTokens }) {
  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey || apiKey.includes('your_')) {
    const error = new Error('DEEPSEEK_API_KEY 尚未配置。请在 .env 中填写后再试。')
    error.status = 500
    throw error
  }

  const apiBase = process.env.DEEPSEEK_API_BASE || 'https://api.deepseek.com'
  const model = resolveDeepSeekModel()
  let response
  try {
    response = await fetch(`${apiBase.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        stream: false,
        temperature,
        max_tokens: maxTokens,
        response_format: { type: 'json_object' },
        // V4 thinking is on by default and can consume the entire max_tokens budget,
        // leaving message.content empty. Structured JSON reports need the final answer.
        thinking: { type: process.env.DEEPSEEK_THINKING === 'enabled' ? 'enabled' : 'disabled' },
      }),
      signal: AbortSignal.timeout(DEEPSEEK_TIMEOUT_MS),
    })
  } catch (error) {
    const message = error?.name === 'TimeoutError' || error?.name === 'AbortError'
      ? '大模型请求超时，请稍后重试。'
      : `无法连接大模型服务：${error?.cause?.message || error?.message || 'fetch failed'}`
    console.error('[writing-review] DeepSeek request failed:', message)
    const wrapped = new Error(message)
    wrapped.status = error?.name === 'TimeoutError' || error?.name === 'AbortError' ? 504 : 502
    throw wrapped
  }

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = payload?.error?.message || `DeepSeek 请求失败：HTTP ${response.status}`
    console.error('[writing-review] DeepSeek HTTP error:', message)
    const error = new Error(message)
    error.status = response.status
    throw error
  }

  const content = payload?.choices?.[0]?.message?.content
  if (!content) {
    const finishReason = payload?.choices?.[0]?.finish_reason
    const reasoningTokens = payload?.usage?.completion_tokens_details?.reasoning_tokens
    console.error('[writing-review] empty content', { finishReason, reasoningTokens, usage: payload?.usage })
    throw new Error('模型未返回批改内容。')
  }
  return parseModelJson(content)
}

async function reviewWriting(input) {
  const requestScore = () => requestDeepSeekJson({
    systemPrompt: SCORING_SYSTEM_PROMPT,
    userPrompt: buildScoringPrompt(input),
    temperature: 0,
    maxTokens: Math.min(DEEPSEEK_MAX_TOKENS, DEEPSEEK_SCORING_MAX_TOKENS),
  })
  let rawScore
  try {
    rawScore = await requestScore()
  } catch (error) {
    console.error('[writing-review] retrying scoring call:', error?.message || error)
    rawScore = await requestScore()
  }
  let lockedScore
  try {
    lockedScore = normalizeScoringResult(rawScore, input)
  } catch (error) {
    rawScore = await requestDeepSeekJson({
      systemPrompt: SCORING_SYSTEM_PROMPT,
      userPrompt: `${buildScoringPrompt(input)}\n上一次返回结构不合格：${error.message}\n请重新返回完整、合法的评分 JSON。不得省略四项标准。\n上一次结果：${JSON.stringify(rawScore)}`,
      temperature: 0,
      maxTokens: Math.min(DEEPSEEK_MAX_TOKENS, DEEPSEEK_SCORING_MAX_TOKENS),
    })
    lockedScore = normalizeScoringResult(rawScore, input)
  }
  let rawReport
  try {
    rawReport = await requestDeepSeekJson({
      systemPrompt: REPORT_SYSTEM_PROMPT,
      userPrompt: buildReportPrompt(input, lockedScore),
      temperature: 0.1,
      maxTokens: DEEPSEEK_MAX_TOKENS,
    })
  } catch (error) {
    console.error('[writing-review] report generation failed after scoring:', error?.message || error)
    return {
      fallback: true,
      annotations: [], vocabularyUpgrades: [], collocations: [], improvementPlan: [],
      recommendations: ['详细报告生成失败，可稍后重试完整批改。本次不扣积分。'],
      polishedEssay: '',
      taskPromptUsed: lockedScore.taskPromptUsed || input.prompt,
      summary: lockedScore.summary,
      overallBand: lockedScore.overallBand,
      criteria: lockedScore.criteria,
      scoringConfidence: lockedScore.confidence,
      scoreCalibrationOffset: lockedScore.calibrationOffset,
      sentenceStats: analyzeEssayText(input.essay),
      issueStats: issueStatsFromAnnotations([]),
      warnings: [...new Set([...(lockedScore.warnings || []), `评分已完成，但详细报告生成失败：${error.message}`])],
    }
  }
  const result = normalizeReviewResult(rawReport)
  result.annotations = filterAnnotations(result.annotations, input.essay)
  if (!result.vocabularyUpgrades.length) {
    result.vocabularyUpgrades = fallbackVocabularyUpgrades(result, input.essay)
  }
  if (!result.collocations.length) {
    result.collocations = fallbackCollocations(result, input)
  }
  return {
    ...result,
    summary: result.summary || lockedScore.summary,
    overallBand: lockedScore.overallBand,
    criteria: lockedScore.criteria,
    scoringConfidence: lockedScore.confidence,
    scoreCalibrationOffset: lockedScore.calibrationOffset,
    sentenceStats: analyzeEssayText(input.essay),
    issueStats: issueStatsFromAnnotations(result.annotations),
    taskPromptUsed: lockedScore.taskPromptUsed || input.prompt || '未提供',
    warnings: [...new Set([...(lockedScore.warnings || []), ...(result.warnings || [])])],
    calibrationReference: input.localCalibration || null,
    inputWarnings: input.inputWarnings || [],
    cleanedWordCount: input.wordCount,
  }
}

function verificationKey(email, purpose) {
  return `${purpose}:${email}`
}

function hashVerificationCode(email, purpose, code) {
  return createHash('sha256').update(`${EMAIL_CODE_SECRET}:${purpose}:${email}:${code}`).digest('hex')
}

function verificationPurpose(value) {
  return value === 'reset' ? 'reset' : value === 'register' ? 'register' : ''
}

function verificationEmailHtml(code, purpose) {
  const action = purpose === 'reset' ? '重置登录密码' : '注册 Edutoro 账号'
  return `<!doctype html><html lang="zh-CN"><body style="margin:0;background:#fff9dc;font-family:Arial,'PingFang SC',sans-serif;color:#171717"><div style="max-width:520px;margin:32px auto;background:#fff;padding:32px;border:1px solid #ece3bf"><p style="margin:0;color:#0f8f7c;font-size:13px;font-weight:700">EDUTORO 雅思</p><h1 style="margin:12px 0 8px;font-size:24px">邮箱验证码</h1><p style="margin:0 0 24px;color:#454545;line-height:1.7">你正在${action}，验证码为：</p><div style="background:#fff1a8;padding:18px;text-align:center;font-size:32px;font-weight:800;letter-spacing:8px">${code}</div><p style="margin:24px 0 0;color:#767676;font-size:13px;line-height:1.7">验证码 10 分钟内有效。若不是你本人操作，请忽略这封邮件，不要把验证码告诉他人。</p></div></body></html>`
}

async function sendVerificationEmail(email, code, purpose) {
  if (EMAIL_DEV_MODE && process.env.NODE_ENV !== 'production') {
    console.log(`[auth] ${purpose} verification code for ${email}: ${code}`)
    return
  }
  if (!RESEND_API_KEY || !EMAIL_FROM) {
    const error = new Error('邮件服务尚未配置，请联系管理员。')
    error.status = 503
    throw error
  }
  const action = purpose === 'reset' ? '重置密码' : '注册账号'
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': randomUUID(),
      'User-Agent': 'Edutoro/1.0',
    },
    body: JSON.stringify({
      from: EMAIL_FROM,
      to: [email],
      subject: `Edutoro ${action}验证码`,
      html: verificationEmailHtml(code, purpose),
    }),
  })
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    const error = new Error(payload?.message || payload?.error || '验证码邮件发送失败，请稍后重试。')
    error.status = response.status >= 500 ? 502 : 400
    throw error
  }
}

async function handleSendVerificationCode(req, res) {
  const body = await readBody(req, { maxBytes: 10_000, tooLargeMessage: '请求内容过长。' })
  const rawInput = JSON.parse(body || '{}')
  const email = normalizeEmail(rawInput.email)
  const purpose = verificationPurpose(rawInput.purpose)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !purpose) {
    sendJson(res, 400, { error: '请输入有效邮箱并选择验证码用途。' })
    return
  }
  if (!allowRate(`email-code:${email}`, 1, 60_000) || !allowRate(`email-code-hour:${email}`, 5, 60 * 60 * 1000)) {
    sendJson(res, 429, { error: '验证码发送过于频繁，请稍后再试。' })
    return
  }

  const store = readUserStore()
  const exists = store.users.some((user) => user.email === email)
  if (purpose === 'register' && exists) {
    sendJson(res, 409, {
      code: 'USER_EXISTS',
      error: '该邮箱已经注册，请直接登录。',
      action: 'login',
    })
    return
  }
  if (purpose === 'reset' && !exists) {
    sendJson(res, 404, {
      code: 'USER_NOT_FOUND',
      error: '该邮箱尚未注册，无法重置密码。',
      action: 'register',
    })
    return
  }

  const code = /^\d{6}$/.test(EMAIL_FIXED_VERIFICATION_CODE)
    ? EMAIL_FIXED_VERIFICATION_CODE
    : String(randomInt(100000, 1000000))
  const key = verificationKey(email, purpose)
  verificationCodes.set(key, { hash: hashVerificationCode(email, purpose, code), expiresAt: Date.now() + EMAIL_CODE_TTL_MS, attempts: 0 })
  try {
    await sendVerificationEmail(email, code, purpose)
  } catch (error) {
    verificationCodes.delete(key)
    throw error
  }
  sendJson(res, 200, { message: '验证码已发送，10 分钟内有效。', ...(EMAIL_DEV_MODE && process.env.NODE_ENV !== 'production' ? { devCode: code } : {}) })
}

function consumeVerificationCode(email, purpose, code) {
  const key = verificationKey(email, purpose)
  const record = verificationCodes.get(key)
  if (!record || Date.now() > record.expiresAt) {
    verificationCodes.delete(key)
    return { ok: false, error: '验证码已过期，请重新获取。' }
  }
  if (record.attempts >= 5) {
    verificationCodes.delete(key)
    return { ok: false, error: '验证码错误次数过多，请重新获取。' }
  }
  record.attempts += 1
  const actual = Buffer.from(record.hash, 'hex')
  const expected = Buffer.from(hashVerificationCode(email, purpose, String(code || '').trim()), 'hex')
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return { ok: false, error: '验证码不正确。' }
  verificationCodes.delete(key)
  return { ok: true }
}

async function handleRegister(req, res) {
  const body = await readBody(req, { maxBytes: 20_000, tooLargeMessage: '注册信息过长，请检查后重试。' })
  const rawInput = JSON.parse(body)
  const email = normalizeEmail(rawInput.email)
  const password = String(rawInput.password || '')
  const displayName = sanitizeDisplayName(rawInput.displayName || email.split('@')[0])

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    sendJson(res, 400, { error: '请输入有效邮箱。' })
    return
  }
  if (password.length < 8) {
    sendJson(res, 400, { error: '密码至少需要 8 位。' })
    return
  }

  const store = readUserStore()
  if (store.users.some((user) => user.email === email)) {
    sendJson(res, 409, {
      code: 'USER_EXISTS',
      error: '该邮箱已经注册，请直接登录。',
      action: 'login',
    })
    return
  }
  const verification = consumeVerificationCode(email, 'register', rawInput.verificationCode)
  if (!verification.ok) { sendJson(res, 400, {error:verification.error}); return }
  const hashed = hashPassword(password)
  const user = {
    id: randomUUID(),
    email,
    displayName,
    passwordHash: hashed.hash,
    passwordSalt: hashed.salt,
    writingCredits: FREE_WRITING_CREDITS,
    createdAt: new Date().toISOString(),
  }
  store.users.push(user)
  const token = createSession(user.id, store)
  writeUserStore(store)
  sendJson(res, 201, {
    token,
    user: publicUser(user),
    promotion: `新用户已领取 ${FREE_WRITING_CREDITS} 积分内测体验额度。`,
  })
}

async function handleResetPassword(req, res) {
  const body = await readBody(req, { maxBytes: 20_000, tooLargeMessage: '重置密码信息过长，请检查后重试。' })
  const rawInput = JSON.parse(body || '{}')
  const email = normalizeEmail(rawInput.email)
  const password = String(rawInput.password || '')
  const verificationCode = String(rawInput.verificationCode || '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    sendJson(res, 400, { error: '请输入有效邮箱。' })
    return
  }
  if (password.length < 8) {
    sendJson(res, 400, { error: '新密码至少需要 8 位。' })
    return
  }
  const store = readUserStore()
  const user = store.users.find((item) => item.email === email)
  if (!user) {
    sendJson(res, 404, {
      code: 'USER_NOT_FOUND',
      error: '该邮箱尚未注册，无法重置密码。',
      action: 'register',
    })
    return
  }
  const verification = consumeVerificationCode(email, 'reset', verificationCode)
  if (!verification.ok) {
    sendJson(res, 400, { error: verification.error })
    return
  }
  const hashed = hashPassword(password)
  user.passwordHash = hashed.hash
  user.passwordSalt = hashed.salt
  user.passwordUpdatedAt = new Date().toISOString()
  store.sessions = store.sessions.filter((session) => session.userId !== user.id)
  writeUserStore(store)
  sendJson(res, 200, { message: '密码已修改，请使用新密码登录。' })
}

async function handleLogin(req, res) {
  const body = await readBody(req, { maxBytes: 20_000, tooLargeMessage: '登录信息过长，请检查后重试。' })
  const rawInput = JSON.parse(body)
  const email = normalizeEmail(rawInput.email)
  const password = String(rawInput.password || '')
  const store = readUserStore()
  const user = store.users.find((item) => item.email === email)
  if (!user || !user.passwordHash || !user.passwordSalt || !verifyPassword(password, user.passwordHash, user.passwordSalt)) {
    sendJson(res, 401, { error: '邮箱或密码不正确。' })
    return
  }
  const token = createSession(user.id, store)
  user.lastLoginAt = new Date().toISOString()
  writeUserStore(store)
  sendJson(res, 200, { token, user: publicUser(user) })
}

function handleSession(req, res) {
  const match = findUserByToken(extractTokenFromRequest(req))
  if (!match) {
    sendJson(res, 401, { error: '登录状态已失效，请重新登录。' })
    return
  }
  sendJson(res, 200, { user: publicUser(match.user) })
}

function recordingIdFromRequest(req) {
  return cleanText(decodeURIComponent(requestPath(req).split('/').pop() || ''), { maxLength: 80 })
}

function recordingFilePath(fileName) {
  const safeFileName = cleanText(fileName, { maxLength: 160 }).replace(/[^A-Za-z0-9._-]+/g, '')
  return resolve(RECORDINGS_DIR, safeFileName)
}

function handleListRecordings(req, res) {
  const token = extractTokenFromRequest(req)
  const matched = findUserByToken(token)
  if (!matched) {
    sendJson(res, 401, { error: '请先登录后再查看录音。' })
    return
  }
  const recordings = readRecordingIndex()
    .filter((item) => item.userId === matched.user.id)
    .map((item) => publicRecordingItem(item, token))
  sendJson(res, 200, { recordings })
}

function handlePlayRecording(req, res) {
  const matched = requireUser(req)
  const id = recordingIdFromRequest(req)
  const item = readRecordingIndex().find((entry) => entry.id === id && entry.userId === matched.user.id)
  if (!item) {
    sendJson(res, 404, { error: '录音不存在。' })
    return
  }
  const filePath = recordingFilePath(item.fileName)
  if (!existsSync(filePath)) {
    sendJson(res, 404, { error: '录音文件不存在。' })
    return
  }
  const payload = readFileSync(filePath)
  const origin = allowedOrigin(req)
  const headers = {
    'Content-Type': item.mimeType || 'audio/webm',
    'Content-Length': payload.length,
    'Cache-Control': 'private, max-age=3600',
    Vary: 'Origin',
  }
  if (origin) headers['Access-Control-Allow-Origin'] = origin
  res.writeHead(200, headers)
  res.end(payload)
}

async function handleCreateRecording(req, res) {
  const body = await readBody(req, {
    maxBytes: 20_000_000,
    tooLargeMessage: '录音请求过大，单条录音请控制在 12 MB 内。',
  })
  const rawInput = JSON.parse(body || '{}')
  const matched = requireUser(req, rawInput)
  if (!allowRate(`speaking-recording:${matched.user.id}`, 60, 10 * 60 * 1000)) {
    sendJson(res, 429, { error: '录音保存过于频繁，请稍后再试。' })
    return
  }
  const base64 = String(rawInput.audioBase64 || '').replace(/\s+/g, '')
  if (!base64 || base64.length > 16_000_000) {
    sendJson(res, 413, { error: '单条录音不能超过 12 MB。' })
    return
  }
  const buffer = Buffer.from(base64, 'base64')
  if (!buffer.length || buffer.length > 12_000_000) {
    sendJson(res, 413, { error: '单条录音不能超过 12 MB。' })
    return
  }
  const id = randomUUID().replaceAll('-', '')
  const mimeType = safeRecordingMime(rawInput.mimeType)
  const item = {
    id,
    userId: matched.user.id,
    topicId: cleanText(rawInput.topicId, { maxLength: 120 }),
    question: cleanText(rawInput.question, { maxLength: 1000 }),
    topicTitle: cleanText(rawInput.topicTitle, { maxLength: 120 }),
    questionNumber: Number.isInteger(rawInput.questionNumber) && rawInput.questionNumber > 0 && rawInput.questionNumber <= 10000 ? rawInput.questionNumber : undefined,
    part: [1, 2, 3].includes(Number(rawInput.part)) ? Number(rawInput.part) : 1,
    mimeType,
    fileName: `${id}.${recordingExtension(mimeType)}`,
    createdAt: new Date().toISOString(),
    sizeBytes: buffer.length,
  }
  ensureRecordingStore()
  const recordingLimitBytes = 10_000_000_000
  const usedRecordingBytes = readdirSync(RECORDINGS_DIR).reduce((total, name) => {
    const info = statSync(resolve(RECORDINGS_DIR, name))
    return total + (info.isFile() ? info.size : 0)
  }, 0)
  if (usedRecordingBytes + buffer.length > recordingLimitBytes) {
    sendJson(res, 507, { error: '录音库空间已满，请先下载到本地，或删除旧录音后重试。' })
    return
  }
  writeFileSync(resolve(RECORDINGS_DIR, item.fileName), buffer)
  writeRecordingIndex([item, ...readRecordingIndex()])
  sendJson(res, 201, { recording: publicRecordingItem(item, extractTokenFromRequest(req, rawInput)) })
}

function handleDeleteRecording(req, res) {
  const matched = requireUser(req)
  const id = recordingIdFromRequest(req)
  const items = readRecordingIndex()
  const target = items.find((item) => item.id === id && item.userId === matched.user.id)
  if (!target) {
    sendJson(res, 404, { error: '录音不存在。' })
    return
  }
  const filePath = recordingFilePath(target.fileName)
  if (existsSync(filePath)) unlinkSync(filePath)
  writeRecordingIndex(items.filter((item) => item.id !== id))
  sendJson(res, 200, { ok: true })
}

function extractWritingDocument(data) {
  return new Promise((resolveText, reject) => {
    const child = spawn(process.env.PYTHON_BIN || 'python3', [fileURLToPath(new URL('./writing-documents.py', import.meta.url))], { stdio: ['pipe', 'pipe', 'ignore'] })
    let output = ''
    const timer = setTimeout(() => { child.kill(); reject(new Error('Word 提取超时，请精简文档后重试。')) }, 15_000)
    child.stdout.on('data', (chunk) => {
      output += chunk.toString()
      if (output.length > 200_000) { child.kill(); reject(new Error('文档文字过长。')) }
    })
    child.once('error', () => { clearTimeout(timer); reject(new Error('Word 提取服务暂不可用，请直接粘贴文本。')) })
    child.once('close', () => {
      clearTimeout(timer)
      try {
        const result = JSON.parse(output)
        if (result.error) reject(Object.assign(new Error(result.error), { status: 422 }))
        else resolveText(result)
      } catch { reject(new Error('Word 提取失败，请检查文档或直接粘贴文本。')) }
    })
    child.stdin.on('error', () => {})
    child.stdin.end(data)
  })
}

async function executeWritingJob(input) {
  const { clean, warnings } = validateInput(input)
  const localCalibration = await runLocalCalibrator(clean.prompt, clean.essay)
  const result = await reviewWriting({ ...clean, scoreOffset: WRITING_SCORE_OFFSET, localCalibration, inputWarnings: warnings })
  result.warnings = [...new Set([...warnings, ...(result.warnings || [])])]
  return result
}

function commitWritingJob(job) {
  // Reload after the model calls: never overwrite intervening account changes.
  const store = readUserStore()
  const user = store.users.find((item) => item.id === job.userId)
  if (!user) throw new Error('账号不存在，无法保存报告。')
  const charged = Array.isArray(user.chargedWritingJobIds) ? user.chargedWritingJobIds : []
  if (!job.result.fallback && !charged.includes(job.id)) {
    const cost = writingCreditsForTask(job.input.taskType)
    if (Number(user.writingCredits || 0) < cost) throw new Error('积分已发生变化，报告待保存，请联系管理员。')
    user.writingCredits = Number(user.writingCredits || 0) - cost
    user.chargedWritingJobIds = [...charged, job.id].slice(-128)
    writeUserStore(store)
  }
  appendWorkspaceHistory(job.userId, {
    id: job.id, createdAt: job.createdAt, taskType: job.input.taskType,
    prompt: job.input.prompt, essay: job.input.essay, chartContext: job.input.chartContext,
    result: job.result,
  })
}

const writingJobs = createWritingJobs({
  directory: resolve(process.cwd(), 'data', 'writing-jobs'),
  execute: executeWritingJob,
  commit: commitWritingJob,
})

function publicWritingJob(job) {
  if (!job) return null
  const payload = { jobId: job.id, status: job.status, input: job.input, error: job.error }
  if (job.status === 'completed') {
    const user = readUserStore().users.find((item) => item.id === job.userId)
    payload.result = {
      ...job.result, user: user ? publicUser(user) : undefined,
      workspace: { history: getWorkspace(job.userId).history },
    }
  }
  return payload
}

const verificationAuth = createVerificationAuth({
  path: resolve(process.cwd(), 'data', 'auth-verification.json'), secret: process.env.AUTH_CODE_SECRET,
  deliver: createCodeDelivery(), readUsers: readUserStore, writeUsers: writeUserStore,
  createSession, publicUser, credits: FREE_WRITING_CREDITS,
})

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && requestPath(req) === '/healthz') {
    sendJson(res, 200, { ok: true, service: 'edutoro-writing-node' })
    return
  }

  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {})
    return
  }

  if (req.method === 'POST' && ['/api/auth/code/send', '/api/auth/code/login'].includes(requestPath(req))) {
    try {
      const origin = req.headers.origin
      const allowed = String(process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean)
      if (origin && !allowed.includes(origin)) { sendJson(res, 403, {error:'请求来源未授权。'}); return }
      const input = JSON.parse(await readBody(req, {maxBytes:4096,tooLargeMessage:'请求内容过长。'}))
      const remote = req.socket?.remoteAddress || 'unknown'
      const ip = ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(remote) ? String(req.headers['x-real-ip'] || remote) : remote
      const payload = requestPath(req).endsWith('/send') ? await verificationAuth.send(input,ip) : verificationAuth.login(input,ip)
      sendJson(res, 200, payload)
    } catch(error) { sendJson(res, error.status || (error instanceof SyntaxError ? 400 : 500), {error:error.status ? error.message : '验证服务暂时不可用，请稍后重试。'}) }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/auth/send-code') {
    try {
      if (!allowRate(`auth-send:${clientIp(req)}`, 12, 10 * 60 * 1000)) {
        sendJson(res, 429, { error: '验证码请求过于频繁，请稍后再试。' })
        return
      }
      await handleSendVerificationCode(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '验证码发送失败，请稍后重试。' })
    }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/auth/register') {
    try {
      if (!allowRate(`auth:${clientIp(req)}`, 30, 10 * 60 * 1000)) {
        sendJson(res, 429, { error: '尝试过于频繁，请稍后再试。' })
        return
      }
      await handleRegister(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '注册失败，请稍后重试。' })
    }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/auth/login') {
    try {
      if (!allowRate(`auth:${clientIp(req)}`, 30, 10 * 60 * 1000)) {
        sendJson(res, 429, { error: '尝试过于频繁，请稍后再试。' })
        return
      }
      await handleLogin(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '登录失败，请稍后重试。' })
    }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/auth/reset-password') {
    try {
      if (!allowRate(`auth-reset:${clientIp(req)}`, 12, 10 * 60 * 1000)) {
        sendJson(res, 429, { error: '重置密码尝试过于频繁，请稍后再试。' })
        return
      }
      await handleResetPassword(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '密码重置失败，请稍后重试。' })
    }
    return
  }

  if (req.method === 'GET' && requestPath(req) === '/api/auth/session') {
    try {
      handleSession(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '读取登录状态失败。' })
    }
    return
  }

  if (requestPath(req) === '/api/writing-workspace' && req.method === 'GET') {
    try {
      const matched = requireUser(req)
      sendJson(res, 200, getWorkspace(matched.user.id))
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '读取写作记录失败。' })
    }
    return
  }

  if (requestPath(req) === '/api/writing-workspace' && req.method === 'PUT') {
    try {
      const body = await readBody(req, {
        maxBytes: 1_500_000,
        tooLargeMessage: '写作记录过大，请先清空部分历史后再试。',
      })
      const rawInput = JSON.parse(body || '{}')
      const matched = requireUser(req, rawInput)
      const workspace = saveWorkspace(matched.user.id, rawInput)
      sendJson(res, 200, workspace)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '保存写作记录失败。' })
    }
    return
  }

  if (req.method === 'GET' && requestPath(req) === '/api/speaking-recordings') {
    try {
      handleListRecordings(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '读取录音失败。' })
    }
    return
  }

  if (req.method === 'GET' && requestPath(req).startsWith('/api/speaking-recordings/')) {
    try {
      handlePlayRecording(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '读取录音失败。' })
    }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/speaking-recordings') {
    try {
      await handleCreateRecording(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '录音保存失败。' })
    }
    return
  }

  if (req.method === 'DELETE' && requestPath(req).startsWith('/api/speaking-recordings/')) {
    try {
      handleDeleteRecording(req, res)
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '删除录音失败。' })
    }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/writing/extract-document') {
    try {
      const matched = requireUser(req)
      if (!allowRate(`writing-document:${matched.user.id}`, 10, 10 * 60 * 1000)) {
        sendJson(res, 429, { error: '文件提取过于频繁，请稍后重试。' })
        return
      }
      const input = JSON.parse(await readWritingBody(req, { maxBytes: 7_100_000, tooLargeMessage: 'Word 文件不能超过 5 MB。' }))
      if (!/\.docx$/i.test(String(input.fileName || '')) || !/^[A-Za-z0-9+/]+={0,2}$/.test(String(input.base64 || ''))) {
        sendJson(res, 400, { error: '请上传 .docx 格式的 Word 文档。' })
        return
      }
      const data = Buffer.from(input.base64, 'base64')
      if (data.length > 5 * 1024 * 1024) {
        sendJson(res, 413, { error: 'Word 文件不能超过 5 MB。' })
        return
      }
      sendJson(res, 200, await extractWritingDocument(data))
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '文档提取失败。' })
    }
    return
  }

  if (req.method === 'POST' && requestPath(req) === '/api/task1/extract-chart') {
    try {
      requireUser(req)
      const body = await readWritingBody(req, {
        maxBytes: 16_000_000,
        tooLargeMessage: '图表图片过大，请压缩后重试。',
      })
      const rawInput = JSON.parse(body)
      const matched = requireUser(req, rawInput)
      if (!allowRate(`ocr:${matched.user.id}`, 20, 10 * 60 * 1000)) {
        sendJson(res, 429, { error: '图表识别过于频繁，请稍后再试。' })
        return
      }
      const imageDataUrl = cleanText(rawInput.imageDataUrl, { maxLength: 18_000_000 })
      const prompt = cleanText(rawInput.prompt, { maxLength: 4000 })
      const parsedImage = validateImageDataUrl(imageDataUrl)
      if (!parsedImage) {
        sendJson(res, 400, { error: '请上传 JPG、PNG 或 WebP 图表图片。' })
        return
      }
      const result = await extractTask1Chart(imageDataUrl, prompt)
      sendJson(res, 200, result)
    } catch (error) {
      const timedOut = ['TimeoutError', 'AbortError'].includes(error.name)
      sendJson(res, timedOut ? 504 : error.status || 500, { error: timedOut ? '图表识别超时，请重试或手动填写图表信息。' : error.message || '图表识别失败，请稍后重试。' })
    }
    return
  }

  if (req.method === 'GET' && requestPath(req).startsWith('/api/writing-review-jobs/')) {
    try {
      const matched = requireUser(req)
      const id = requestPath(req).split('/').pop()
      const job = id === 'active' ? writingJobs.pending(matched.user.id) : writingJobs.get(matched.user.id, id)
      if (!job && id !== 'active') {
        sendJson(res, 404, { error: '批改任务不存在或不属于当前账号。' })
      } else {
        sendJson(res, 200, { job: publicWritingJob(job) })
      }
    } catch (error) {
      sendJson(res, error.status || 500, { error: error.message || '读取批改进度失败。' })
    }
    return
  }

  if (req.method !== 'POST' || requestPath(req) !== '/api/writing-review') {
    sendJson(res, 404, { error: 'Not found' })
    return
  }
  try {
    const rawInput = JSON.parse(await readWritingBody(req))
    const matched = requireUser(req, rawInput)
    const { errors, clean } = validateInput(rawInput)
    if (clean.prompt.length < 20) errors.push('请提供完整题目。')
    if (clean.taskType === 'Task 1' && clean.chartContext.length < 40) errors.push('请提供完整图表信息。')
    if (errors.length) {
      sendJson(res, 400, { error: errors.join('；') })
      return
    }
    if (!allowRate(`review:${matched.user.id}`, 15, 10 * 60 * 1000)) {
      sendJson(res, 429, { error: '批改过于频繁，请稍后再试。' })
      return
    }
    // Existing identical work is reusable even if its successful charge reduced the balance.
    let job = writingJobs.pending(matched.user.id) || writingJobs.reusable(matched.user.id, clean)
    if (!job && Number(matched.user.writingCredits || 0) < writingCreditsForTask(clean.taskType)) {
      sendJson(res, 402, { error: '当前积分不足，请获取积分后重试。', user: publicUser(matched.user) })
      return
    }
    job = writingJobs.submit(matched.user.id, clean)
    if (rawInput.async === true) {
      sendJson(res, 202, { job: publicWritingJob(job) })
      return
    }
    // Keep the old response shape for clients that have not yet been updated.
    while (['queued', 'running', 'committing'].includes(job.status)) {
      await new Promise((done) => setTimeout(done, 1000))
      job = writingJobs.get(matched.user.id, job.id)
    }
    if (job.status === 'failed') throw Object.assign(new Error(job.error), { status: job.errorStatus || 502 })
    sendJson(res, 200, publicWritingJob(job).result)
  } catch (error) {
    sendJson(res, error.status || 500, { error: error.message || '批改失败，请稍后重试。' })
  }
})

server.listen(PORT, HOST, () => {
  console.log(`DeepSeek writing review API running at http://${HOST}:${server.address().port}`)
})
