import type { SpeakingQuestion, SpeakingTopic } from '../../types'

interface Prompt { id: string; title: string; question: string; zh: string; part?: number; sourceStatus?: string; season?: string }

export function groupHighFrequencyTopics(prompts: Prompt[], topics: SpeakingTopic[]): SpeakingTopic[] {
  const groups = new Map<string, SpeakingTopic>()
  const lookup = new Map<string, { topic: SpeakingTopic; question: SpeakingQuestion }>()
  for (const topic of topics) for (const question of topic.questions) lookup.set(question.id, { topic, question })
  const originalTopics: Record<string, string> = { 'hf-1': 'work-or-studies', 'hf-2': 'hometown', 'hf-3': 'computers-tablets', 'hf-4': 'life-stages', 'hf-5': 'travelling', 'hf-6': 'dream-and-ambition' }
  for (const prompt of prompts) {
    const found = lookup.get(prompt.id.replace(/^hf-202609-/, ''))
    const topic = found?.topic ?? topics.find((t) => t.id === originalTopics[prompt.id])
    if (!topic) throw new Error(`Missing high frequency topic: ${prompt.id}`)
    const id = 'hf-group-' + topic.id
    let group = groups.get(id)
    if (!group) { group = { ...topic, id, questions: [], questionCount: 0, newQuestionCount: 0 }; groups.set(id, group) }
    const question: SpeakingQuestion = found ? { ...found.question, updatedAt: '2026-10-20' } : { id: prompt.id, questionEn: prompt.question, questionZh: prompt.zh, modelAnswerEn: '', part: prompt.part === 2 || /^Describe\b/i.test(prompt.question) ? 2 : 1 }
    group.questions.push(question)
    if (found) group.newQuestionCount = (group.newQuestionCount ?? 0) + 1
    group.questionCount = group.questions.length
  }
  for (const group of groups.values()) group.questions.sort((a, b) => (a.part ?? 1) - (b.part ?? 1) || Number(Boolean(b.updatedAt)) - Number(Boolean(a.updatedAt)))
  return [...groups.values()]
}
