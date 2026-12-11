#ifndef SMART_HOME_CONTROL_LOGIC_H
#define SMART_HOME_CONTROL_LOGIC_H
#include <stdint.h>
// Shared by the sketch and a host regression harness; all clocks wrap safely.
struct ControlLogic {
  bool fan=false, present=false, locked=true, seenPerson=false;
  bool fanManual=false, lightManual=false;
  uint8_t brightness=0;
  uint32_t lastPerson=0, unlockedAt=0, fanOverrideAt=0, lightOverrideAt=0;
  void unlock(uint32_t now) { if(locked) { locked=false; unlockedAt=now; } }
  void setFan(bool value,uint32_t now) { fan=value; fanManual=true; fanOverrideAt=now; }
  void setLight(uint8_t value,uint32_t now) { brightness=value; lightManual=true; lightOverrideAt=now; }
  void tick(uint32_t now,bool pir,bool valid,float temperature,int darkness) {
    if(pir) { seenPerson=true; lastPerson=now; }
    present=seenPerson && (uint32_t)(now-lastPerson)<5000;
    if(!locked && (uint32_t)(now-unlockedAt)>=3000) locked=true;
    if(fanManual && (uint32_t)(now-fanOverrideAt)>=30000) fanManual=false;
    if(lightManual && (uint32_t)(now-lightOverrideAt)>=30000) lightManual=false;
    if(!fanManual) {
      if(!present || !valid) fan=false;
      else if(temperature>=30) fan=true;
      else if(temperature<=28) fan=false;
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
