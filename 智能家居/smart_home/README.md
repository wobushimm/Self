# smart_home

这是智能家居软件组的第一阶段 demo。它可以在没有真实硬件的情况下演示状态采集、远程控制、历史记录、图片识别和人脸门禁逻辑。

## 功能

- FastAPI 后端接口
- SQLite 本地数据库
- Web GUI 仪表盘
- 香橙派 USB 摄像头画面代理和 1 秒级刷新
- 温度、门窗、灯光、风扇、门锁状态
- GUI 远程控制灯光、风扇、门窗和门锁
- 温度过高自动开风扇
- 摄像头画面或上传图片的 YOLO 目标识别
- 标注图展示检测框、类别和置信度
- 基于 OpenCV YuNet + SFace ONNX 模型的人脸注册、摄像头/上传图片比对和门禁解锁
- Python 硬件模拟脚本

## 项目结构

```text
smart_home/
  app/
    main.py        # FastAPI 应用入口和 API 路由
    schemas.py     # API 请求数据结构
    camera.py      # 香橙派摄像头边缘服务客户端
    services.py    # 业务逻辑，如状态更新和门禁判断
    face.py        # 人脸检测、特征提取和向量比对
    database.py    # SQLite 建表、读写和查询
    __init__.py    # Python 包标记文件
  static/
    index.html     # Web GUI 页面结构
    styles.css     # Web GUI 样式
    app.js         # 前端交互逻辑和 API 调用
  scripts/
    simulate_hardware.py  # 无实物展示时的硬件模拟器
    orangepi_camera_edge.py # 香橙派 USB 摄像头边缘服务
    ai_review.py          # Pull Request AI Review 脚本
  docs/
    api.md         # API 接口说明
  tests/
    test_database.py   # 数据库层测试
    test_services.py   # 业务逻辑测试
    test_ai_review.py  # AI Review 脚本测试
  uploads/
    .gitkeep       # 保留上传目录的占位文件
  .github/
    workflows/ci.yml          # GitHub Actions CI 配置
    pull_request_template.md  # PR 模板
  CONTRIBUTING.md  # 小组协作规范
  requirements.txt # Python 依赖列表
  README.md        # 项目说明
```

## 安装

