import test from 'node:test'
import assert from 'node:assert/strict'

import {
  analyzeEssayText,
  buildScoringPrompt,
  filterAnnotations,
  issueStatsFromAnnotations,
  normalizeScoringResult,
} from './writing-scoring.mjs'

const essay = 'People need reliable evidence. This is the first paragraph.\n\nHowever, one claim is not developed enough. This is the second paragraph.'

test('text statistics are computed from the submitted essay', () => {
  assert.deepEqual(analyzeEssayText(essay), {
    words: 21,
    sentences: 4,
    paragraphs: 2,
    averageSentenceLength: 5.3,
  })
})

test('overall band is derived from the four locked criterion bands', () => {
  const input = { taskType: 'Task 2', prompt: 'Discuss both views.', essay }
  const result = normalizeScoringResult({
    summary: '总体回应基本完整。',
    confidence: 0.8,
    criteria: {
      taskResponse: { band: 6, comment: '展开有限。', evidence: ['one claim is not developed enough'], upperBandGap: '论据不足。' },
      coherenceCohesion: { band: 6, comment: '结构清楚。', evidence: ['This is the second paragraph'], upperBandGap: '衔接略机械。' },
      lexicalResource: { band: 7, comment: '用词较准确。', evidence: ['reliable evidence'], upperBandGap: '灵活性不足。' },
      grammar: { band: 7, comment: '句式可控。', evidence: ['People need reliable evidence'], upperBandGap: '复杂结构有限。' },
    },
  }, input)
  assert.equal(result.overallBand, 6.5)
  assert.deepEqual(result.criteria.taskResponse.evidence, ['one claim is not developed enough'])
})

test('invalid or missing criterion bands fail closed', () => {
  assert.throws(
    () => normalizeScoringResult({ criteria: {} }, { taskType: 'Task 2', essay }),
    /taskResponse/,
  )
})

test('teacher-set calibration offset affects the overall band, not integer criterion bands', () => {
  const input = { taskType: 'Task 2', essay, scoreOffset: 0.5 }
  const criterion = { band: 6, comment: 'ok', evidence: ['reliable evidence'], upperBandGap: 'gap' }
  const result = normalizeScoringResult({
    criteria: {
      taskResponse: criterion,
      coherenceCohesion: criterion,
      lexicalResource: criterion,
      grammar: criterion,
    },
  }, input)
  assert.equal(result.overallBand, 6.5)
  assert.equal(result.criteria.grammar.rawBand, 6)
  assert.equal(result.criteria.grammar.band, 6)
})

test('every criterion band is normalized to the nearest integer band', () => {
  const input = { taskType: 'Task 2', essay }
  const result = normalizeScoringResult({
    criteria: {
      taskResponse: { band: 6.24 },
      coherenceCohesion: { band: 6.26 },
      lexicalResource: { band: '7.5' },
      grammar: { band: 5.74 },
    },
  }, input)
  assert.deepEqual(
    Object.values(result.criteria).map((item) => item.band),
    [6, 6, 8, 6],
  )
})

test('common model aliases are normalized to the public criterion keys', () => {
  const result = normalizeScoringResult({
    criteria: {
      TR: { band: 6 },
      coherenceAndCohesion: { band: 6 },
      LR: { band: 6.5 },
      grammaticalRangeAndAccuracy: { band: 5.5 },
    },
  }, { taskType: 'Task 2', essay })
  assert.equal(result.overallBand, 6.5)
  assert.deepEqual(Object.keys(result.criteria), ['taskResponse', 'coherenceCohesion', 'lexicalResource', 'grammar'])
})

test('annotations must quote the submitted essay exactly', () => {
  const annotations = [
    { original: 'reliable evidence', issueType: 'Vocabulary' },
    { original: 'invented quotation', issueType: 'Grammar' },
  ]
  const filtered = filterAnnotations(annotations, essay)
  assert.equal(filtered.length, 1)
  assert.deepEqual(issueStatsFromAnnotations(filtered), {
    task: 0,
    coherence: 0,
    vocabulary: 1,
    grammar: 0,
    style: 0,
  })
})

test('scoring prompt does not contain the old default-answer anchors', () => {
  const prompt = buildScoringPrompt({ taskType: 'Task 2', prompt: 'Discuss both views.', essay })
  assert.equal(prompt.includes('"overallBand": 6.5'), false)
  assert.equal(prompt.includes('"words": 260'), false)
  assert.equal(prompt.includes('0-9 的整数'), true)
})
