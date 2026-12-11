#pragma once
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>
#include <math.h>
#include <algorithm>
#include <sstream>
#include <iomanip>
#include <string>
#define F(s) s
#define HIGH 1
#define LOW 0
#define OUTPUT 1
#define INPUT 0
#define INPUT_PULLUP 2
#define MSBFIRST 1
#define A0 14
#define A1 15
#define A2 16
#define A3 17
#define A4 18
#define A5 19
inline uint32_t fakeNow=0;
inline int fakePir=0,fakeAdc=200,fakeKeyRow=-1,fakeKeyCol=-1;
inline uint8_t fakeRows=0xFE;
inline bool fakeDhtValid=true;
inline uint32_t millis() { return fakeNow; }
inline void delay(uint32_t ms) { fakeNow+=ms; }
inline void pinMode(int,int) {}
inline void digitalWrite(int,int) {}
inline int analogRead(int) { return fakeAdc; }
inline void shiftOut(int,int,int,uint8_t value) { fakeRows=value; }
inline int digitalRead(int pin) {
  if(pin==2) return fakePir;
  const int cols[4]={18,19,7,8};
  return fakeKeyRow>=0 && pin==cols[fakeKeyCol] && !(fakeRows & (1<<fakeKeyRow)) ? LOW : HIGH;
}
inline long map(long x,long inMin,long inMax,long outMin,long outMax) { return (x-inMin)*(outMax-outMin)/(inMax-inMin)+outMin; }
template<class T> inline T constrain(T v,int low,int high) { return std::max<T>(low,std::min<T>(high,v)); }
struct FakeSerial {
  std::string input,output;
  void begin(int) {}
  int available() { return input.size(); }
  char read() { char c=input.front(); input.erase(0,1); return c; }
  template<class T> void print(T v) { std::ostringstream s; s<<v; output+=s.str(); }
  void print(unsigned char v) { print((int)v); }
  void print(float v,int digits) { std::ostringstream s; s<<std::fixed<<std::setprecision(digits)<<v; output+=s.str(); }
  template<class T> void println(T v) { print(v); output+='\n'; }
};
inline FakeSerial Serial;
