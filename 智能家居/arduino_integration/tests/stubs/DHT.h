#pragma once
#include "Arduino.h"
#define DHT11 11
struct DHT {
  DHT(int,int) {}
  void begin() {}
  float readTemperature() { return fakeDhtValid ? 31.0f : NAN; }
  float readHumidity() { return fakeDhtValid ? 60.0f : NAN; }
};
