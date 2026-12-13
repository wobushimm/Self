const BAND_KEYS = {
  'Task 1': ['taskAchievement', 'coherenceCohesion', 'lexicalResource', 'grammar'],
  'Task 2': ['taskResponse', 'coherenceCohesion', 'lexicalResource', 'grammar'],
}

export const SCORING_SYSTEM_PROMPT = `
你是严格、稳定的 IELTS Academic Writing 评分员。你的唯一工作是评分，不负责润色、鼓励或生成范文。

判分原则：
- 四项标准必须相互独立判断。先找原文证据，再决定分数。
- 必须在相邻档位之间做比较：说明达到当前档的证据，以及尚未达到上一档的关键原因。
- 不因少量高级词抬高分数，也不因少量表层错误过度降分。
- 不把“少于建议字数”机械换算成固定扣分；只根据它对任务完成度和论证展开造成的实际影响评分。
- Task 1 使用 Task Achievement；Task 2 使用 Task Response。其余三项为 Coherence and Cohesion、Lexical Resource、Grammatical Range and Accuracy。
- 四项小分只能从 0、1、2……9 中选择，必须是整数，绝对不能给 .5。
- 不要给总体分。总体分由服务器计算四项整数小分的平均值，再归入最接近的 0.5 分档。
- 只返回 JSON，不返回 Markdown。

档位边界（用于相邻档比较）：
- Band 8：任务覆盖充分、立场或概述清楚且展开有力；信息组织自然；词汇广且准确；句式灵活，大多数句子无误，错误极少且不影响表达。
- Band 7：回应完整、主要观点有支持，但展开或精确度偶有不足；逻辑清楚；词汇与复杂句式有一定灵活性；存在一些错误但不妨碍交流。
- Band 6：回应了主要部分，但部分论点展开不足、失衡或不够准确；整体组织可辨；词汇够用但搭配和用词错误较明显；能混合使用简单和复杂句，但错误较多。
- Band 5：任务只得到部分回应，观点发展有限或可能偏离；组织和衔接不稳定；词汇范围有限且错误明显；复杂句尝试有限，语法错误可能造成阅读困难。
- Band 4：任务回应很有限或明显偏题；信息组织薄弱；词汇和句型受限；错误频繁并经常妨碍理解。

真实性要求：每项至少引用一段可在学生原文中找到的短证据。无法从原文支持的判断不要写入结果。
`

export function buildScoringPrompt(input) {
  const taskCriterion = input.taskType === 'Task 1' ? 'taskAchievement' : 'taskResponse'
  const chartText = input.taskType === 'Task 1' && input.chartContext
    ? `\n经用户确认的图表事实：\n${input.chartContext}\n`
    : ''
  return `
请对下面的 IELTS ${input.taskType} 作文评分。

题目：
${input.prompt || '未提供'}

学生原文：
${input.essay}

服务器文本统计：
${JSON.stringify(analyzeEssayText(input.essay), null, 2)}
${chartText}

返回一个 JSON 对象，字段要求如下：
- summary: 一句中文总体判断，不出现总体分。
- taskPromptUsed: 用于评分的题目；题目缺失时写“未提供”。
- confidence: 0 到 1 的数字。
- warnings: 字符串数组。
- criteria: 对象，必须且只能包含 ${taskCriterion}、coherenceCohesion、lexicalResource、grammar 四项。
- 每个 criteria 项必须包含 band（0-9 的整数）、comment（中文）、evidence（原文短引文数组）、upperBandGap（未达到上一档的关键原因）。

再次确认：不要输出 overallBand、sentenceStats、issueStats、annotations、范文或建议。
`
}

export function countEnglishWords(value) {
  return (String(value || '').match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || []).length
}

export function analyzeEssayText(value) {
  const text = String(value || '').trim()
  const words = countEnglishWords(text)
  const sentences = text
    ? text.split(/[.!?]+/).filter((item) => item.trim().length > 8).length
    : 0
  const paragraphs = text
    ? text.split(/\n+/).filter((item) => item.trim()).length
    : 0
  return {
    words,
    sentences,
    paragraphs,
    averageSentenceLength: sentences ? Number((words / sentences).toFixed(1)) : 0,
  }
}

