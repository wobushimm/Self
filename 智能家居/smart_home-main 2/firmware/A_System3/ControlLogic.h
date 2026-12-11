#ifndef SMART_HOME_CONTROL_LOGIC_H
#define SMART_HOME_CONTROL_LOGIC_H
#include <stdint.h>
// Shared by the sketch and a host regression harness; all clocks wrap safely.
struct ControlLogic {
  bool fan=false, present=false, locked=true, seenPerson=false;
  bool fanManual=false, lightManual=false, temperatureDemo=false;
  uint8_t brightness=0;
  int16_t demoTemperatureTenths=0;
  uint32_t lastPerson=0, unlockedAt=0, fanOverrideAt=0, demoStartedAt=0;
  void unlock(uint32_t now) { if(locked) { locked=false; unlockedAt=now; } }
  void setFan(bool value,uint32_t now) { temperatureDemo=false; fan=value; fanManual=true; fanOverrideAt=now; }
  void restoreFanAutomation() { temperatureDemo=false; fanManual=false; }
  void setLight(uint8_t value,uint32_t) { brightness=value; lightManual=true; }
  void setTemperatureDemo(int16_t value,uint32_t now) {
    demoTemperatureTenths=value; demoStartedAt=now; temperatureDemo=true; fanManual=false;
  }
  uint16_t demoRemaining(uint32_t now) const {
    uint32_t elapsed=(uint32_t)(now-demoStartedAt);
    return temperatureDemo && elapsed<10000 ? 10000-elapsed : 0;
  }
  void tick(uint32_t now,bool pir,bool valid,float temperature,int darkness) {
    if(pir) { seenPerson=true; lastPerson=now; }
    present=seenPerson && (uint32_t)(now-lastPerson)<5000;
    if(!locked && (uint32_t)(now-unlockedAt)>=3000) locked=true;
    if(fanManual && (uint32_t)(now-fanOverrideAt)>=30000) fanManual=false;
    if(temperatureDemo && !demoRemaining(now)) temperatureDemo=false;
    if(!fanManual) {
      float effectiveTemperature=temperatureDemo ? demoTemperatureTenths/10.0f : temperature;
      if(!temperatureDemo && (!present || !valid)) fan=false;
      else if(effectiveTemperature>=30) fan=true;
      else if(effectiveTemperature<=28) fan=false;
    }
    if(!lightManual) {
      if(!present || darkness<40) brightness=0;
      else if(darkness>60 || brightness>0) {
        int scaled=30+(darkness-60)*70/40;
        brightness=scaled<30 ? 30 : scaled>100 ? 100 : scaled;
      }
    }
  }
};
#endif
