from docx import Document
from docx.shared import Cm,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT,WD_CELL_VERTICAL_ALIGNMENT
from pathlib import Path
D=Document();sec=D.sections[0];sec.page_height=Cm(29.7);sec.page_width=Cm(21);sec.top_margin=Cm(1.8);sec.bottom_margin=Cm(1.7);sec.left_margin=Cm(1.9);sec.right_margin=Cm(1.9)
for name,size in [('Normal',10.5),('Title',23),('Subtitle',10),('Heading 1',16),('Heading 2',12)]:
 s=D.styles[name];s.font.name='Arial';s.font.size=Pt(size);s.font.color.rgb=RGBColor(0,0,0);s.element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'),'PingFang SC');s.paragraph_format.space_after=Pt(7);s.paragraph_format.line_spacing=1.15
D.styles['Normal'].paragraph_format.widow_control=True
D.core_properties.title='Edutoro 雅思作文批改优化说明';D.core_properties.author='Edutoro';D.core_properties.subject='Task 1 修复内容 完成状态与验收安排'
def para(t,bold=False):
 p=D.add_paragraph();r=p.add_run(t);r.bold=bold;return p
def h(t):D.add_heading(t,2)
def block(t,s):h(t);para(s)
def page(t):D.add_page_break();D.add_heading(t,1)
def table(headers,rows,widths):
 t=D.add_table(rows=1,cols=len(headers));t.alignment=WD_TABLE_ALIGNMENT.CENTER;t.autofit=False
 for c,w in zip(t.columns,widths):c.width=Cm(w)
 for i,x in enumerate(headers):t.rows[0].cells[i].text=x
 rep=OxmlElement('w:tblHeader');t.rows[0]._tr.get_or_add_trPr().append(rep)
 for row in rows:
  for c,x in zip(t.add_row().cells,row):c.text=x
 for ri,row in enumerate(t.rows):
  trpr=row._tr.get_or_add_trPr();ns=OxmlElement('w:cantSplit');trpr.append(ns)
  for ci,c in enumerate(row.cells):
   c.width=Cm(widths[ci]);c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER;pr=c._tc.get_or_add_tcPr()
   borders=OxmlElement('w:tcBorders')
   for edge in ['top','left','bottom','right']:
    e=OxmlElement('w:'+edge);e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),'D9D9D9');borders.append(e)
   pr.append(borders);m=OxmlElement('w:tcMar')
   for edge in ['top','left','bottom','right']:
    e=OxmlElement('w:'+edge);e.set(qn('w:w'),'100');e.set(qn('w:type'),'dxa');m.append(e)
   pr.append(m)
   sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'DCE6EF' if ri==0 else ('F5F7F9' if ri%2==0 else 'FFFFFF'));pr.append(sh)
   for p in c.paragraphs:
    p.paragraph_format.space_after=Pt(2);p.paragraph_format.line_spacing=1.1
    for r in p.runs:r.font.size=Pt(9.5);r.bold=ri==0
 para('')
footer=sec.footer.paragraphs[0];footer.alignment=WD_ALIGN_PARAGRAPH.RIGHT
r=footer.add_run('Edutoro  作文功能优化说明  |  ');r.font.size=Pt(8)
f=OxmlElement('w:fldSimple');f.set(qn('w:instr'),'PAGE');footer._p.append(f)
D.add_paragraph('Edutoro 雅思作文批改优化说明','Title')
D.add_paragraph('Task 1 优先修复  功能清单与验收状态\n记录日期 2026 年 10 月 15 日','Subtitle')
h('当前结论')
para('代码修复及本机验证已完成，服务器发布与真实模型验收尚未完成。因此，目前不能认定原定目标已全部在线上交付。上传、解压或校验成功，仅代表相应准备步骤完成。',True)
para('本次围绕“提交作文 → 完成批改 → 查看报告 → 从历史记录重新打开”开展，重点处理 Task 1，并纳入手册 W06 整图识别、W05 Word 题目提取和 W02 建议排序。')
h('原定目标完成情况')
table(['原定目标','本次已实现','最终状态'],[
('Task 1 输入与整图识别','题目与图表信息提取、原图预览、人工核对和异常提示','代码完成\n真实识别待验收'),
('批改处理','异步任务、恢复轮询、失败提示与结果持久化','本机通过\n线上待发布'),
('报告查看','TA 评分展示、字段容错、逐句批注及 Word 导出处理','本机通过\n真实报告待验收'),
('历史报告','账号关联、云端保存、刷新后重新打开','本机通过\n生产账号待验收'),
('报告建议顺序','优先修改 → 建议修改 → 可优化，并按类别展示','代码完成\n线上待发布'),
('回归验证','Task 1 与 Task 2 模拟接口及页面流程验证','真实图表 流程图\n地图及 Task 2 待验收')],[3.4,9.3,4.5])
para('状态口径：代码完成表示更新已进入本地修复版本；本机通过表示自动化或模拟页面验证通过；只有发布并完成真实样例验收后，才可标记为线上完成。')

