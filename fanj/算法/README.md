# 种子引导的跨平台账号匹配实验

## 运行第一轮实验

在本目录运行以下命令。本机的 Python 3.12 带有 PyTorch 2.9.0，Anaconda 环境有读取真实数据清单所需的 openpyxl 和 pyarrow。

```sh
python3 inspect_inputs.py
/usr/local/bin/python3 experiment.py
PYTHONPATH=.runtime /usr/local/bin/python3 induce_rules.py
/usr/local/bin/python3 experiment.py --rules results/qwen/rules.json --out results/qwen
```

第一条命令检查本地清单。挂载原始数据盘后也会核对硬盘索引和 UIL 核验表，可用 `--archive` 指定其他挂载路径。第二条命令使用人工指定的三类候选规则。第三条命令使用项目内的 Qwen3 0.6B 量化权重和项目内的 llama-cpp-python 推理组件，读取 8 个模拟训练身份的源端快照，从三种可执行规则族中选择有历史支持的规则，保存提示、模型摘要和回答。第四条命令用选中的规则重新训练并评估。候选数可用 `--candidates` 指定 1 到 5，更换配置时请用独立的 `--out` 保存结果。

## 数据与模型

模拟实验使用 180 个虚构身份，训练集和测试集按身份分开，分别有 120 和 60 个。每个身份包括一个种子、四条源平台历史和一个目标账号。生成器模拟名称变化、头像变化和缺失、主题漂移。头像用模拟的 16 位哈希表示。候选池包含一个同源账号及随机抽取的其他身份，默认每组五个。该设置尚未评估候选池里完全没有同源账号的情况。

规则按种子单独验证。每条规则至少命中两条源端历史，且在源历史和训练背景账号构成的验证集合上精确率达到 0.65。共享身份编码器输出 16 维向量，两个平台的环境编码器各输出 6 维向量。训练目标包含特征重建、配对对比学习、规则一致性和 MINE 估计项。配对对比学习依赖模拟数据中的已知配对。MINE 估计器和编码器交替优化，估计值本身不能证明统计独立。

推理时以种子为锚点，计算余弦相似度。存在可检验规则时，至少命中一条才保留候选，综合得分由 80% 的余弦相似度和 20% 的规则命中比例组成。全部规则不可用时只使用余弦。结果文件同时保留被筛掉的候选以便复查。正确候选被筛掉时，该查询的首位命中与倒数排名都记 0。

## 结果文件

各运行目录的 metrics.json 保存配置和对照指标，rankings.json 保存逐种子候选得分、规则与保留标记，model.pt 保存完整方法的网络权重。加载权重时使用 experiment.py 中的 Network 定义。模拟数据可由代码中的固定随机种子重建。当前候选按随机干扰项构造，单次固定划分所得差异只能描述本轮结果。

真实数据阶段需要核对媒体路径、内容归属及弱标签，独立构造数据划分。创作者编号、候选清单配对关系、自报跨平台链接、目录名等关联依据应留在标签或审计侧，避免作为模型识别特征。

## 模拟数据上的硬筛选诊断

手工指定三个规则族的对照运行中，60 次查询共 300 个候选，硬筛选后保留 52 个，其中有 43 个正确候选。硬筛选首位命中 43 次，软规则融合首位命中 42 次，后者保留全部正确候选。单独比较昵称首位命中 44 次。当前结果不足以说明完整方法优于简单基线。阈值和融合权重均为原型设置，未来调整需使用训练集内的验证身份，保留独立测试集。

## 微博与小红书数据入口

`weak_baseline.py` 从「候选账号对.csv」中的相对路径读取平台账号，通过页面昵称和头像差异哈希计算相似度。下方命令用于原始账号包可用时运行。当前只用临时构造的输入验证了读入及评分逻辑，真实文件的字段兼容性和输出要在硬盘挂载后核验。指标表示清单一致率。

```sh
/usr/local/bin/python3 weak_baseline.py --data '/Volumes/Lenovo/fj算法/算法/跨平台账号数据集_200组_20261123'
```

## AutoDL 实验入口

