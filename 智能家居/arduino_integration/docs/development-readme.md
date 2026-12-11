# 双 Arduino 接入工作目录

本目录基于现有 smart_home 的副本开发，原项目、原硬件交接包和原数据库保持不变。模型已复制；原人脸档案、照片和业务数据库未复制，启动后建立独立数据库。

## 目录安排

```text
original/                  原始 A/B 工程快照，供对照与基线编译
firmware/A_System3/        修正后的 A 固件及 ControlLogic.h
firmware/B_System3/        独立 UART 连续传图固件
libraries/                随包库和补齐的两个 Adafruit 依赖
smart_home/               独立 PC 后端、网页、模型、Python 环境及测试
scripts/                  编译、测试和启动脚本
tests/                    运行实际 A 源码的 C++ 行为回归及硬件替身
tools/                    Arduino CLI、AVR 核心与缓存
build/                    编译日志、HEX/ELF 和检查结果
docs/                     协议、验证记录、版本和文件校验清单
```

PC 新模块：serial_transport.py 管理常驻串口和重连；serial_protocol.py 解析 A 行协议与 B 二进制图像；arduino.py 负责状态入库和命令回复；serial_camera.py 提供 JPEG 缓存和 MJPEG。路径均位于 smart_home/app/。

## 已修改

- A 保留原引脚和本地密码。DHT 故障和长按按键不再跳过回锁；修正 5 秒人员延时、风扇 30/28℃ 迟滞和灯光暗度 60/40 迟滞。DHT 每 2 秒读取；故障时自动风扇关闭，回锁独立运行。
- 移除无效 CAPTURE 和 2 秒等待；串口改为 **115200、8N1**，上报温湿度、PIR、人员、光敏原值、暗度和执行器输出，支持带编号命令及执行回复。成功/失败后清空密码输入，不在串口打印密码内容。
- 风扇/灯光手动覆盖持续 30 秒，随后恢复 A 板自动规则，网页也可立即“恢复自动”。PC 不再运行温控规则，且拒绝模拟数据上传覆盖串口采集。
- B 使用 **500000、8N1、320×240 RGB565**，独立连续传图；初始化失败和翻转写入失败进入错误状态，不用测试色块冒充真实照片。
- 视频、拍照、YOLO 和手动人脸识别共用 B 板最新画面。YOLO 保留 1 秒调度间隔，但仅识别新帧，等待下一次结果时保留框；人脸识别继续手动拍照。
- 舵机状态明确标为指令输出，不伪造物理锁位或门窗位置。禁用未连接的门窗控制、模拟上传和缺少关门反馈的远程上锁；解锁后的 3 秒回锁由 A 板执行。

光敏换算沿用“ADC 越小，暗度越高”，方向和阈值需要实物校准。

## 编译

已安装 Arduino CLI 1.6.0、Arduino AVR Boards 1.8.8、BusIO 1.17.4、Unified Sensor 1.1.15；完整清单见 docs/dependencies.json。

在本目录执行：

```powershell
.\scripts\compile.ps1 -Original
.\scripts\compile.ps1
```

对应日志及 HEX/ELF 位于 build/original-A、original-B、firmware-A、firmware-B。脚本不会烧录硬件。若移动目录，需要更新 tools/arduino-cli.yaml 内的路径。

## 启动 PC

当前新 .venv 通过 original_dependencies.pth 只读复用原项目已经安装的 Python 第三方依赖，pyserial 3.5 安装在新环境中，没有修改原环境。若需完全脱离原目录，在独立环境按 smart_home/requirements.txt 安装全部依赖即可。

实机前需核对接线并烧录 firmware/ 中对应固件，关闭串口监视器和 ArduImageCapture，避免占用端口。确认设备管理器的 A/B COM 号后：

```powershell
# COM3/COM4 只是示例，请替换为实际 A/B 端口。
.\scripts\run_pc.ps1 -APort COM3 -BPort COM4
```

打开 <http://127.0.0.1:8010>。启动脚本明确选择 Arduino 数据源，缺少硬件显示离线，不改用电脑摄像头。可以不传端口先查看离线界面。

新数据库为 smart_home/smart_home.db，照片存于该副本 uploads/。授权人员需重新登记。此入口以本 README 为准，smart_home 原 README 保留的是源项目兼容说明。

## 检查与实机边界

```powershell
.\scripts\test.ps1
```

详见 [验证记录](docs/validation.md) 和 [协议说明](docs/protocol.md)。

- 测试使用临时数据库、模拟串口、回放图像和固件硬件替身，不等于实机验证。原始及修改版 A/B 已实际编译，本轮未烧录或操作硬件。
- 此图像配置仅像素传输的理论下限约 3.07 秒/帧；不承诺流畅视频或人脸识别质量。
- B 的随包库仍会无限等待 VSYNC/PCLK。信号消失时可能卡住；PC 会让旧图过期并显示离线，但 USB 重连不能恢复卡死的固件，需要检查接线并复位 B。这项硬件侧恢复待后续处理。
- A 的 DHT/OLED 库调用仍有执行耗时；分时调度并不意味着硬实时，回锁误差和供电稳定性需实测。编译内存余量不代表峰值栈占用已经验证。
- 超时命令记为 unknown 并阻止该设备后续命令，需人工核对处理；PC 不自动重发，不把当前舵机指令当作机械位置证明来清除不确定结果。
- 摄像头 XCLK 按随包库是 Uno D3，原 Word 文档写 D11，实机必须核对。

第三方源码保留原版权声明。原固件来自硬件组，修改内容如上。Pi 预检本轮返回 cwd is outside configured allowedRoots，未执行委托任务，实现和检查由主助手完成。