page('一 输入与题目识别优化')
block('W06 整图识别与题目衔接','Task 1 上传整图后，从识别结果中分别取得题目要求和图表信息，填入可编辑区域。保留原图预览，供用户对照标题、单位、标签、关键数值和趋势。批改使用用户确认后的文字信息作为图表依据；本次不将其描述为评分模型直接读取原图。')
block('人工核对与换图处理','提交前要求确认图表信息。重新上传图片时清理旧题目和旧图表内容，避免上一张图的数据混入新任务。恢复历史输入后仍需重新核对；识别失败时可补充图表信息或重新识别。')
block('图片校验与识别超时','前端限制 JPG、PNG、WebP 及 10 MB 文件大小。识别增加超时和错误反馈，前端约 75 秒、后端约 60 秒；显示模型警告及低可信度提示。切换账号后，过期的识别响应不能写入新账号页面。')
block('W05 Word 题目导入','新增 .docx 题目导入，提取后可继续编辑。界面默认最多接受 4000 个字符；服务端限制上传体积 5 MB、正文 XML 8 MB 和提取文本 24000 字符，并拒绝空正文、异常文档及 DTD 或实体声明。')
para('Word 导入针对题目文字，暂不支持旧版 .doc。文档内的图片不会自动转换为可评分的图表数据，需按提示单独上传图表；图片存在时会给出提醒。')
block('作文内容与段落保留','处理输入时保留段落换行，使字数、句数、段落统计和报告中的原文定位保持可读。继续展示提交前检查项及不足提示，帮助用户补充题目、图表依据或正文。')

page('二 批改可靠性与积分处理')
block('异步任务与页面恢复','批改请求先创建任务，再查询任务状态。任务记录写入磁盘，状态区分排队、处理中、保存中、完成和失败。页面刷新或重新进入后可恢复未完成任务查询，避免仅依赖一次长连接。')
block('小内存服务器的并发控制','服务端同时执行一个批改任务，等待队列最多 20 项，每个账号仅允许一个进行中的任务。相同账号在 10 分钟内重复提交相同内容，可复用已完成的完整结果；不复用降级报告，允许用户重新尝试。')
block('评分失败和报告降级','评分调用失败会明确返回失败，不以启发式分数冒充模型评分。若评分成功但详细报告生成失败，保留真实评分并提示报告不完整，允许重试；该降级结果不扣积分。')
block('结果保存与扣分防重','先保存生成结果，再提交账号历史和积分变更。通过任务编号及扣分记录避免重复扣分，提交前重新读取最新账号状态，减少覆盖并发积分调整、会话或账号信息的风险。')
block('服务重启后的恢复','排队任务可继续执行，保存阶段可重试完成提交；运行中被重启打断的任务标记失败，不作为成功结果扣分。此处不承诺从模型生成中断位置继续生成。')
block('接口与账号隔离','任务查询需要登录，并核对任务所属账号。切换账号、退出登录或离开组件时终止旧轮询，清理旧账号作文和图表状态。任务文件不存储登录令牌，缓存报告不嵌套完整账号或工作区响应。')
para('其他接口处理包括：按实际字节限制作文请求体、超限返回明确错误，以及保留旧同步批改请求格式的兼容处理。并发控制是资源使用约束，尚无生产峰值压力测试结论。')

page('三 报告展示与历史记录优化')
block('Task 1 评分字段','Task 1 使用任务完成度 TA 对应内容，区分 Task 2 的任务回应 TR。对模型返回的列表、对象或缺失字段做规范化处理，降低异常字段导致空白页或渲染报错的风险。')
block('W02 修改建议排序','逐句建议按照“优先修改 → 建议修改 → 可优化”排列；在相应级别内按任务、连贯、语法、词汇、表达等类别组织。Word 报告采用一致的优先级顺序，帮助用户先处理影响较大的问题。')
block('逐句定位与报告阅读','保留报告目录、评分拆解、核心诊断、原文批注、语言提升和改写参考的阅读路径。原文中的批注位置与对应修改建议关联，段落换行得到保留。')
block('历史保存与重新打开','报告记录绑定账号和任务编号，并保存题目、正文、结果以及 Task 1 图表文字信息。刷新页面后，可从账号历史重新打开已完成报告；恢复输入时要求重新确认图表。未新增永久保存原始图像的承诺。')
block('云端记录与本地缓存','云端返回空历史时，不再用旧本地缓存回填已清空的记录。本地缓存异常不应阻止报告查看；保存词汇或提分项目时仅提交相关字段，避免顺带覆盖作文历史。')
block('Word 报告下载','处理报告异步生成时的取消和过期结果，避免沿用旧下载地址。导出失败会显示错误并允许重新生成。本机原页面流程已实际下载并检查 Word 文档结构，隔离页面已验证下载链接生成。')
para('词汇本、提分指南仅涉及与作文历史保存冲突有关的兼容修复；没有扩展新的专项训练体系，也没有新增 PDF 导出。')

