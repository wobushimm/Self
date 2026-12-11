// ============================================================
// B板（最终版）：无限连续刷新画面 + 修正图像颠倒
// ============================================================
#include "setup.h"
#include "Arduino.h"
#include <Wire.h>   // <-- 新增：用于直接向摄像头写寄存器

void setup() {
  // 1. 时钟预分频设置
  CLKPR = 0x80; 
  CLKPR = 0; 

  // 2. 初始化 USB 串口
  Serial.begin(115200); 

  // 3. 初始化摄像头
  initializeScreenAndCamera();

  // =========================================================
  // 【核心修正】写入 OV7670 寄存器 0x1E 来翻转画面
  // 0x1E 寄存器是 MVFP (Mirror/Vertical Flip)
  // =========================================================
  Wire.begin(); // 开启 I2C 通信
  Wire.beginTransmission(0x21); // OV7670 的 I2C 地址
  Wire.write(0x1E);             // 选择 MVFP 寄存器
  Wire.write(0x10);             // 0x10 = 垂直翻转；如果还是反的，改成 0x30 (上下左右全反)
  Wire.endTransmission();
}

void loop() {
  // 死循环直接读帧，疯狂刷新
  processFrame(); 
}
