from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from pathlib import Path

OUT=Path(__file__).parent / 'Edutoro作文批改成本定价与税费测算.docx'
d=Document()
s=d.sections[0]; s.page_height=Cm(29.7); s.page_width=Cm(21)
s.top_margin=Cm(1.8); s.bottom_margin=Cm(1.7); s.left_margin=Cm(1.8); s.right_margin=Cm(1.8)
for name in ['Normal','Title','Subtitle','Heading 1','Heading 2']:
 st=d.styles[name]; st.font.name='Arial'; st.font.color.rgb=RGBColor(0,0,0)
 st.element.rPr.rFonts.set(qn('w:eastAsia'),'Heiti SC')
 for el in list(st.element.findall('.//'+qn('w:pBdr'))): el.getparent().remove(el)
 st.font.size=Pt(10.5 if name=='Normal' else 22 if name=='Title' else 16 if name=='Heading 1' else 12)
 st.paragraph_format.space_after=Pt(7)
d.styles['Normal'].paragraph_format.line_spacing=1.18
def p(t='',bold=False):
 x=d.add_paragraph(); x.add_run(t).bold=bold; return x
def h(t): d.add_heading(t,1)
def sub(t): d.add_heading(t,2)
def table(headers,rows,widths):
 t=d.add_table(rows=1,cols=len(headers)); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
 for c,w in zip(t.columns,widths): c.width=Cm(w)
 for j,v in enumerate(headers): t.rows[0].cells[j].text=str(v)
 for row in rows:
  cs=t.add_row().cells
  for j,v in enumerate(row): cs[j].text=str(v)
 for i,row in enumerate(t.rows):
  pr=row._tr.get_or_add_trPr(); pr.append(OxmlElement('w:cantSplit'))
  if i==0: pr.append(OxmlElement('w:tblHeader'))
  for j,c in enumerate(row.cells):
   c.width=Cm(widths[j]); c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
   tcpr=c._tc.get_or_add_tcPr()
   sh=OxmlElement('w:shd'); sh.set(qn('w:fill'),'203B57' if i==0 else ('F1F5F8' if i%2 else 'FFFFFF')); tcpr.append(sh)
   borders=OxmlElement('w:tcBorders')
   for side in ['top','left','bottom','right']:
    b=OxmlElement('w:'+side); b.set(qn('w:val'),'single'); b.set(qn('w:sz'),'4'); b.set(qn('w:color'),'D9D9D9'); borders.append(b)
   tcpr.append(borders)
   margins=OxmlElement('w:tcMar')
   for side in ['top','left','bottom','right']:
    v=OxmlElement('w:'+side); v.set(qn('w:w'),'85'); v.set(qn('w:type'),'dxa'); margins.append(v)
   tcpr.append(margins)
   for para in c.paragraphs:
    para.alignment=WD_ALIGN_PARAGRAPH.LEFT if j==0 else WD_ALIGN_PARAGRAPH.CENTER
    para.paragraph_format.space_after=Pt(0); para.paragraph_format.line_spacing=1.05
    for r in para.runs:
     r.font.size=Pt(9); r.bold=i==0
     if i==0:r.font.color.rgb=RGBColor(255,255,255)
 p()
def page(): d.add_page_break()

d.add_paragraph('Edutoro作文批改成本定价与税费测算','Title')
p('测算日期  2026年10月25日    金额单位  人民币元')
p('本报告用于比较作文批改接口成本、积分包售价及经营结余。建议保留19.9元、49.9元、99.9元三档候选价格；按每月100单、下文运营假设和税费准备测算，每单结余约7.23元、26.70元、56.18元。')
p('所有利润均为预算。模型用量、支付费率、服务器账单和税务身份尚需核实；本报告未据此调整网站或部署价格。',True)
h('一 建议积分包')
p('小作文3积分，大作文5积分，一套大小作文8积分。折算单篇售价仅用于比较，不表示另设单篇购买。')
table(['套餐','售价','积分','小作文折算','大作文折算','完整套数'],[
 ['体验包','19.90','40','1.49／篇','2.49／篇','5'],['进阶包','49.90','120','1.25／篇','2.08／篇','15'],['冲刺包','99.90','280','1.07／篇','1.78／篇','35']],[2.5,2.1,1.6,3.2,3.2,2.8])