在 AutoDL 实例的数据盘创建项目目录并上传本目录的 Python 脚本、`run_autodl.sh` 和账号对应清单。实例应有 CUDA 版 PyTorch，真实数据审计还需要 Pillow、openpyxl 和 pyarrow。运行 `bash run_autodl.sh` 会记录远程 GPU 环境并用 CUDA 跑模拟实验。每次运行都有独立输出目录。

可以通过 `QWEN_GGUF` 指定实例上的 GGUF 权重绝对路径，并配置 CUDA 版 llama-cpp-python。通过 `DATA_ARCHIVE` 指定实例上两套数据共同的父目录后，脚本还会核对索引与核验表，运行微博和小红书的弱标签基线。基线会单独报告缺失账号记录的组数，排序指标以可读配对为分母。UIL 的训练接入和两套真实数据上的神经网络训练仍待完成。

### AutoDL 上的第二轮实验

远端项目位于 `/root/autodl-tmp/fanj`。使用 PyTorch 镜像自带的 Python。Transformers、openpyxl 和 pyarrow 安装在该项目的 `deps` 目录中。

```sh
cd /root/autodl-tmp/fanj
export PATH="/root/miniconda3/bin:$PATH"
PYTHONPATH=deps python induce_rules.py --repo models/Qwen3-0.6B --out results/qwen_validated
python experiment.py --device cuda --rules results/qwen_validated/rules.json --out results/qwen_validated
python weak_baseline.py --data 'baseline_inputs/跨平台账号数据集_200组_20261123' --out results/real_baselines/weibo_xhs.json
python weak_baseline.py --hard --data 'baseline_inputs/跨平台账号数据集_200组_20261123' --out results/real_baselines/weibo_xhs_hard.json
PYTHONPATH=deps python uil_baseline.py --workbook 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' --out results/real_baselines/uil.json
```

Qwen 分支归纳模拟源端历史中的规则族。两套真实数据基线均使用五候选，指标衡量与各自清单的一致程度。其中微博与小红书使用昵称和头像，UIL 只用两侧显示昵称，从候选池排除表内已记录的其他目标链接。微博与小红书的 `--hard` 运行使用昵称最相似的四个替代候选，被抽中的替代候选仍可能同源。

### 微博 × 小红书真实数据训练第一轮

在 AutoDL 的 `/root/autodl-tmp/fanj` 中运行以下命令。输入为已经上传的微博 × 小红书子集。

```sh
/root/miniconda3/bin/python real_weibo.py \
  --data 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --out results/weibo_training_v1
```

按固定随机种子划分 120 组训练、30 组规则校准及 40 组测试。同一测试查询的所有方法共用一组候选，包含清单所列目标和测试集中昵称最相似的四个其他目标。结果文件包括规则校准统计与排序指标 `metrics.json`、数据行号与候选池 `splits.json`、逐候选排序 `rankings.json` 和模型权重 `model.pt`。权重对应 `Network(feature_count=196)`。

这一轮仅将昵称及头像用于身份特征，以便和相同输入的基线比较。规则原型在弱标签校准集评估。源端历史快照验证、真实数据上的 Qwen 归纳及 UIL 神经模型训练仍待完成。未列入的候选属于对照样本，仍可能同源。40 组测试的结果反映清单一致率。

### UIL 真实数据复验

在 AutoDL 的 `/root/autodl-tmp/fanj` 中运行以下命令。输入是已上传的 UIL 核验表。

```sh
PYTHONPATH=deps /root/miniconda3/bin/python real_uil.py \
  --workbook 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' \
  --out results/uil_training_v1
```

使用状态为「只有线索」的配对，排除人工检查发现不存在或冻结的账号，保留两侧有显示昵称且端点唯一的关系。划分为 2,053 组训练、522 组规则校准和 684 组测试。所有方法共用测试候选池。每组在测试集内选昵称最接近的四个替代候选，排除表内已知的其他链接，再加入清单所列目标。指标衡量与核验表线索的一致程度。

这轮只使用显示昵称。metrics.json 中的 `nickname_avatar_baseline` 是与微博和小红书共用的指标键，UIL 分支没有加载头像，实际计算仅使用昵称。训练和规则校准未使用帖子、互动关系或真实历史快照。训练使用 128 的批大小，共 30 个训练轮次。

### 微博 × 小红书历史字段与发帖时段校准

