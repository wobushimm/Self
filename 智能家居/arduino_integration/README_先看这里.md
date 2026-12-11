# 硬件组联调包（2026-11-16）

这是修改后的完整源码联调包，包含 A/B 固件、Arduino 库、PC 后端与网页、YOLO/人脸模型、检查代码和编译记录。请将整个 ZIP 解压后使用。包内没有个人 Python 环境、数据库、人脸档案或运行缓存，不需要软件组电脑上的原项目目录。

## 1. 准备环境

PC 部分面向 Windows x64，安装 Python 3.12，首次安装依赖需要联网。在解压目录打开 PowerShell：

```powershell
# 如执行策略阻止本次脚本运行，仅在当前窗口允许。
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\setup_pc.ps1
```

此步骤会在本机新建 smart_home/.venv 并安装 requirements.txt；首次安装视觉依赖可能较慢，失败后请保留错误输出。不要从其他电脑复制 .venv。

## 2. 编译和烧录 A/B

实际使用的入口为：

- firmware/A_System3/A_System3.ino
- firmware/B_System3/B_System3.ino

original/ 是修改前的对照工程，不是本次联调版本。新 A 板必须与本包 PC 协议配套。

使用 Arduino IDE：把 libraries/ 中各个库文件夹复制到本机 Arduino 的 libraries 目录；选择 Arduino UNO / Uno R3，分别打开上述入口编译、选择正确端口并烧录。B 工程的 setup.h、ExampleUart.cpp 等文件必须与 ino 保持在同一目录。请核对实际接线，摄像头 XCLK 按所附库为 D3，原交接文档曾写为 D11。

也可使用附带的 Arduino CLI 在本机生成配置并编译：

```powershell
.\scripts\setup_arduino.ps1
.\scripts\compile.ps1
```

setup_arduino 会联网安装 Arduino AVR Boards 1.8.8，并按本机解压目录生成配置。两个脚本只安装/编译，不会自动烧录。build/firmware-A、firmware-B 附预编译 HEX 备查，推荐使用源码按实际设备设置重新编译。

## 3. 启动 PC 和网页

关闭 Arduino 串口监视器、ArduImageCapture 等占用端口的软件。在设备管理器中确认两块板各自的 COM 号，再运行：

```powershell
# COM3/COM4 仅为示例，必须替换成实际 A/B 端口。
.\scripts\run_pc.ps1 -APort COM3 -BPort COM4
```

打开 http://127.0.0.1:8010 。PC 与两块 Arduino 通过 USB 连接，不使用香橙派或电脑摄像头采集。

- A 板：115200，8N1；传感器、本地控制与命令回复。
- B 板：500000，8N1；320×240 RGB565 连续图像。
- 浏览器、YOLO 和手动人脸识别共用 B 板画面。当前带宽下单帧像素传输至少约 3 秒，连续传图不等于流畅视频。
- 新数据库和照片在本包 smart_home/ 内创建；授权人脸需要重新登记。

## 4. 请测试并反馈

1. 两块板的编译结果、实际 COM 号及接线；尤其确认 B 的 XCLK、I2C、像素数据线和共地。新 B 已不依赖 A 板 CAPTURE，旧板间串口线是否保留请按实际接线核对。
2. 温湿度、PIR、人员离开约 5 秒延时、光敏数值方向和灯光阈值；风扇 30℃ 开、28℃ 关。
3. 密码解锁后约 3 秒回锁；温湿度读取故障或按键长按时回锁是否仍正常。
4. 网页风扇、灯光控制，手动约 30 秒后恢复自动，以及“恢复自动”按钮。
5. B 的实际帧率、颜色、方向、拍照保存、YOLO 和手动人脸识别；记录失败提示和实际图像，勿只报告“识别不了”。
6. 拔插 USB、摄像头断信号和复位后的表现；失败时保留启动窗口错误文字、操作步骤及 A/B 配置。

舵机状态只表示指令输出，没有门位/锁位传感器。网页禁用未连接的门窗控制及无关门反馈的远程上锁；解锁后的定时回锁仍由 A 板执行。命令超时会记为结果未知，不能假定动作没有发生，也不会自动重发，需要人工核对。

B 底层库等待 VSYNC/PCLK 仍无超时；断信号可能使固件卡住，PC 会停止使用过期图像，此时可能需要检查接线并复位 B。

## 验证状态和目录

原版及修改版 A/B 均已在软件组编译通过；168 项 Python、34 项前端检查及固件行为回归通过。尚未完成实物联调，自动检查不能代替真实电气、图像质量或机械动作测试。

firmware/ 为修改后的固件，libraries/ 为配套库，smart_home/ 为 PC 工程及模型，scripts/ 为安装/编译/启动入口，docs/protocol.md 为协议，docs/validation.md 为软件组验证记录。docs/development-readme.md 是软件组原开发目录说明，其中提到的共享本地环境不适用于这个交付包；交付包使用新建环境。

运行全部开发检查还需安装 Node.js 和 g++，硬件联调和启动网页不需要它们。SHA256SUMS.txt 记录文件校验值，不包含自身。ZIP 外另有整个压缩包的 SHA-256 文件。