```powershell
cd smart_home
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 启动后端

```powershell
uvicorn app.main:app --reload
```

打开浏览器访问：

```text
http://127.0.0.1:8000
```

Swagger 接口文档：

```text
http://127.0.0.1:8000/docs
```

如果运行环境不允许在项目目录写入数据库，可以临时指定数据库路径：

```powershell
$env:SMART_HOME_DB_PATH="$env:TEMP\smart_home.db"
uvicorn app.main:app --reload
```

## 运行硬件模拟器

另开一个终端：

```powershell
cd smart_home
python scripts/simulate_hardware.py
```

模拟器会周期性上传温度、门状态、窗状态。温度超过阈值时，后端会自动打开风扇。

## 运行香橙派摄像头服务

第一阶段采用“PC 后端 + 香橙派摄像头边缘服务”的方式：PC 上的 FastAPI 和 GUI 保持不变，香橙派只负责从 USB 摄像头采集 JPEG 画面。后端默认连接：

```text
http://192.168.137.100:9100
```

在香橙派上进入项目目录后运行：

```bash
python scripts/orangepi_camera_edge.py --host 0.0.0.0 --port 9100 --camera-source 0 --interval 1 --warmup-reads 12
```

`--camera-source 0` 表示默认 USB 摄像头；如果后续改为 RTSP 或其他设备路径，可以替换成对应地址。`--interval 1` 表示约每秒刷新一次画面。`--warmup-reads 12` 会在打开摄像头后丢弃前 12 帧，避免很多 USB 摄像头自动曝光尚未稳定时出现黑屏；如果仍然偏黑，可以尝试增大到 `20`，或检查实际摄像头是否在 `/dev/video1`、`/dev/video2`。

如果香橙派 IP 或端口变化，在启动 PC 后端前设置：

```powershell
$env:SMART_HOME_CAMERA_EDGE_URL="http://192.168.137.100:9100"
uvicorn app.main:app --reload
```

GUI 会在摄像头未连接或边缘服务不可达时显示“当前未连接摄像头/服务未连接”。摄像头下方可以切换“物体检测”和“人脸识别”。物体检测模式会显示后端缓存的最新 YOLO 标注帧，并在结果区域显示检测到的对象；后端按 `SMART_HOME_CAMERA_DETECTION_INTERVAL`（默认 1 秒）持续取摄像头最新帧进行检测，所以不会再由前端每隔一段时间单独点击式采样。人脸识别模式仍通过“识别当前画面”按钮手动触发，避免持续触发门禁逻辑。上传照片识别会使用当前模式；摄像头已连接时上传结果保留约 12 秒后恢复直播，摄像头未连接时上传结果会一直保留到下一次上传。上传图片的预览结果可以点击打开大图弹窗，便于查看大尺寸图片中的检测框和置信度。

人脸管理页也会显示香橙派摄像头的当前原始画面。填写姓名和角色后，可以点击“摄像头拍照”冻结最新一帧，确认取景后使用“注册”完成录入；也可以重新拍照或改用本地照片。待确认照片仅保存在浏览器内存中，确认注册后才通过现有的人脸注册接口写入图片和人脸向量。

如果摄像头接口能连接但画面发黑，先查看边缘服务状态：

```bash
curl http://127.0.0.1:9100/api/camera/status
```

返回中的 `frame_stats.black_frame` 为 `true` 时，说明 OpenCV 从摄像头拿到的就是疑似黑帧；可以继续尝试 `--camera-source 1`、增大 `--warmup-reads`，或用系统工具检查摄像头曝光/格式。`frame_stats.max_brightness` 明显大于 `25` 但 GUI 仍然黑时，再排查浏览器显示或 PC 后端代理。

## 测试

核心服务和数据库逻辑使用标准库 `unittest`：

```powershell
python -m unittest discover -s tests
```

## 小组协作

协作流程、分支命名、Pull Request 要求和 CI 说明见：

```text
CONTRIBUTING.md
```

## 演示流程

1. 启动后端并打开 GUI。
2. 查看当前温度、门窗、灯光、风扇、门锁状态。
3. 运行模拟器，观察状态变化。
4. 手动上传高温，例如 `31.5`，观察风扇自动开启。
5. 使用 GUI 控制灯光亮度、风扇、门窗和门锁。
6. 将训练好的 `best.pt` 放到 `models/yolo/best.pt`，启动香橙派摄像头服务，选择“物体检测”后查看直播帧上的自动标注结果，或上传无人机/灭火器图片。
7. 放入人脸 ONNX 模型后，使用“人脸录入”上传注册照片；选择“人脸识别”后点击“识别当前画面”或上传照片，查看授权解锁或拒绝结果。
8. 查看最近状态历史、控制命令和门禁日志。

## 后续替换点

- YOLO 推理已经接入 `app/vision.py`，默认读取 `models/yolo/best.pt`。
- 人脸门禁已替换为真实注册和向量比对；后续可把 `app/face.py` 的 OpenCV 后端替换为香橙派 AIpro 的 NPU 后端。
- 摄像头采集第一阶段由 `scripts/orangepi_camera_edge.py` 负责，后续可把物体检测/人脸识别迁移到香橙派 AIpro 的 `.om` 模型和 NPU 推理服务；GUI 和主后端 API 尽量保持不变。
- 将 `scripts/simulate_hardware.py` 替换为香橙派或硬件控制程序调用同一套 API。
- 将 SQLite 换成 MySQL 时，优先保持 API 返回格式不变。

## YOLO 模型接入说明

后端已经接入真实 YOLO 推理逻辑，代码在：

```text
app/vision.py
```

默认模型路径是：

```text
models/yolo/best.pt
```

训练完成后，把 `yolo_training/runs/detect/.../weights/best.pt` 复制到上面的路径。`/api/vision/detect` 必须接收 `/api/images/upload` 返回的 `image_id`，然后根据该图片调用 YOLO 模型返回检测结果，并用 Ultralytics 的绘图逻辑生成带检测框、类别和置信度的标注图。该标注图依赖 `requirements.txt` 中的 `opencv-python-headless`。模型文件不存在时，接口会返回 `503`，GUI 会在识别结果区域显示缺少权重的错误信息。

当前目标检测类别应与 `yolo_training/datasets/smart-home/data.yaml` 保持一致：

```text
drone
fire_extinguisher
```

如果模型文件放在其他位置，可以在启动后端前设置：

```powershell
$env:SMART_HOME_YOLO_MODEL="path\to\best.pt"
```

YOLO 默认只显示置信度不低于 `0.55` 的检测框。需要按模型效果调整时，可以在启动后端前设置：

```powershell
$env:SMART_HOME_YOLO_CONF="0.60"
```

PC 后端启动时会默认尝试预加载 YOLO 权重，减少第一次检测时的等待时间；如果当前环境临时没有模型文件，后端仍会正常启动并在识别接口返回缺少模型的提示。确实需要跳过预加载时可设置：

```powershell
$env:SMART_HOME_PRELOAD_YOLO="0"
```

GPU 版 PyTorch 已单独写入：

```text
requirements-gpu.txt
```

需要重装 GPU 版 PyTorch 时运行：

仅在需要 NVIDIA GPU 加速、且显卡驱动支持对应 CUDA 版本时安装该文件；普通 CPU 演示不需要安装。

```powershell
python -m pip install -r requirements-gpu.txt --force-reinstall
```

## 人脸模型接入说明

后端已经接入 OpenCV YuNet + SFace 的真实人脸检测和特征比对逻辑，代码在：

```text
app/face.py
```

默认模型路径是：

```text
models/face/face_detection_yunet_2023mar.onnx
models/face/face_recognition_sface_2021dec.onnx
```

启动后端前，将 YuNet 人脸检测模型和 SFace 人脸识别模型放到上述路径。模型文件不存在时，人脸注册和识别接口会返回 `503`，GUI 会显示缺少模型的错误信息。

项目当前固定使用 `opencv-python-headless==4.11.0.86`，该版本包含 `FaceDetectorYN_create` 和 `FaceRecognizerSF_create`。如果运行环境提示缺少 YuNet/SFace API，请先确认使用的是 `requirements.txt` 中的 OpenCV 版本。

如果模型文件放在其他位置，可以在启动后端前设置：

```powershell
$env:SMART_HOME_FACE_DETECTOR_MODEL="path\to\face_detection_yunet.onnx"
$env:SMART_HOME_FACE_RECOGNIZER_MODEL="path\to\face_recognition_sface.onnx"
```

默认相似度阈值是 `0.55`，可以按实际摄像头和注册照片质量调整：

```powershell
$env:SMART_HOME_FACE_THRESHOLD="0.55"
```

当前实现使用 `SMART_HOME_FACE_BACKEND=opencv`。后续迁移到香橙派 AIpro 时，可以保持 API 和数据库不变，只新增或替换 `app/face.py` 中的推理后端。