```sh
/root/miniconda3/bin/python history_audit.py \
  --data 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --splits results/weibo_training_v1/splits.json \
  --out results/history/history_audit.json
```

这步使用已上传的账号归档，每个账号只有一个昵称和头像快照。脚本把可解析的发帖时间转换为 UTC+8，以两段历史的双向最近发帖时刻间距测试时段相似。源平台评估将账号帖子按时间切成前后两半，并用其他微博账号的后半段做背景。跨平台评估使用原有 30 组校准配对，其余未列出的组合用作背景。只有两次校准均达到预设覆盖率和精确率才进入独立测试。精确率受背景样本比例影响，报告同时保存配对和背景的命中率。

### 平台可预测性与 MINE 对照

在 AutoDL 的 `/root/autodl-tmp/fanj` 下运行。脚本读取原有划分和带 MINE 的权重，按上轮配置在原训练组重训无 MINE 对照。平台分类器只用原训练组拟合，在校准组选择正则强度，最终报告测试组的平衡准确率和 AUC。平台类别各占一半，准确率的随机基准为 50%。原始输入对照移除了显式平台标记，环境分支则接收平台条件。按测试账号对配对重采样，区间反映单轮测试样本的不确定性。

```sh
PYTHONPATH=deps /root/miniconda3/bin/python platform_probe.py \
  --dataset weibo --data 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --previous results/weibo_training_v1 --out results/platform_probe/weibo.json

PYTHONPATH=deps /root/miniconda3/bin/python platform_probe.py \
  --dataset uil --data 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' \
  --previous results/uil_training_v1 --out results/platform_probe/uil.json
```

## 真实数据实验结果

下表使用各自固定的五候选测试池。Top-1 和 MRR 都按清单给定的目标计算，衡量与弱标签的一致程度。

| 数据集 | 测试查询 | 输入信号基线 Top-1 / MRR | 指纹 Top-1 / MRR | 指纹加软规则 Top-1 / MRR |
| --- | ---: | ---: | ---: | ---: |
| 微博 × 小红书 | 40 | 97.50% / 0.9800 | 75.00% / 0.8550 | 82.50% / 0.8925 |
| UIL（Foursquare × Twitter） | 684 | 69.30% / 0.7896 | 68.86% / 0.8076 | 68.86% / 0.8076 |

- **规则选择。** Qwen 在微博 × 小红书的校准集统计上选出昵称词干和头像差异哈希。两条规则一起软融合时命中 33/40，单用昵称词干命中 31/40，单用头像规则命中 32/40。双规则硬筛选丢失 11/40 个清单目标。账号归档各只有一个昵称和头像快照，发帖时段规则未通过历史与跨平台校准。
- **解耦诊断。** 在固定训练轮次下，微博 × 小红书的身份分支有无 MINE 时平台分类平衡准确率均为 43.75%。UIL 从无 MINE 的 53.14% 降至 52.70%，差值的配对重采样区间覆盖零。现有证据不足以确认 MINE 稳定降低平台信息。
- **拒绝输出。** 在校准集对移除清单目标后的输出率设置 10% 上限，再应用到独立测试组。五候选设置中，软规则在微博 × 小红书的首位命中率为 75.00%，移除清单目标后的输出率为 10.00%。UIL 对应为 44.44% 和 14.33%。这些替代候选可能含未标注的同源账号，移除模拟测的是对已记录目标缺席的反应。
- **复核入口。** 本地归档在 `results/autodl/`，各阶段对应 `weibo_training_v1/`、`uil_training_v1/`、`qwen_real_rules_v1/`、`history/`、`platform_probe/` 和 `rejection/`。

### 训练随机性复验

在 AutoDL 的 `/root/autodl-tmp/fanj` 中运行以下命令。每套数据用 19、29、41、53、67 五个优化种子，对比指纹、软规则融合和去掉 MINE 后的软规则融合。沿用各自的训练、校准及测试划分，沿用规则选择和候选池。检查输出的 `seed19_reproduces` 可核对初始实验复现情况。

```sh
PYTHONPATH=deps /root/miniconda3/bin/python stability.py \
  --dataset weibo --data 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --previous results/weibo_training_v1 --out results/stability/weibo.json

PYTHONPATH=deps /root/miniconda3/bin/python stability.py \
  --dataset uil --data 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' \
  --previous results/uil_training_v1 --out results/stability/uil.json
```

