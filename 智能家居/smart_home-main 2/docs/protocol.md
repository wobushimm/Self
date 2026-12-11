# 串口协议

## A：SH1，115200 / 8N1

ASCII 行以换行结束，可接受 CRLF。启动输出 `SH1 HELLO A 1`。每秒及命令执行后发送：

```text
SH1 STATE seq uptime_ms dht_valid temp humidity pir present light_raw darkness fan brightness locked fan_mode light_mode demo_temp demo_remaining_ms
```

seq 和 uptime_ms 是可回绕 uint32；HELLO 重置接收序号。PC 拒绝重复及倒序状态。dht_valid/pir/present/fan/locked 为 0/1；temp/humidity 始终是真实 DHT 数据，温度 0～50℃、湿度 0～100%；失败时二者写 nan 且 dht_valid=0。light_raw 为 0～1023，darkness/brightness 为 0～100。实测遮住传感器原始值上升，darkness 按 ADC 0～1023 正向映射到 0～100。模式为 A（自动）或 M（手动）。

末尾新增 demo_temp 和 demo_remaining_ms：演示生效时温度 -20～60℃、剩余时间 1～10000 毫秒，fan_mode=A；未生效固定为 nan 0。新版 PC 仍可读取旧的 16 字段行（视为无演示覆盖），新功能必须使用本次配套 A 固件。PC 不向旧固件伪造成功反馈。

locked 是舵机命令状态，0 为 0°，1 为 120°，不是物理位置测量。PC 使用收到状态时的 UTC 时间，标记 timestamp_kind=pc_received；无效 DHT 数据不覆盖上次有效读数，界面显示故障。

```text
SH1 CMD <id> FAN 1
SH1 CMD <id> LIGHT 65
SH1 CMD <id> FAN_AUTO
SH1 CMD <id> LIGHT_AUTO
SH1 CMD <id> TEMP_DEMO 350
SH1 CMD <id> UNLOCK
SH1 CMD <id> LOCK
SH1 CMD <id> STATUS
SH1 ACK <id> OK
SH1 ACK <id> ERR INVALID
SH1 ACK <id> ERR ID_REUSED
```

id 至多 24 个字母、数字、下划线或连字符；PC 使用随机进程前缀和持久化命令编号。FAN 参数 0/1，LIGHT 参数 0～100。风扇手动覆盖保持 30 秒。灯光手动控制持续保持，光敏和人员检测均不改变手动输出，只有 LIGHT_AUTO 恢复自动；自动模式下无人只关闭灯光，不退出自动模式，人员返回后继续按暗度 60/40 迟滞控制。解锁后 3 秒回锁，重复解锁不延长计时。

TEMP_DEMO 参数为摄氏度的十倍整数（-200～600，例如 350 表示 35℃）。A 接收后退出此前风扇手动状态，使用演示温度控制风扇 10 秒：≥30℃ 开、≤28℃ 关、中间保持，不受人员检测和 DHT 故障影响；真实温湿度继续采集。到期恢复真实传感器自动规则（包括人员在场要求），DHT 无效或无人则关风扇。新编号的演示命令重新计时；重复编号不会延长。主动发送 FAN 或 FAN_AUTO 会提前结束演示，服从新的用户意图。计时在 A 板完成，PC 断连不会延长覆盖。

A 缓存最近 4 个请求的编号、签名和结果，相同请求不重复执行，复用编号但参数不同报错；断电不保留缓存，因此 PC 不在超时、重连或重启后自动重发旧命令。过长/非法行丢弃至下一个换行，每轮最多处理 32 个输入字节。

模式与演示计时仅保存在 A 板内存；A 复位/断电重启后默认自动模式，不自动重放之前的手动指令。

ACK 只证明固件执行了输出调用，不证明机械动作成功；command.succeeded 显示“固件已执行”。输出反馈标记为 output 或 servo_command，没有伪造门窗观测。

固件支持 LOCK，但当前 PC 缺少真实关门反馈，保留远程上锁限制。解锁作为演示舵机输出可在没有门位观测时执行，仍不代表门已打开；已有矛盾门位信息会阻止执行。本地自动回锁沿用演示装置逻辑，实际门禁需要位置传感器和相应机械安全设计。

恢复自动 API：POST /api/hardware/automation/fan 或 /light，同样进入持久化队列并等待 ACK。POST /api/sensors/temperature 在 Arduino 模式下改为下发 TEMP_DEMO（按一位小数取值），与风扇控制共用队列；返回 command_id 表示已提交，不代表已经执行。只有收到 A 遥测才更新温度来源/剩余时间。HTTP observations 和门窗模拟上传仍禁用。

### 键盘密码修改

```text
SH1 CMD <id> PIN_CHANGE <old6>:<new6>
SH1 ACK <id> OK
SH1 ACK <id> ERR WRONG_PASSWORD
SH1 ACK <id> ERR STORAGE
```

old6/new6 均为 6 位 ASCII 数字，作为字符串处理，保留前导零。A 验证旧密码，再保存新密码并读回校验；成功后清空键盘当前输入，不触发解锁。格式错误仍为 ERR INVALID，编号复用为 ERR ID_REUSED。短期去重缓存仅保存参数指纹，不保存明文参数；相同编号/参数不会重复写入。串口不回显密码，处理结束清空接收缓冲。

