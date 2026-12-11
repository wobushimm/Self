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

  // ExampleUart.cpp owns the single UART configuration: mode 5 / 500000 baud.
  initializeScreenAndCamera();
  if(!cameraInitialized) return;

  // =========================================================
  // 【核心修正】写入 OV7670 寄存器 0x1E 来翻转画面
  // 0x1E 寄存器是 MVFP (Mirror/Vertical Flip)
  // =========================================================
  // The camera library already initialized Wire.
  Wire.beginTransmission(0x21); // OV7670 的 I2C 地址
  Wire.write(0x1E);             // 选择 MVFP 寄存器
  Wire.write(0x10);             // 0x10 = 垂直翻转；如果还是反的，改成 0x30 (上下左右全反)
  if(Wire.endTransmission()!=0) {
    cameraInitialized=false;
    commandDebugPrint("SHCAM ERROR FLIP");
  }
}

void loop() {
  if(cameraInitialized) processFrame();
  else delay(100); // No fabricated image after camera initialization failure.
}