两套数据均复现种子 19 的原始指标。五次运行的平均 Top-1 如下，括号为最小值至最大值。

| 数据集 | 输入信号基线 | 指纹 | 指纹加软规则 | 去掉 MINE 的软规则融合 |
| --- | ---: | ---: | ---: | ---: |
| 微博 × 小红书 | 97.50% | 79.50%（75.00%–85.00%） | 84.00%（80.00%–90.00%） | 84.00%（80.00%–90.00%） |
| UIL | 69.30% | 70.23%（68.86%–72.95%） | 70.23%（68.86%–72.95%） | 69.80%（68.57%–72.51%） |

微博 × 小红书的软规则相较指纹在四次运行中提升，一次持平。UIL 的软规则与指纹五次均持平，带 MINE 的软规则相较无 MINE 平均高 0.44 个百分点。原始结果见 `results/autodl/stability/weibo.json` 和 `results/autodl/stability/uil.json`。

跨种子波动反映固定划分下的训练随机性。对未见平台或未经清单弱标注的真实身份，需要独立核验数据才能评估。

### 种子级帖子历史验证

微博 × 小红书的原始归档含 190 个微博账号和 200 个小红书账号，每个账号只有一份资料快照。本轮使用发布时点明确的帖子，验证正文字符二元组重合与图片文件 SHA-256 完全一致两条候选规则。图片必须能关联到同一归档账号的带发布时间帖子。规则先在微博账号的早期和晚期帖子之间验证，并排除会命中四个近昵称背景账号的种子，再用同一份早期历史检验跨平台清单目标。

阈值先在 120 个训练组中尝试。沿用 10% 的最低命中覆盖率和 75% 的最低精确率。正文规则在训练集至多命中 1/120 个清单目标，图片规则没有命中。另用 30 个校准组做诊断，两条规则均未产生通过源端验证的种子，因此没有将规则加入指纹排序，也未使用 40 个测试组评估新规则。图片一致性只检测完全相同的文件，经过平台重新编码、压缩或裁剪的图片可能无法命中。

```sh
python3 seed_history.py \
  --data '/Volumes/Lenovo/fj算法/算法/跨平台账号数据集_200组_20261123' \
  --splits results/autodl/weibo_training_v1/splits.json \
  --out results/history/seed_history.json
```

### 更换身份划分与候选池的泛化复验

在 AutoDL 的 `/root/autodl-tmp/fanj` 运行。划分种子 19 用于复现原实验，37、71、107 用于更换训练、校准与测试身份。模型优化种子始终是 19。规则在每轮的新校准集上筛选，候选排序和平台分类探测均只报告该轮测试身份的结果。

每轮用同一模型测试三种候选池。相似昵称五选一沿用原候选构造，随机五选一用四个随机替代候选，相似昵称二十选一在原五选一基础上再加入十五个近昵称候选。所有方法共享同一候选池。UIL 继续排除表内已知的其他目标链接。三种池都加入清单所列目标，指标衡量与弱标签的一致程度。

```sh
PYTHONPATH=deps /root/miniconda3/bin/python generalization.py \
  --dataset weibo --data 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --previous results/weibo_training_v1 --out results/generalization/weibo.json

PYTHONPATH=deps /root/miniconda3/bin/python generalization.py \
  --dataset uil --data 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' \
  --previous results/uil_training_v1 --out results/generalization/uil.json
```

各轮内部按账号组划分，轮次之间允许重复使用账号。因此应按轮报告或对新划分取等权平均，避免将重叠的测试查询当成独立样本。这轮覆盖已见平台内的身份及候选池泛化。

三组新划分的平均 Top-1 如下。两套数据的种子 19 均复现原有五选一对照指标。

