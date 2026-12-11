#pragma once
#include "Arduino.h"
#define NEO_GRB 0
#define NEO_KHZ800 0
struct Adafruit_NeoPixel {
  uint32_t pixels[8]={};
  unsigned showCount=0;
  Adafruit_NeoPixel(int,int,int) {}
  void begin() {} void setBrightness(int) {} void clear() {} void show() { ++showCount; }
  void setPixelColor(int index,uint32_t color) { pixels[index]=color; }
  uint32_t Color(int r,int g,int b) { return (r<<16)|(g<<8)|b; }
};
