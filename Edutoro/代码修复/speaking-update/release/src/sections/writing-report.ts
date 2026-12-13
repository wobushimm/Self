import { AlignmentType, BorderStyle, Document, Footer, Header, HeadingLevel, HorizontalPositionAlign, HorizontalPositionRelativeFrom, ImageRun, Packer, PageNumber, Paragraph, Table, TableCell, TableRow, TextRun, VerticalPositionAlign, VerticalPositionRelativeFrom, WidthType } from 'docx'
import type { ReviewResult } from './WritingReviewSection'
import { feedbackCategory, sortWritingAnnotations } from './writing-feedback'

const labels: Record<string, string> = { taskResponse: '任务回应', taskAchievement: '任务完成度', coherenceCohesion: '连贯与衔接', lexicalResource: '词汇资源', grammaticalRangeAccuracy: '语法多样性与准确性', task: '任务完成度', coherence: '连贯与衔接', vocabulary: '词汇资源', grammar: '语法多样性与准确性' }
const severity: Record<string, string> = { high: '优先修改', medium: '建议修改', low: '可优化' }
export interface ReportAssets { logo: Uint8Array; watermark: Uint8Array }

async function loadAssets(): Promise<ReportAssets> {
  const response = await fetch('/edutoro-logo-yasi.png')
  if (!response.ok) throw new Error('报告 Logo 加载失败，请重试下载。')
  const canvas = document.createElement('canvas'); canvas.width = 1600; canvas.height = 900
  const context = canvas.getContext('2d')
  if (!context) throw new Error('报告水印生成失败，请重试下载。')
  context.translate(800, 450); context.rotate(-Math.PI / 7); context.textAlign = 'center'; context.textBaseline = 'middle'; context.font = 'bold 240px Arial'; context.fillStyle = '#f2efea'; context.fillText('Edutoro', 0, 0)
  const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error('报告水印生成失败')), 'image/png'))
  return { logo: new Uint8Array(await response.arrayBuffer()), watermark: new Uint8Array(await blob.arrayBuffer()) }
}