| 数据集 | 候选池 | 输入信号基线 | 指纹 | 指纹加软规则 |
| --- | --- | ---: | ---: | ---: |
| 微博 × 小红书 | 相似昵称五选一 | 97.50% | 80.83% | 85.83% |
| 微博 × 小红书 | 随机五选一 | 98.33% | 76.67% | 85.83% |
| 微博 × 小红书 | 相似昵称二十选一 | 97.50% | 62.50% | 75.00% |
| UIL | 相似昵称五选一 | 68.76% | 71.69% | 71.69% |
| UIL | 随机五选一 | 92.25% | 89.04% | 89.04% |
| UIL | 相似昵称二十选一 | 68.37% | 64.52% | 64.52% |

微博 × 小红书在三组新划分中均选出昵称词干与头像规则，UIL 均选出昵称词干规则。身份分支的平台分类 AUC 在新划分中未因加入 MINE 而稳定下降。逐划分的 Top-1、MRR、规则选择和平台探测结果归档在 `results/autodl/generalization/`。

### 昵称和头像的跨时间稳定性

用 `profile_stability.py` 在本地读取旧快照和后续快照。按平台与固定账号标识配对，每个账号的每种信号取最早和最晚的可用日期。报告按时间间隔分别统计昵称原样、归一化昵称和词干的一致率，以及头像文件完全一致率和差异哈希不低于 0.85 的比例。对照使用同平台、后续快照日期相差不超过七天的最多四个近昵称账号。头像对照只纳入两侧对应日期都能读到图片的配对。

旧归档的结果在 `results/history/profile_stability.json`。后续资料可填写 `results/history/profile_followup_template.jsonl` 的副本。每一行填写实际采集日期 `captured_at`、当时的 `nickname` 和相对 JSONL 所在目录的 `avatar_file`。没有观测的字段保持空值。账号有三次以上观测时，可在后续文件中每个采集日期各写一行。旧昵称日期使用归档完成日期，头像优先使用图片采集日期。

```sh
python3 profile_stability.py \
  --archive '/Volumes/Lenovo/fj算法/算法/跨平台账号数据集_200组_20261123' \
  --followup results/history/profile_followup_filled.jsonl \
  --out results/history/profile_stability_followup.json
```

缺少可配对观测时，稳定率保留为空。测试脚本时使用的临时数据不计入实验结论。

2026 年 12 月 9 日的截图试验已按主页路径中的固定账号 ID 配对 5 个账号，包括微博 1 个和小红书 4 个。两次采集相隔 16 至 18 个日历日，5 个昵称原样一致。头像用两期图片的中心方形区域计算 64 位 dHash 相似度，三种裁切尺寸所得分数为 93.75% 至 100%。截图与原始头像文件的像素来源不同，未做文件级一致判断。这批小样本用于记录两周多的变化情况。逐账号结果见 `results/history/profile_screenshot_pilot.json`。

### 双向迁移到未见平台

用两套数据共有的归一化显示昵称作为输入。模型各自在本数据集的训练组训练，规则只用该数据集的校准组选取。迁移时保持权重和规则不变，直接对另一套数据的测试候选评分。每个方向比较昵称基线、目标域内训练的指纹、迁移指纹、有无软规则和有无 MINE。域内与迁移方法使用完全相同的目标候选池。目标域测试标签只用于计算与原弱标签清单的一致率。

在 AutoDL 的 `/root/autodl-tmp/fanj` 运行。

```sh
PYTHONPATH=deps /root/miniconda3/bin/python platform_transfer.py \
  --weibo 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --uil 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' \
  --previous results --out results/platform_transfer/metrics.json
```

迁移方向分别为微博 × 小红书到 Foursquare × Twitter，以及反向迁移。两个语料的规模、语言和平台同时发生变化，结果反映整体迁移表现。

两方向均已在 AutoDL 完成，原始指标见 `results/platform_transfer/metrics.json`。在相似昵称五选一上，迁移到微博 × 小红书的 Top-1 为 82.50%（域内模型 87.50%，昵称基线 97.50%），迁移到 UIL 为 57.46%（域内模型 68.86%，昵称基线 69.30%）。迁移模型在两方向的三种候选池上都低于相应域内模型。两套规则校准均选出昵称词干，软融合未改变迁移排名指标。有无 MINE 在这轮的 Top-1 差异至多 2.50 个百分点，唯一这一级别的差异来自微博 × 小红书随机五选一中的 1 条查询。此处使用原身份划分的一次运行。

### 独立人工核验

