# smart_home

这是智能家居软件组的第一阶段 demo。它可以在没有真实硬件的情况下演示状态采集、远程控制、历史记录、图片识别和人脸门禁逻辑。

## 功能

- FastAPI 后端接口
- SQLite 本地数据库
- 按起止时间、设备筛选历史记录，显示整个区间的温度统计和最近最多 200 个样本的趋势
- 摄像头独立拍照保存、照片预览和下载
- Web GUI 仪表盘
- 香橙派 USB 摄像头 MJPEG 视频流与 PC 后端转发
- 温度、门窗、灯光、风扇、门锁状态
- GUI 远程控制灯光、风扇、门窗和门锁
- 温度过高自动开风扇
- 摄像头画面或上传图片的 YOLO 目标识别
- 标注图展示检测框、类别和置信度
- 基于 OpenCV YuNet + SFace ONNX 模型的人脸注册、摄像头/上传图片比对和门禁解锁
- Python 硬件模拟脚本

## 本批验收准备修改

“历史记录”页可选择本地开始/结束时间及设备，点击“查询”；“重置”恢复全部设备、不限时间。温度最低、最高和平均值按整个筛选范围计算，列表最多显示最近 100 条，并注明匹配总数。图中展示最近最多 200 个温度样本，时间以浏览器本地时区显示。

摄像头连接后，在“摄像头”页点击“拍照保存”，原始照片保存到运行后端的电脑上的 `uploads/`，页面显示保存时间、文件名、预览和下载入口。该操作无需识别模型，不触发人脸识别、YOLO 或门禁动作；直播画面继续刷新。

真实门状态上报与 GUI 开门控制已分开：传感器上报“门打开”时，即使软件门锁仍为锁定，也会保存并在仪表盘提示冲突；门关闭上报清除冲突。GUI 仍需先解锁才能请求开门。硬件通信和执行反馈仍需后续集成。

## 项目结构

```text
smart_home/
  app/
    main.py                  # create_app、路由装配、生命周期
    config.py                # Settings，统一环境变量校验和路径解析
    runtime.py               # 每个应用自己的客户端、模型、服务和检测线程
    api/                     # devices、camera、faces、history HTTP 路由
    device_service.py        # 状态校验、原子状态/历史/命令写入
    face_service.py          # 注册、识别后状态重校验、门禁决策
    camera_service.py        # 拍照、分析、检测缓存的业务编排
    vision_service.py        # 已保存图像的目标识别与结果登记
    history_service.py       # 同一读快照中的区间查询和统计
    hardware.py              # 离线/模拟/真实适配契约、调度与状态服务
    hardware_store.py        # 命令执行队列和实际反馈存储
    hardware_models.py       # 反馈值、来源与采样时间校验
    image_store.py           # 图像校验、限额、保存与失败清理
    services.py              # 保留原有纯业务规则
    database.py              # SQLite 数据访问与共享事务
    camera.py                # 摄像头客户端和视频流传输
    camera_detection.py      # 保持默认 1 秒间隔的检测调度
    face.py / vision.py      # 模型算法适配
    schemas.py / errors.py   # 输入校验与业务错误
  static/
    app.js                   # 前端入口，仅装配依赖和页面
    mjpeg.js                 # 独立 MJPEG 播放器与解码器
    js/
      api.js                 # 请求、错误解析、超时和读取取消
      lifecycle.js           # 页面导航、可见性、轮询与资源释放
      devices.js             # 仪表盘、设备控制与灯光命令排序
      camera.js              # 连续视频、检测框、拍照与手动识别
      faces.js               # 人员列表、注册、删除与录入抓拍
      history.js             # 区间查询、统计与趋势
      ui.js / format.js      # 提示、主题、图片预览与安全格式化
  scripts/                   # 模拟器、香橙派服务与 AI Review
  docs/                      # API 和后端扩展说明
  tests/                     # API、稳定性、应用隔离与前端行为测试
  uploads/                   # 上传图片（演示环境公开访问）
  models/                    # 本地识别模型
```

## 重构后的行为约定

设备状态、历史与命令统一事务；人脸推理结束后重新校验门与授权状态；注册失败回滚数据库并清理暂存图片。前端设备命令按顺序执行，过期调光任务不再覆盖关灯；历史筛选错误不会阻断人员刷新。视频连接及完整帧有超时，姓名、角色和日志文本按安全文本输出。

图片需要实际为 JPEG/PNG，默认单文件不超过 10 MiB、像素数不超过 2000 万；无效内容返回 400，超限返回 413，NaN/Infinity 温度返回 422。可通过 `SMART_HOME_MAX_UPLOAD_BYTES`、`SMART_HOME_MAX_IMAGE_PIXELS` 配置限额。

