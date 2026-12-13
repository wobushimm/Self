export const NAV_ITEMS = [
  { id: 'writing', label: '作文批改' },
  { id: 'speaking', label: '口语练习' },
  { id: 'recalls', label: '考点回忆' },
  { id: 'coaching', label: '课程辅导' },
  { id: 'cases', label: '学员案例' },
] as const

export type PageId = 'hero' | 'coaching' | 'teachers' | 'supervision' | 'writing' | 'speaking' | 'recalls' | 'contact' | 'cases'

export const SUBJECT_LABELS: Record<string, string> = {
  listening: '听力',
  reading: '阅读',
  writing: '写作',
  speaking: '口语',
}

export const SITE = {
  name: 'Edutoro',
  cn: '雅思全站学习平台',
  tagline: '作文智能批改+口语题库练习，让备考更有方向。\n考点回忆+全套雅思资料，让报考更省心。\n1V1课程 + 多对一督学，名师全程陪你备考雅思。',
  description:
    '作文智能批改+口语题库练习，让备考更有方向。\n考点回忆+全套雅思资料，让报考更省心。\n1V1课程 + 多对一督学，名师全程陪你备考雅思。',
  staffName: 'Edutoro 学习顾问',
  staffHint: '告诉我们目标分、考试日期和目前卡点，我们会先帮你判断适合老师还是督学方案。',
  wechatId: 'Cloudtutor_',
}
