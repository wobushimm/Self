type Feedback = { severity: string; issueType: string }
export function cleanWritingInput(value: string) {
  return value.normalize('NFKC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim()
}
const severityRank: Record<string, number> = { high: 0, medium: 1, low: 2 }
export function feedbackCategory(type: string) {
  if (/task|任务/i.test(type)) return '任务完成情况'
  if (/coherence|cohesion|结构|连贯/i.test(type)) return '结构与连贯'
  if (/grammar|语法/i.test(type)) return '语法'
  if (/vocabulary|lexical|词汇/i.test(type)) return '词汇'
  return '表达'
}
const categoryRank = ['任务完成情况', '结构与连贯', '语法', '词汇', '表达']
export function sortWritingAnnotations<T extends Feedback>(items: T[]) {
  return [...items].sort((a, b) =>
    (severityRank[a.severity] ?? 1) - (severityRank[b.severity] ?? 1)
    || categoryRank.indexOf(feedbackCategory(a.issueType)) - categoryRank.indexOf(feedbackCategory(b.issueType)),
  )
}