sub('预算采用的单篇成本')
table(['项目','小作文','大作文'],[['典型保守API预算','0.35','0.40'],['压力情景API预算','0.60','0.70'],['积分消耗','3','5']],[9.4,4,4])
p('小作文预算包含一张题图识别。Word解析与报告导出为本地处理，没有另计模型费。压力情景用于检查价格承受能力，不是实际成本上限。')
sub('需要确认的经营数据')
p('实际API模型与地域、每篇完整调用usage、支付商户费率、服务器及附加资源账单、经营主体及征收方式、同一主体其他业务收入与成本。')

page(); h('二 接口单价与单篇成本')
p('每篇包含DeepSeek评分和详细报告两次调用；小作文上传题图时另调用阿里图表识别。以下按官方公开单价、无缓存折扣和免费额度测算。[1][2]')
table(['模型与计费情形','输入元／百万token','输出元／百万token'],[
 ['DeepSeek Flash 高峰','2.00','8.00'],['DeepSeek Flash 空闲','1.00','4.00'],['DeepSeek V4 Pro 高峰','9.00','27.00'],['DeepSeek V4 Pro 空闲','4.50','13.50'],['qwen3.5-plus 国内低阶梯','0.80','4.80'],['qwen-vl-ocr 国内备选','0.30','0.50']],[8.4,4.5,4.5])
p('DeepSeek高峰为北京时间工作日非节假日9至12时、14至18时。本地默认名为deepseek-chat，当前公开价格页列新模型，不能直接认定线上旧模型适用某一新档。已有部署脚本用qwen3.5-plus识图，备选OCR不等于已替换线上服务。')
sub('完整流程的token预算假设')
table(['作文与调用','输入token','输出token'],[
 ['小作文评分','5,000','2,000'],['小作文详细报告','8,000','4,000'],['小作文图表识别 含图片折算','2,500','1,000'],['大作文评分','5,000','2,000'],['大作文详细报告','9,000','5,000']],[9.4,4,4])
p('输入包含系统规则、题目、作文、图表信息和评分结果，不能仅以学生字数估算。图片token受尺寸影响。未另加思考token，如实际产生应按usage计入且避免重复。')
table(['方案','小作文含图','大作文','小作文加10%','大作文加10%'],[
 ['Flash高峰','0.08080','0.08400','0.08888','0.09240'],['Pro高峰','0.28580','0.31500','0.31438','0.34650']],[4.6,3.2,3.2,3.2,3.2])
p('公式为输入token×输入单价÷100万＋输出token×输出单价÷100万。10%是额外调用与失败消耗准备，不是实测失败率；重试和长报告可增加成本。')

page(); h('三 每单经营结余测算')
p('基准为全站每月100笔付费订单。支付费0.6%、服务器150元／月均为假设；服务器按150÷100分摊，不对三个套餐分别重复计整台费用。客服准备1元、获客预算5元／单。')
p('API按积分全部用于小作文的较高成本折算：40÷3×0.35、120÷3×0.35、280÷3×0.35。采用连续积分预算，实际整数篇数成本略低。')
table(['项目','体验包','进阶包','冲刺包'],[
 ['顾客支付','19.90','49.90','99.90'],['API成本预算','4.67','14.00','32.67'],['支付手续费 0.6%','0.12','0.30','0.60'],['服务器分摊','1.50','1.50','1.50'],['客服准备','1.00','1.00','1.00'],['获客预算','5.00','5.00','5.00'],['增值税及随附项目 基准免税','0','0','0'],['税前结余','7.61','28.10','59.13'],['所得税准备 结余的5%','0.38','1.41','2.96'],['预留税费后结余','7.23','26.70','56.18'],['结余率','36.35%','53.50%','56.23%']],[7.2,3.4,3.4,3.4])
p('5%仅为所得税预算准备，并非法定税率或覆盖上限。正式申报按主体和实际应纳税所得额计算。税务假设及实例见下一页。表内数值四舍五入，计算保留原始精度。')
sub('月订单量对每单结余的影响')
table(['全站月订单','服务器／单','体验包','进阶包','冲刺包'],[
 ['30','5.00','3.91','23.37','52.85'],['100','1.50','7.23','26.70','56.18'],['300','0.50','8.18','27.65','57.13']],[4.6,3.2,3.2,3.2,3.2])
p('上述敏感性表仍按免税基准和5%所得税准备计算，假设无需扩容。未含免费赠送、退款损失、额外短信、域名、CDN、存储和记账费用，也未计业主本人劳动报酬。')

