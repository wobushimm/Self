#pragma once
#include <array>
#include <stdint.h>
struct FakeEEPROM {
  std::array<uint8_t,1024> bytes;
  int budget=-1, writes=0;
  FakeEEPROM() { bytes.fill(0xFF); }
  uint8_t read(int index) const { return bytes.at(index); }
  void update(int index,uint8_t value) {
    if(bytes.at(index)==value || budget==0) return;
    if(budget>0) --budget;
    ++writes; bytes.at(index)=value;
  }
};
inline FakeEEPROM EEPROM;
