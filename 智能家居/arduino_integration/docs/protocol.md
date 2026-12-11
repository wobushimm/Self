# 双串口协议

## A：SH1，115200 / 8N1

ASCII 行以换行结束，可接受 CRLF。启动输出 `SH1 HELLO A 1`。每秒及命令执行后发送：

```text
SH1 STATE seq uptime_ms dht_valid temp humidity pir present light_raw darkness fan brightness locked fan_mode light_mode
```

seq 和 uptime_ms 是可回绕 uint32；HELLO 重置接收序号。PC 拒绝重复及倒序状态。dht_valid/pir/present/fan/locked 为 0/1；温度 0～50℃、湿度 0～100%；失败时二者写 nan 且 dht_valid=0。light_raw 为 0～1023，darkness/brightness 为 0～100，模式为 A（自动）或 M（临时手动）。

locked 是舵机命令状态，0 为 0°，1 为 120°，不是物理位置测量。PC 使用收到状态时的 UTC 时间，标记 timestamp_kind=pc_received；无效 DHT 数据不覆盖上次有效读数，界面显示故障。

```text
SH1 CMD <id> FAN 1
SH1 CMD <id> LIGHT 65
SH1 CMD <id> FAN_AUTO
SH1 CMD <id> LIGHT_AUTO
SH1 CMD <id> UNLOCK
SH1 CMD <id> LOCK
SH1 CMD <id> STATUS
SH1 ACK <id> OK
SH1 ACK <id> ERR INVALID
SH1 ACK <id> ERR ID_REUSED
```

id 至多 24 个字母、数字、下划线或连字符；PC 使用随机进程前缀和持久化命令编号。FAN 参数 0/1，LIGHT 参数 0～100。手动覆盖维持 30 秒，也可显式恢复自动。解锁后 3 秒回锁，重复解锁不延长计时。

A 缓存最近 4 个请求的编号、签名和结果，相同请求不重复执行，复用编号但参数不同报错；断电不保留缓存，因此 PC 不在超时、重连或重启后自动重发旧命令。过长/非法行丢弃至下一个换行，每轮最多处理 32 个输入字节。

ACK 只证明固件执行了输出调用，不证明机械动作成功；command.succeeded 显示“固件已执行”。输出反馈标记为 output 或 servo_command，没有伪造门窗观测。

固件支持 LOCK，但当前 PC 缺少真实关门反馈，保留远程上锁限制。解锁作为演示舵机输出可在没有门位观测时执行，仍不代表门已打开；已有矛盾门位信息会阻止执行。本地自动回锁沿用演示装置逻辑，实际门禁需要位置传感器和相应机械安全设计。

恢复自动 API：POST /api/hardware/automation/fan 或 /light，同样进入持久化队列并等待 ACK。Arduino 模式拒绝 HTTP 模拟上传和 observations 写入。

## B：LiveOV7670 UART，500000 / 8N1

固定 UART_MODE=5、RGB565、320×240。图像帧头为：

```text
00 04 11 width_low height_low dimensions_and_format xor
```

xor 为 11、width_low、height_low、dimensions_and_format 的异或。dimensions_and_format 的位 0～1 为宽度高 2 位，位 2～3 为高度高 2 位，位 4～7 为格式，RGB565=1。当前帧头为 `00 04 11 40 F0 11 B0`。

调试命令为 `00 length 13 <ASCII text> xor`，length 含 13、不含标记和校验。帧头之后还会出现 Vsync 调试命令，接收器会保留当前帧并跳过它。

本目录 B 固件成功初始化发送 SHCAM READY，失败发送 SHCAM ERROR INIT；翻转写入失败发送 SHCAM ERROR FLIP。PC 收到 READY 后才接收图像，不接受旧固件色块作为照片。

像素为 RGB565 高字节、低字节，但随包 UART 示例改写了校验位，保证像素字节非零。PC 检查这些位，再按传输值转 JPEG；被覆盖的颜色精度无法恢复，不能声称无损图像。当前仅支持该 RGB 模式，更换模式需要同步改动固件和接收范围。

接收器限制最大 320×240，处理短读、校验失败、半帧替换和缓冲上限。重连清空旧帧及解析器，重新等待 READY。15 秒无新完整帧即停止提供旧图拍照或识别。B 若卡在采样等待，需要现场复位，PC 端重连不能自行修复。

单一线程读取串口，网页、YOLO、手动人脸和拍照共用内存最新 JPEG。frame_id 由 PC 递增，captured_at 是接收完整帧的时间；相同 frame_id 不重复推理，不刷新旧结果时间戳。
