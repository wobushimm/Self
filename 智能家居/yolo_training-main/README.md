# YOLO Training Workspace

这个目录专门用于智能家居项目的 YOLO 数据标注、训练和结果整理。它和 `smart-home-demo` 分开，避免训练数据、模型权重、日志文件把 Web demo 项目弄乱。

下面所有命令默认从仓库根目录进入 `yolo-training`。每个组员把仓库 clone 到自己电脑后，只需要先进入自己的仓库目录即可，不需要使用固定的本机绝对路径。

## 目录结构

```text
yolo-training/
  raw/
    images/                  # 原始图片，标注前先全部放这里
    labels/                  # labelImg 输出的 YOLO txt 标注
  datasets/
    smart-home/
      images/
        train/               # 训练集图片
        val/                 # 验证集图片
      labels/
        train/               # 训练集标注 txt
        val/                 # 验证集标注 txt
      data.yaml              # YOLO 数据集配置
  scripts/                   # 后续放划分数据集、检查标注、训练脚本
  runs/                      # YOLO 自动生成的训练结果，默认不提交 Git
  weights/                   # 整理出来的模型权重，默认不提交 .pt 大文件
  requirements-yolo.txt      # 训练环境依赖
  requirements-labelimg.txt  # 标注工具环境依赖
```

## 标注流程

1. 把待标注图片放入：

```text
raw/images/
```

2. 打开 `labelImg`。

3. 设置图片目录：

```text
raw/images
```

4. 设置标注保存目录：

```text
raw/labels
```

5. 切换保存格式为 `YOLO`。

6. 每张图片标注完成后，应出现同名 `.txt` 文件，例如：

```text
raw/images/drone_001.jpg
raw/labels/drone_001.txt
```

## 数据集划分

标注完成后，再把图片和对应 `.txt` 按比例复制到训练集和验证集：

```text
datasets/smart-home/images/train/
datasets/smart-home/labels/train/
datasets/smart-home/images/val/
datasets/smart-home/labels/val/
```

图片和标注文件必须同名：

```text
images/train/drone_001.jpg
labels/train/drone_001.txt
```

## 类别配置

当前 `data.yaml` 默认写了两个类别，对应老师要求的物品目标检测任务：

```yaml
nc: 2
names: ['drone', 'fire_extinguisher']
```

建议第一轮数据规模：

- `drone`：约 100-150 张
- `fire_extinguisher`：约 100-150 张
- 总量：约 200-300 张
- 划分：训练集 80%，验证集 20%

如果后续想提高稳定性，再扩展到每类 300-500 张。无人机通常比灭火器更难识别，背景、角度、大小变化更大，可以优先多补无人机图片。

注意：`labelImg` 标注时的类别顺序必须和 `data.yaml` 里的 `names` 顺序一致。

## 安装训练环境

```powershell
cd yolo-training
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements-yolo.txt
```

验证：

```powershell
python -c "from ultralytics import YOLO; print('YOLO env ok')"
```

## 安装 labelImg 标注环境

老师文档建议 `labelImg` 使用 Python 3.10 以下环境，避免闪退。推荐单独建一个环境：

```powershell
cd yolo-training
py -3.9 -m venv .venv-labelimg
.\.venv-labelimg\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements-labelimg.txt -i https://pypi.tuna.tsinghua.edu.cn/simple
labelImg
```

如果激活虚拟环境时报执行策略错误，先运行：

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

## 训练命令

在 `yolo-training` 目录下运行：

```powershell
yolo task=detect mode=train model=yolov8n.pt data=datasets/smart-home/data.yaml epochs=50 imgsz=640
```

训练结果会出现在：

```text
runs/detect/train/
```

最终常用权重通常是：

```text
runs/detect/train/weights/best.pt
```

训练完成后，可以把 `best.pt` 复制到 demo 项目：

```text
smart-home-demo/models/yolo/best.pt
```

## GitHub 提交建议

建议提交：

- README
- requirements 文件
- `data.yaml`
- scripts
- 少量示例数据

不建议提交：

- `.venv/`
- `.venv-labelimg/`
- `runs/`
- 大的 `.pt` 权重文件
- 很大的原始图片数据集

如果数据集很大，建议用网盘、Git LFS 或学校指定提交方式保存。