page('四 验证结果与剩余验收')
h('已经完成的验证')
table(['验证项目','已获得的证据'],[
('自动化测试','此前运行的 22 项 JavaScript 测试及 4 项 Python 测试通过，覆盖评分、任务、客户端、文档解析及模拟接口流程。'),
('类型与构建','TypeScript 检查和本机生产构建通过；独立作文模块构建成功。'),
('页面流程','模拟账号和模型下，Task 1 提交后显示报告，导航积分同步；刷新后可从历史重新打开。此前已验证退出再登录后的历史读取。'),
('范围隔离','静态校验证明原线上 JS 中作文入口以外的原始内容保留；HTML 仅替换脚本引用，标题和原有 CSS 引用不变。新增 265 个 CSS 选择器限定作文区域。'),
('安装与回退','临时目录验证源码安装、重复执行、基线变化拒绝覆盖、网页入口切换和 HTML 精确回退。')],[3.3,13.9])
para('以上本机流程使用模拟账号和模型，不代表真实 OCR 识别准确率、真实评分质量或生产负载已经验收。本文整理期间未重新发布服务器，也未重跑全部功能测试。')
h('完成交付前必须补齐')
table(['待完成事项','验收标准'],[
('服务器部署','只安装白名单作文文件，确认服务管理方式后重启作文 API，再切换作文前端入口；记录备份位置。'),
('真实 Task 1 样例','至少分别验证一份图表题、流程图和地图题；检查整图题目、图表依据、提交、完整报告与历史重新打开。'),
('异常与积分','真实调用失败或超时时有提示；刷新不丢任务；成功按规则扣分；失败、降级及重复查询不重复扣分。'),
('Task 2 回归','真实完成一次提交、批改、报告、历史重开，确认任务回应字段及积分正常。'),
('展示与边界','确认 Word 导入、建议排序和下载可用；线上标题及首页、口语等页面保持原样。')],[3.3,13.9])

page('五 修改边界与发布说明')
h('文件范围')
para('本地修复清单共 11 个作文相关文件，其中更新现有文件 2 个，新增文件 9 个。未修改其他业务源码、站点标题、依赖清单或数据库结构；未清理用户数据。')
table(['类型','相对服务器项目根目录的路径'],[
('更新现有文件','src/sections/WritingReviewSection.tsx\nserver/deepseek-writing-review.mjs'),
('新增前端辅助文件','src/sections/WritingDocumentUpload.tsx\nsrc/sections/writing-review-client.ts\nsrc/sections/writing-feedback.ts'),
('新增后端辅助文件','server/writing-jobs.mjs\nserver/writing-documents.py'),
('新增测试文件','server/writing-jobs.test.mjs\nserver/writing-flow.test.mjs\nserver/writing-client.test.mjs\nserver/writing-documents.test.py')],[3.8,13.4])
h('为什么采用作文隔离更新')
para('服务器源码与线上构建不一致，直接整站构建可能覆盖未包含在当前源码中的线上内容。因此，更新包从已下载的线上构建出发，仅替换作文组件入口，追加独立作文资源，并共用原站 React 和登录上下文。新增样式及动画限定作文用途。')
para('发布时需修改 dist/index.html 的脚本引用，这是让新作文模块生效所需的公共入口调整；其余 HTML 内容及标题保留。新建的主脚本保留原脚本中非作文部分，原 JS 和 CSS 文件不覆盖。此方案仍需线上验收，不能只凭字节校验认定所有运行行为已验证。')
h('更新包和后续步骤')
para('当前包为 edutoro-writing-isolated-20261015.tar.gz。默认安装脚本只做校验；源码安装、后端重启和网页发布分阶段进行。各写入阶段先备份，发现基线变化则停止；支持按该阶段备份回退。此前的整站构建路径不应继续用于此次发布。')
para('截至本文整理，尚未获得新版隔离包服务器校验、后端重启及网页切换完成的输出。最终完成条件是第四节待验收项全部通过，并记录真实样例结果。')
para('维护要求：该包适配当前线上构建。后续应找回匹配的完整源码并合并作文修复，再恢复常规发布；本方案不适合直接套用到其他构建版本。域名访问及备案问题单独处理，不属于本次作文修复完成证据。')
D.save('deliverables/Edutoro作文批改优化说明_20261015.docx')
print('saved')
