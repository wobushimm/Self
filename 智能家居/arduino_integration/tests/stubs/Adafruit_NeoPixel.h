#pragma once
#include "Arduino.h"
#define NEO_GRB 0
#define NEO_KHZ800 0
struct Adafruit_NeoPixel {
  Adafruit_NeoPixel(int,int,int) {}
  void begin() {} void setBrightness(int) {} void clear() {} void show() {}
  void setPixelColor(int,uint32_t) {}
  uint32_t Color(int r,int g,int b) { return (r<<16)|(g<<8)|b; }
};