page(); h('四 税费条件与年度示例')
sub('增值税与经营所得税应分开计算')
p('基准假设为符合免税条件的小规模纳税人，合计销售额未达到适用起征点，且没有放弃免税开具专票。2026年至2027年，按月计税起征点10万元、按季30万元；判断时需合计同一主体相关业务收入，不能只看作文积分。[3]')
p('若不再免税且仍适用小规模1%征收，含税收款对应增值税＝收款÷1.01×1%。不能只对超过门槛的部分计税；附加税费按实际增值税及地方减免计算。[3]')
p('个体工商户经营所得按年计算，使用5%至35%超额累进税率；符合条件的年应纳税所得额不超过200万元部分，可享减半优惠至2027年12月31日。公司或核定征收情形不能直接套用下例。[4][5]')
sub('每月100单的个体工商户示例')
p('假设每月体验包30单、进阶包40单、冲刺包30单，持续12个月，无其他经营利润。假设表列成本均实际发生且可扣除，忽略其他扣除和纳税调整，以税前结余作为示例应纳税所得额。')
table(['年度项目','金额'],[
 ['年营业额','67,080.00'],['年税前结余','37,517.52'],['适用税率与速算扣除','10%与1,500元'],['优惠后年个人所得税','1,125.88'],['示例年税后结余','36,391.64'],['示例月均税后结余','3,032.64']],[10.4,7])
p('年个税＝（37,517.52×10%－1,500）×50%＝1,125.88元。此金额用于替换前文5%税费准备，不是再多扣一次。实际业务存在其他收入、成本凭证差异或可用扣除时，应重新计算。')
sub('免费赠送也需要计入预算')
p('若每位注册用户送20积分、全部用于小作文，连续积分折算API预算约2.33元／注册用户。若仅20%转付费，约需11.67元赠送预算／付费客户，可能超过体验包结余。一次性赠送应按新付费客户分摊，不应每次复购重复计入。')

page(); h('五 套餐毛利对照与定价建议')
p('大小作文成套使用时，一套API预算0.75元。以下仅扣API成本，不等同于完整经营利润；与第三页全用于小作文的经营测算口径不同。')
table(['套餐','API成本','扣API后毛利','API毛利率','压力毛利率'],[
 ['体验包','3.75','16.15','81.16%','67.34%'],['进阶包','11.25','38.65','77.45%','60.92%'],['冲刺包','26.25','73.65','73.72%','54.45%']],[3.4,3.2,3.6,3.6,3.6])
p('建议先保留三档候选价格，主推49.9元进阶包。19.9元包供首次购买，99.9元包满足集中练习。人工精批应独立定价，避免包含无限次生成或没有成本边界的人工服务。')
p('正式定价前，分别收集至少50篇大小作文的完整调用用量，合并同一篇的评分、报告、识图及失败重试成本，统计平均值和P90。成本日志记录模型、地域、输入输出、缓存及思考token、重试和扣积分情况，无需保存作文正文。')
sub('参考资料')
sources=[
 ('[1] DeepSeek 模型与价格','https://api-docs.deepseek.com/zh-cn/quick_start/pricing/'),
 ('[2] 阿里云百炼模型调用价格','https://help.aliyun.com/zh/model-studio/model-pricing'),
 ('[3] 税务总局 增值税法施行后优惠政策衔接','https://fgk.chinatax.gov.cn/zcfgk/c102416/c5247434/content.html'),
 ('[4] 小微企业和个体工商户税费优惠公告','https://12366.chinatax.gov.cn/bzds/061/061-5-20.html'),
 ('[5] 中华人民共和国个人所得税法','https://www.chinatax.gov.cn/n810219/n810744/n3752930/n3752974/c3970366/content.html')]
for title,url in sources:
 p(title,True); x=p(url)
 for r in x.runs:r.font.size=Pt(8)
p('资料查询日期  2026年10月25日。具体计费与税务处理以实际合同、供应商账单及适用政策为准。')
d.core_properties.title='Edutoro作文批改成本定价与税费测算'; d.core_properties.author='Edutoro'
for para in d.paragraphs:
 for r in para.runs:
  r.font.name='Heiti SC'; r._element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'),'Heiti SC')
 for el in list(para._p.findall('.//'+qn('w:pBdr'))): el.getparent().remove(el)
for t in d.tables:
 for row in t.rows:
  for c in row.cells:
   for para in c.paragraphs:
    for r in para.runs:
     r.font.name='Heiti SC'; r._element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'),'Heiti SC')
d.save(OUT)
print(OUT)