export function roundHalf(value, lower = 0, upper = 9) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return null
  return Math.min(upper, Math.max(lower, Math.round(numeric * 2) / 2))
}

export function roundInteger(value, lower = 0, upper = 9) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return null
  return Math.min(upper, Math.max(lower, Math.round(numeric)))
}

function exactEvidence(evidence, essay) {
  if (!Array.isArray(evidence)) return []
  return evidence
    .map((item) => String(item || '').trim())
    .filter((item) => item && essay.includes(item))
    .slice(0, 3)
}

export function normalizeScoringResult(raw, input) {
  const keys = BAND_KEYS[input.taskType] || BAND_KEYS['Task 2']
  const source = raw && typeof raw === 'object' ? raw : {}
  const calibrationOffset = Number.isFinite(Number(input.scoreOffset)) ? Number(input.scoreOffset) : 0
  const criteria = {}
  const aliases = {
    taskResponse: ['taskResponse', 'taskAchievement', 'TR'],
    taskAchievement: ['taskAchievement', 'taskResponse', 'TA'],
    coherenceCohesion: ['coherenceCohesion', 'coherenceAndCohesion', 'CC'],
    lexicalResource: ['lexicalResource', 'LR'],
    grammar: ['grammar', 'grammaticalRangeAccuracy', 'grammaticalRangeAndAccuracy', 'GRA'],
  }
  const aliasPatterns = {
    taskResponse: /taskresponse|^tr$/,
    taskAchievement: /taskachievement|^ta$/,
    coherenceCohesion: /coherence|cohesion|^cc$/,
    lexicalResource: /lexical|^lr$/,
    grammar: /grammar|grammatical|^gra$/,
  }
  for (const key of keys) {
    const item = aliases[key].map((name) => source.criteria?.[name]).find(Boolean)
      || Object.entries(source.criteria || {}).find(([name]) => aliasPatterns[key].test(name.replace(/[^A-Za-z]/g, '').toLowerCase()))?.[1]
    const rawBand = roundInteger(item?.band)
    if (rawBand === null) throw new Error(`评分结果缺少合法的 ${key} 分数。`)
    const band = rawBand
    criteria[key] = {
      band,
      rawBand,
      comment: String(item?.comment || '').trim(),
      evidence: exactEvidence(item?.evidence, input.essay),
      upperBandGap: String(item?.upperBandGap || '').trim(),
    }
  }
  const bands = keys.map((key) => criteria[key].band)
  const overallBand = roundHalf((bands.reduce((sum, band) => sum + band, 0) / bands.length) + calibrationOffset)
  const warnings = Array.isArray(source.warnings)
    ? source.warnings.map((item) => String(item || '').trim()).filter(Boolean)
    : []
  for (const key of keys) {
    if (!criteria[key].evidence.length) warnings.push(`${key} 的评分证据未能在原文中精确定位。`)
  }
  return {
    summary: String(source.summary || '').trim(),
    overallBand,
    taskPromptUsed: String(source.taskPromptUsed || input.prompt || '未提供').trim(),
    confidence: Math.max(0, Math.min(1, Number(source.confidence) || 0)),
    calibrationOffset,
    criteria,
    warnings: [...new Set(warnings)],
  }
}

export function filterAnnotations(annotations, essay) {
  if (!Array.isArray(annotations)) return []
  return annotations.filter((item) => {
    const original = String(item?.original || '').trim()
    return original && essay.includes(original)
  }).slice(0, 10)
}

export function issueStatsFromAnnotations(annotations) {
  const stats = { task: 0, coherence: 0, vocabulary: 0, grammar: 0, style: 0 }
  for (const annotation of annotations || []) {
    const type = String(annotation?.issueType || '')
    if (/Task Response|Task Achievement/i.test(type)) stats.task += 1
    else if (/Coherence/i.test(type)) stats.coherence += 1
    else if (/Vocabulary|Lexical/i.test(type)) stats.vocabulary += 1
    else if (/Grammar/i.test(type)) stats.grammar += 1
    else stats.style += 1
  }
  return stats
}