两套数据各随机抽取 10 组固定五候选。人工核验页隐藏清单对应关系、排序与模型分数。回收的 100 条标注均有判定及证据说明，其中 19 条为同一人、64 条为不同人、17 条为证据不足。17 条未决项均来自 UIL。样本采用一份人工标注。

以所有方法的首位候选均可判定的查询为共同分母，微博 × 小红书的基线、指纹和软规则分别命中 10/10、7/10 和 7/10。UIL 分别命中 7/8、6/8 和 6/8。若按各方法自己的可判定首位候选计数，UIL 分别为 7/8、7/9 和 7/9。没有出现整组五个候选均经人工判定为不同人的查询，真实无匹配误输出率保留为空。微博 × 小红书有 10 组候选均已判定且有匹配，应用原阈值后，三种方法分别在 10、5、7 组正确输出首位候选。

在算法目录用 `python3 human_review.py --labels results/human_review/human_review_labels.json` 复算，输出为 `results/human_review/metrics.json`。

#### 四候选无匹配复验

从微博 × 小红书盲审的 10 组中分别移除唯一一个经人工判为同一人的候选。余下 40 个候选均经同一份人工标注判为不同人。复用原候选得分以及拒绝输出实验在校准集确定的阈值。在 10 组四候选中，昵称与头像基线误输出 0 组，纯指纹与指纹加软规则各误输出 1 组。本结果仅覆盖经人工核验并移除匹配目标后构造的四候选池，原始候选池仍无人工确认的整组无匹配样本。

在算法目录运行 `python3 human_no_match.py` 复算逐组结果，输出为 `results/human_review/no_match_four.json`。

#### 五候选无匹配复验

每组补入一个来自同一测试划分、原组未出现的近昵称账号。10 个新增候选均经人工判为不同人，全部 10 组纳入评估。用原始模型权重在 CPU 给新候选打分，按既有阈值判断输出，并用归档分数核对原候选的复算精度。基线、纯指纹、指纹加软规则分别误输出 0/10、1/10、1/10 组，和同批四候选结果一致。该结果只覆盖人工核验后构造的 10 个微博 × 小红书无匹配候选池。

在算法目录运行 `python3 human_no_match_five.py --data '<微博与小红书原始归档目录>'`，汇总和逐组结果保存在 `results/human_review/no_match_five/metrics.json`。

### Qwen 逐种子规则归纳与源端验证

用 `seed_symbolic.py prepare` 从已有五组快照配对和帖子归档构造早期观察及后期验证文件。Qwen3-0.6B 在 AutoDL 上逐种子运行，只接收早期昵称、是否有头像参考及早期发帖小时。规则参数经检查后编译为字面量正则、头像中心区域 dHash 阈值或 UTC+8 小时区间。后期昵称、头像和发帖样本以及背景账号在本地验证。昵称背景取同平台四个近昵称账号，头像背景仅使用同平台其他已补采快照。入选要求至少两个独立日期命中，至少四个可比较的背景观测，覆盖率至少 50%，以及本轮样本内精确率至少 75%。

标准示例下有 5 条昵称、5 条头像、3 条发帖时段规则通过格式和早期证据检查。5 条昵称与 5 条头像都命中各自的后一期观测，均只有一个后期日期。时段规则共命中 2/9 条后期帖子和 14/36 条背景帖子。替换提示中的示例后，五条头像规则的阈值一致地从 0.90 换到 0.95，后期命中从 5/5 降到 4/5。该对照显示模型输出的数值受示例影响。两轮均无规则达到后期验证门槛，因此未更新下游规则。简介变化、头像图层和互动历史未作为输入，现有结果只覆盖昵称、整张头像的中心 dHash 与发帖时段原型。

复验脚本的 `prepare`、`infer` 和 `validate` 子命令分别准备观察、生成建议和校验规则。用 `python3 seed_symbolic.py <子命令> --help` 查看参数。早期输入、原始输出和验证指标保存在 `results/seed_symbolic/`。

### 显式可加重建与 MINE 的交叉对照