export async function buildBrandedWritingReport(prompt: string, _essay: string, result: ReviewResult, suppliedAssets?: ReportAssets) {
  const assets = suppliedAssets ?? await loadAssets()
  const text = (value: string, options: { bold?: boolean; color?: string; size?: number } = {}) => new TextRun({ text: value, ...options })
  const body = (value: string, after = 120) => new Paragraph({ children: [text(value)], spacing: { after, line: 290 } })
  const heading = (value: string, pageBreakBefore = false) => new Paragraph({ text: value, heading: HeadingLevel.HEADING_1, pageBreakBefore, keepNext: true, spacing: { before: 220, after: 160 } })
  const subheading = (value: string) => new Paragraph({ text: value, heading: HeadingLevel.HEADING_2, keepNext: true, spacing: { before: 180, after: 100 } })
  const labelled = (label: string, value: string) => new Paragraph({ children: [text(label + '  ', { bold: true }), text(value)], spacing: { after: 100, line: 290 } })
  const multiline = (value: string) => value.split(/\n\s*\n/).filter(Boolean).map((block) => new Paragraph({ children: block.split('\n').flatMap((line, i) => i ? [new TextRun({ break: 1 }), text(line)] : [text(line)]), spacing: { after: 160, line: 300 } }))
  const header = new Header({ children: [new Paragraph({ spacing: { after: 0 }, children: [
    new ImageRun({ type: 'png', data: assets.logo, transformation: { width: 170, height: 57 } }),
    new ImageRun({ type: 'png', data: assets.watermark, transformation: { width: 630, height: 354 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, align: HorizontalPositionAlign.CENTER }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, align: VerticalPositionAlign.CENTER }, behindDocument: true, allowOverlap: true, layoutInCell: false } }),
  ] })] })
  const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [text('Edutoro 雅思  ·  写作反馈     ', { size: 16, color: '777777' }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '777777' })] })] })
  const stats = result.sentenceStats
  const issues = result.issueStats
  const children: (Paragraph | Table)[] = [
    new Paragraph({ text: 'IELTS 写作批改报告', heading: HeadingLevel.TITLE, spacing: { after: 140 } }),
    new Paragraph({ children: [text('学习反馈与提分建议', { color: '666666', size: 20 })], spacing: { after: 220 } }),
    heading('评分概览'),
    new Paragraph({ children: [text(Number(result.overallBand).toFixed(1), { bold: true, size: 72 }), text('  参考分数  /  Band ' + result.overallBand)], spacing: { after: 180 } }),
    body(result.summary || '暂无总结'),
  ]
  if (stats) children.push(body(`文本统计：${stats.words} words，${stats.sentences} 个句子，${stats.paragraphs} 个段落，平均句长 ${stats.averageSentenceLength} words。`))
  if (issues) children.push(body(`问题分布：任务回应 ${issues.task}，连贯结构 ${issues.coherence}，词汇 ${issues.vocabulary}，语法 ${issues.grammar}，风格 ${issues.style}。`))
  children.push(new Paragraph({ children: [text('AI 结果仅供备考参考，正式成绩以 IELTS 官方评分为准。', { size: 17, color: '666666' })], spacing: { after: 180 } }), heading('写作题目'), ...multiline(prompt || result.taskPromptUsed || '未提供题目'), heading('四项评分', true))
  const border = { style: BorderStyle.SINGLE, size: 4, color: 'D9D9D9' }
  const cell = (value: string, header = false, width = 7800) => new TableCell({ width: { size: width, type: WidthType.DXA }, margins: { top: 120, bottom: 120, left: 140, right: 140 }, borders: { top: border, bottom: border, left: border, right: border }, shading: header ? { fill: 'EDF0F7' } : undefined, children: [new Paragraph({ children: [text(value, { bold: header })], spacing: { after: 0 } })] })
  const criteria = Object.entries(result.criteria || {})
  children.push(new Table({ width: { size: 9400, type: WidthType.DXA }, columnWidths: [7800, 1600], rows: [new TableRow({ tableHeader: true, children: [cell('评分维度', true), cell('参考分数', true, 1600)] }), ...criteria.map(([key, item]) => new TableRow({ children: [cell(labels[key] || key), cell(Number(item.band).toFixed(1), false, 1600)] }))] }))
  for (const [key, item] of criteria) children.push(subheading(labels[key] || key), body(item.comment))
  children.push(heading('原文批注', true))
  for (const [index, item] of sortWritingAnnotations(result.annotations || []).entries()) children.push(subheading(`${index + 1}  ${severity[item.severity] || '建议修改'}  ${feedbackCategory(item.issueType)}`), labelled('原句', item.original), labelled('建议', item.revision), labelled('原因', item.reason))
  children.push(heading('高分词与可积累语料', true))
  for (const item of result.vocabularyUpgrades || []) children.push(subheading(item.original), labelled('替换表达', item.upgrade), labelled('用法说明', item.reason || item.context))
  for (const item of result.collocations || []) children.push(subheading(item.phrase), body(item.example))
  children.push(heading('提分指南', true))
  const plan = result.improvementPlan || (result.recommendations || []).map((detail) => ({ title: detail, priority: 'medium', detail }))
  for (const item of plan) children.push(subheading(`${item.priority === 'high' ? '优先练习' : '进阶练习'}  ${item.title}`), body(item.detail))
  children.push(heading('可复盘改写版本', true), ...multiline(result.polishedEssay || (result.fallback ? '本次未生成改写参考。' : '暂无改写参考。')))
  const font = { ascii: 'Arial', hAnsi: 'Arial', eastAsia: 'Hiragino Sans GB' }
  return Packer.toBlob(new Document({ creator: 'Edutoro', title: 'IELTS 写作批改报告', styles: { default: { document: { run: { font, size: 21, color: '000000' }, paragraph: { spacing: { after: 120, line: 290 } } }, title: { run: { font, size: 46, color: '000000', bold: true } }, heading1: { run: { font, size: 32, color: '000000', bold: true } }, heading2: { run: { font, size: 23, color: '000000', bold: true } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1650, bottom: 1150, left: 1250, right: 1250, header: 560, footer: 560 } } }, headers: { default: header }, footers: { default: footer }, children }] }))
}