PasswordStore.h 使用 Uno 自带 EEPROM（0～27 字节）保存两份 14 字节记录：提交标记、格式版本、递增版本号、6 位密码和 CRC16。先写非活动槽，最后写提交标记，保留上一份有效记录。重启选择最新的有效记录；修改期间在字节写入之间中断时，可恢复旧记录或完整的新记录。只有整个存储区全为 0xFF 才以原固件初始密码初始化；两个槽均损坏时拒绝密码验证/改密，不静默恢复已知默认密码。本批没有忘记密码或损坏存储的重置接口。

普通复位/断电不清除密码；灯光/温控模式仍按原约定在复位时恢复默认。EEPROM 是本地演示级存储，CRC 不是加密或防篡改措施；串口传输同样未加密。仅成功修改时写配置，相同新旧密码不重复写入。

PC 使用现有 A 串口连接和 ACK 匹配，但配置请求不进入持久化设备队列，也不触发门位反馈限制或门锁输出。密码不进入 SQLite、状态、历史响应和日志。配置请求使用独立随机编号，同一时间只允许一个改密请求，超时/短写/断连均视为结果未确认，不自动重发，需通过键盘核对新密码。原有灯光/温控/门禁命令仍使用既有持久化队列。

HTTP POST /api/hardware/keypad/password 接收 old_password、new_password；后端手动校验并统一错误信息，避免默认参数校验响应回显输入。成功返回 result=succeeded，失败返回 409（旧密码不正确/请求被拒绝）、503（离线/存储校验失败）或 504（结果未确认）。历史以 entity_id=keypad.password 记录 succeeded/failed/unknown，不记录密码或串口帧。

sensor.indoor_temperature 为当前温控采用的温度，attributes.temperature_source 为 demo 或 sensor，并提供 demo_remaining_ms、demo_expires_at。sensor.indoor_temperature_raw 单独保留真实传感器温度；湿度始终取真实传感器。演示温度历史 source=temperature_demo、真实采集 source=arduino，来源变化也会记历史。灯光 brightness 是当前输出，brightness_setting 保存非零亮度设置，关灯不会清空该记忆。

## B：LiveOV7670 UART，2000000 / 8N1

固定 UART_MODE=14、RGB565、320×240，采用该档配套摄像头分频参数 12；PC 接收和启动脚本默认同为 2000000。图像帧头为：

```text
00 04 11 width_low height_low dimensions_and_format xor
```

xor 为 11、width_low、height_low、dimensions_and_format 的异或。dimensions_and_format 的位 0～1 为宽度高 2 位，位 2～3 为高度高 2 位，位 4～7 为格式，RGB565=1。当前帧头为 `00 04 11 40 F0 11 B0`。

调试命令为 `00 length 13 <ASCII text> xor`，length 含 13、不含标记和校验。帧头之后还会出现 Vsync 调试命令，接收器会保留当前帧并跳过它。

本目录 B 固件成功初始化发送 SHCAM READY，失败发送 SHCAM ERROR INIT；翻转写入失败发送 SHCAM ERROR FLIP。PC 收到 READY 后才接收图像，不接受旧固件色块作为照片。

像素为 RGB565 高字节、低字节，但随包 UART 示例改写了校验位，保证像素字节非零。PC 检查这些位，再按传输值转 JPEG；被覆盖的颜色精度无法恢复，不能声称无损图像。当前仅支持该 RGB 模式，更换模式需要同步改动固件和接收范围。

接收器限制最大 320×240，处理短读、校验失败、半帧替换和缓冲上限。重连清空旧帧及解析器，重新等待 READY。15 秒无新完整帧即停止提供旧图拍照或识别。B 若卡在采样等待，需要现场复位，PC 端重连不能自行修复。

2 Mbps 模式在上游示例中标注可能不可靠，必须实测 USB 串口桥、驱动和完整帧校验。仅像素传输下限约 0.768 秒/帧，理论上限约 1.30 FPS，实际更慢；不是高帧率视频。A 板仍为 115200。若回退，必须同时改 B 的模式和 PC 波特率，不能仅改一端。

## USB 语音模块

模块通过板载 CH340 和 Type-C 数据线接入 PC，使用独立串口，参数为 **115200 / 8N1**。模块每识别到一条命令，就输出一行 ASCII 字符串，以 `\r\n` 结束。识别词条在生成模块固件时录入。

| 模块输出 | PC 动作 |
| --- | --- |
| `FAN_ON` | 启动风扇，沿用 A 板的 30 秒手动覆盖 |
| `FAN_OFF` | 关闭风扇，沿用 A 板的 30 秒手动覆盖 |
| `LIGHT_ON` | 开灯并使用记忆亮度 |
| `LIGHT_OFF` | 关灯并保留记忆亮度 |
| `DOOR_OPEN` | 忽略。开门沿用现有门禁流程 |

其他输出会被忽略。命令经现有 A 板队列及 `SH1 CMD`、`SH1 ACK` 流程处理，历史来源为 `voice`。PC 不向语音模块写入数据。断线后会重试打开串口，重连时清空未收完的行。A/B 固件和接线无需变更。

单一线程读取串口，网页、YOLO、手动人脸和拍照共用内存最新 JPEG。frame_id 由 PC 递增，captured_at 是接收完整帧的时间；相同 frame_id 不重复推理，不刷新旧结果时间戳。