原解码器对拼接向量做单层线性变换，在数学上已经可以拆成两项之和。这轮比较两个非线性结构。可加结构分别解码 16 维身份向量和 6 维环境向量，再把两项相加重建输入。联合结构将两向量拼接后经过一个非线性解码器，允许跨分支交互。两种解码器的参数量分别为 10,596 和 10,708。每种结构在优化种子 19 和 41 下各跑有无 MINE。沿用原数据划分、候选池、输入和经过弱标签校准的规则，目的在于比较结构和 MINE 的影响。尚未通过逐种子历史验证的新规则不参与训练。

在 AutoDL 的 `/root/autodl-tmp/fanj` 运行以下命令。

```sh
PYTHONPATH=deps /root/miniconda3/bin/python disentanglement.py \
  --dataset weibo --data 'baseline_inputs/跨平台账号数据集_200组_20261123' \
  --previous results/weibo_training_v1 --out results/disentanglement/weibo.json

PYTHONPATH=deps /root/miniconda3/bin/python disentanglement.py \
  --dataset uil --data 'baseline_inputs/关联账号对整理情况/账号关联与可用性核验.xlsx' \
  --previous results/uil_training_v1 --out results/disentanglement/uil.json
```

诊断指标包括测试重建均方误差、身份和环境分支的线性平台探测、两分支的线性 CKA 以及固定候选池排序。较低的平台分类 AUC 或线性 CKA 只能作为依赖减弱的迹象。训练仍使用清单配对监督，排序指标衡量与弱标签的一致程度。

两套数据的完整指标位于 `results/autodl/disentanglement/`。下表是两个优化种子的均值。

| 数据集 | 重建结构 | 身份分支平台 AUC（无 / 有 MINE） | 两分支线性 CKA（无 / 有 MINE） | 软规则 Top-1（无 / 有 MINE） |
| --- | --- | ---: | ---: | ---: |
| 微博 × 小红书 | 联合 | 0.520 / 0.510 | 0.0677 / 0.0537 | 80.00% / 80.00% |
| 微博 × 小红书 | 可加 | 0.518 / 0.526 | 0.1190 / 0.1006 | 81.25% / 81.25% |
| UIL | 联合 | 0.537 / 0.537 | 0.0391 / 0.0349 | 69.23% / 69.15% |
| UIL | 可加 | 0.534 / 0.530 | 0.0122 / 0.0076 | 68.86% / 68.42% |

加入 MINE 后，四种配置的平均线性 CKA 均下降，身份分支的平台 AUC 变化方向不一致，软规则 Top-1 持平或略降。环境分支平台 AUC 保持在 0.94 以上。环境编码器按平台分支，输入沿用已有平台标记，因此较高的环境 AUC 描述了这个架构的输出。两种结构的相对表现随数据集变化。

### 身份编码器移除显式平台标记

在可加重建结构中把身份编码器输入的两个平台标记位置置零。环境编码器输入和重建目标保留这两个位置。与上一轮可加结构对照时，沿用相同的参数初始化、规则、权重、训练样本、候选池和优化种子 19、41。再分别测试有无 MINE。

复用上一节的 AutoDL 命令，在 `disentanglement.py` 后加 `--hide-identity-platform-tag`，输出到 `results/disentanglement_no_identity_tag/`。本地归档在 `results/autodl/disentanglement_no_identity_tag/`。

两个训练种子的平均结果如下。

| 数据集 | 身份分支平台标记 | 平台分类 AUC（无 / 有 MINE） | 软规则 Top-1（无 / 有 MINE） |
| --- | --- | ---: | ---: |
| 微博 × 小红书 | 保留 | 0.518 / 0.526 | 81.25% / 81.25% |
| 微博 × 小红书 | 置零 | 0.515 / 0.516 | 83.75% / 83.75% |
| UIL | 保留 | 0.534 / 0.530 | 68.86% / 68.42% |
| UIL | 置零 | 0.515 / 0.517 | 72.37% / 72.22% |

移除显式标记后，两套数据的平均身份平台分类 AUC 均更接近随机基准 0.5，同时平均软规则 Top-1 上升。置零配置中，MINE 让平均线性 CKA 在微博 × 小红书上从 0.1067 降至 0.0903，在 UIL 上从 0.0125 降至 0.0080。两套数据的平均平台 AUC 没有随 MINE 降低，Top-1 持平或略降。此处报告固定身份划分上的两个训练种子，平台探测使用线性模型。
