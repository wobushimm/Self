#pragma once
#include "Arduino.h"
#define U8G2_R0 0
#define u8g2_font_6x10_tr 0
struct U8G2_SSD1306_128X64_NONAME_1_4W_SW_SPI {
  U8G2_SSD1306_128X64_NONAME_1_4W_SW_SPI(int,int,int,int,int,int) {}
  void begin() {} void setFont(int) {} void firstPage() {} void setCursor(int,int) {}
  bool nextPage() { return false; }
  template<class T> void print(T) {} void print(float,int) {}
};