原有 API 地址和请求/响应结构保持，运行入口仍为 `uvicorn app.main:app --reload`。配置在创建应用时读取，环境变量修改后需重启。新增后端功能按“路由 → 应用服务 → 数据/外部适配”编写；测试通过 `create_app(Settings(...), detector=..., camera_client=..., face_engine=...)` 注入替身，不修改模块级状态。详见 [后端扩展说明](docs/refactoring.md)。

第三批已将前端改成浏览器原生 ES 模块，无需新增构建工具。只刷新当前页面所需的数据；切页、隐藏窗口时停止该页轮询和视频连接，返回后重新启动。旧读取响应不能覆盖新页面或新查询；已发送的控制、注册与门禁请求允许完成，进入对应页面时读取最新结果。已确认的注册照片在切页后保留，临时预览 URL 会释放并在返回时重建。顶部刷新按钮只刷新当前页。

第四批已加入持久硬件命令与反馈记录。仪表盘区分期望、反馈和执行结果；默认未配置硬件适配器，命令不会发送到实物。新命令替代尚未发送的旧意图，超过 30 秒不补发，执行不确定时等待可靠反馈对账。已接入的人脸、温控和关门自动锁规则使用同一命令入口。参见 [硬件适配与执行状态](docs/hardware-integration.md)。

人脸模型按实例加锁复用，连续 YOLO 采样改为内存处理，历史查询增加匹配时区表达式的索引。后台线程停止后统一释放模型和客户端，关闭失败可重试。原业务数据和既有 API 保留，真实硬件协议实现及验收仍需联调。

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

采用“PC 后端 + 香橙派摄像头边缘服务”的方式：香橙派共享同一个 USB 摄像头采集会话，提供 MJPEG 视频流和单帧 JPEG；PC 后端转发视频，并处理识别、数据库与 GUI。后端默认连接：

```text
http://192.168.137.100:9100
```

在香橙派上进入项目目录后运行：

```bash
python scripts/orangepi_camera_edge.py --host 0.0.0.0 --port 9100 --camera-source 0 --interval 0.1 --jpeg-quality 80 --warmup-reads 12
```

`--camera-source 0` 表示默认 USB 摄像头；如果后续改为 RTSP 或其他设备路径，可以替换成对应地址。`--interval 0.1` 表示目标采集间隔为 0.1 秒（约 10 帧/秒），实际帧率取决于摄像头、编码和网络性能；YOLO 的检测间隔仍默认 1 秒，不随视频帧率提高。`--warmup-reads 12` 会在打开摄像头后丢弃前 12 帧，避免很多 USB 摄像头自动曝光尚未稳定时出现黑屏；如果仍然偏黑，可以尝试增大到 `20`，或检查实际摄像头是否在 `/dev/video1`、`/dev/video2`。

如果香橙派 IP 或端口变化，在启动 PC 后端前设置：

```powershell
$env:SMART_HOME_CAMERA_EDGE_URL="http://192.168.137.100:9100"
uvicorn app.main:app --reload
```

GUI 使用持续的 MJPEG 连接播放原始视频，不再每秒重新请求图片。物体检测模式在透明 SVG 层绘制框、类别和置信度；后端仍按 `SMART_HOME_CAMERA_DETECTION_INTERVAL`（默认 1 秒）识别，前端每 0.5 秒读取已有检测结果，不额外触发推理。上一轮框保留到下一轮成功结果；空结果清框，检测失败、结果超过 `max(5 秒, 3 × 检测间隔)` 或视频断线时清除过期框。移动目标的框可能短暂落后，这不等同于目标跟踪。

人脸识别保持手动点击“识别当前画面”：后台抓取一张原始照片识别，按钮在请求完成前禁用；抓拍缩略图、抓拍时间和授权结果单独展示，直播不中断。上传图片识别也在独立结果区显示，点击照片可查看大图。人脸管理页同时显示直播与待确认注册照片，确认注册后才写入人员信息和人脸特征。

视频断开后网页自动重试；离开摄像头/人员页或隐藏网页时关闭对应流连接。单帧 `/api/camera/frame`、拍照保存和原有识别接口继续保留。**需要同时更新香橙派上的 `scripts/orangepi_camera_edge.py`，重启边缘服务与 PC 后端，再刷新网页；旧边缘服务没有视频流接口，不能仅刷新网页完成升级。**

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

前端页面控制器与播放器行为测试（需要 Node.js 22 或更新版本）：

```powershell
node --test tests/test_mjpeg.cjs tests/test_frontend.cjs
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
