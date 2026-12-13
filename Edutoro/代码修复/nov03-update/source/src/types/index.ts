export interface SpeakingQuestion {
  id: string
  questionEn: string
  questionZh: string
  modelAnswerEn: string
  part?: 1 | 2 | 3
  season?: string
  region?: 'mainland' | 'international'
  sourceStatus?: 'new' | 'retained' | 'evergreen'
  sourceTitle?: string
  sourcePage?: number
  cueCardTitle?: string
  updatedAt?: string
}

export interface SpeakingTopic {
  id: string
  num: number
  titleEn: string
  titleZh: string
  questionCount: number
  icon: string
  questions: SpeakingQuestion[]
  updatedAt?: string
  newQuestionCount?: number
}

export interface ExamRecall {
  id: string
  date: string
  city: string
  venue: string
  subject: 'listening' | 'reading' | 'writing' | 'speaking' | 'reading' | 'listening' | 'exam'
  content: string
  examMode?: 'computer' | 'paper'
  difficulty?: string
  source?: string
  sourceId?: string
  sourceUrl?: string
  publishedAt?: string
  images?: Array<{ label: string; url: string }>
}

export interface TeacherSubjectProfile {
  subject: 'writing' | 'speaking' | 'reading' | 'listening'
  title: string
  focus: string
  price: string
  sortOrder: number
  stats: string[]
  aboutTeacher: string
  aboutLesson: string
  teachingFeatures: string[]
  trainingFocus?: Array<{
    label: string
    body: string
  }>
  suitableStudents: string[]
  trialNote: string
  courseNote: string
  extraGift?: string[]
  caseHighlight: string
}

export interface Teacher {
  id: string
  name: string
  title: string
  image: string
  subjects: Array<'writing' | 'speaking' | 'reading' | 'listening'>
  subjectProfiles?: TeacherSubjectProfile[]
  focus: string
  price: string
  avatarTone: string
  strongestFeature: string
  experience: string
  style: string[]
  bio: string
  highlights: string[]
  serviceTags: string[]
  detailCards: Array<{
    title: string
    body: string
  }>
  caseStudy: {
    student: string
    result: string
    detail: string
    quote: string
  }
  feedbacks: Array<{
    student: string
    tag: string
    text: string
  }>
}

export type SpeakingView = 'list' | 'topic' | 'practice'
