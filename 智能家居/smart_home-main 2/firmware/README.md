# Arduino UNO R3 固件

- A_System3：传感器、本地自动控制、键盘和舵机；USB 串口 SH1，115200 / 8N1。
- B_System3：OV7670 UART RGB565，320×240，2000000 / 8N1，独立持续采集；该速率的实物稳定性待验证。
- libraries/LiveOV7670Library：硬件组随包摄像头库快照；保留原作者注释，相关上游为 [LiveOV7670](https://github.com/indrekluuk/LiveOV7670)。无版本号，以 dependencies.json 中的树哈希固定。
- B_System3 中的 Adafruit_ST7735_mod、Example*.cpp、GrayScaleTable.h 等源自同一硬件组提交包及该上游示例；保留用于复现工程配置与编译，当前实际启用 EXAMPLE=3、UART_MODE=14（包含配套摄像头分频调整）。

普通第三方库通过 Arduino 库管理器按 dependencies.json 中的版本安装，不在仓库中重复存放。AVR 核心自带 Wire/SPI。源码快照的来源和版本说明不替代原作者的版权/许可声明。

## 编译

安装 Arduino CLI 1.6.0 和 Python 3.12，从仓库根目录运行：

```text
python scripts/build_firmware.py --prepare
```

首次联网安装 AVR Boards 1.8.8 和固定版本库；随后可省略 --prepare 离线编译。已有 CLI 可通过 --cli 指定路径。所有下载、配置及构建输出默认放在忽略的 build/ 内；HEX、ELF 和日志位于 build/firmware-A、firmware-B 及对应 log 文件。

脚本不会烧录设备。Arduino IDE 用户可将本目录 libraries 下的摄像头库复制到自己的 Arduino libraries 中，再通过库管理器安装固定依赖，分别打开 A_System3.ino、B_System3.ino，选择 Uno R3 和正确 COM 端口编译/烧录。B 的辅助 cpp/h 文件必须保持同目录。

烧录前先看 [硬件接线与联调](../docs/hardware.md)。源码通过编译不代表软硬件已实际联通；固件和 PC 接收器必须使用同一分支的协议。
