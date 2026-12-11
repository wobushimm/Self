#include "stubs/Arduino.h"
#include <assert.h>
#include <iostream>
#include "../firmware/A_System3/A_System3.ino"

void run(uint32_t duration) { for(uint32_t i=0;i<duration;i++) { ++fakeNow; loop(); } }
void send(const std::string &line) { Serial.input+=line+'\n'; run(40); }
void key(char value) {
  for(int row=0;row<4;row++) for(int col=0;col<4;col++) if(KEYS[row][col]==value) { fakeKeyRow=row; fakeKeyCol=col; }
  run(80); fakeKeyRow=-1; run(80);
}
int main() {
  PasswordStore store;
  assert(store.begin("123456") && store.matches("123456"));
  assert(store.change("999999","001234")==3);
  assert(store.change("123456","bad")==1);
  assert(store.change("123456","001234")==0 && store.matches("001234"));
  PasswordStore rebooted; assert(rebooted.begin("123456") && rebooted.matches("001234") && !rebooted.matches("123456"));
  auto persisted=EEPROM.bytes;
  for(int cut=0;cut<=16;cut++) {
    EEPROM.bytes=persisted; EEPROM.budget=-1;
    PasswordStore before; assert(before.begin("123456"));
    EEPROM.budget=cut; before.change("001234","567890"); EEPROM.budget=-1;
    PasswordStore after; assert(after.begin("123456"));
    assert(after.matches("001234") || after.matches("567890"));
    assert(!after.matches("123456")); // Never fall back to the known default during an interrupted update.
  }
  EEPROM.bytes=persisted;
  EEPROM.bytes[14+6]^=1; // Damaged newest copy falls back to the previous committed record.
  PasswordStore damaged; assert(damaged.begin("123456") && damaged.matches("123456"));
  EEPROM.bytes[0]=0; EEPROM.bytes[14]=0;
  assert(!damaged.begin("123456") && !damaged.matches("123456"));
  EEPROM=FakeEEPROM(); // Existing sketch tests start with a fresh board.
  ControlLogic logic;
  logic.tick(0,false,true,31,90); assert(!logic.present && !logic.fan && !logic.brightness);
  logic.tick(100,true,true,31,70); assert(logic.present && logic.fan && logic.brightness);
  logic.tick(5099,false,true,29,50); assert(logic.present && logic.fan && logic.brightness);
  logic.tick(5100,false,true,29,50); assert(!logic.present && !logic.fan && !logic.brightness);
  logic.tick(6000,true,true,29,50); assert(!logic.fan && !logic.brightness);
  logic.tick(6010,true,true,30,61); assert(logic.fan && logic.brightness);
  logic.tick(6020,true,true,28,39); assert(!logic.fan && !logic.brightness);
  logic.setFan(true,7000); logic.setLight(80,7000);
  logic.tick(36999,false,false,0,0); assert(logic.fan && logic.brightness==80);
  logic.tick(37000,false,false,0,0); assert(!logic.fan && logic.brightness==80 && !logic.fanManual && logic.lightManual);
  logic.lightManual=false;
  logic.tick(37001,false,true,25,90); assert(!logic.brightness && !logic.lightManual);
  logic.tick(37002,true,true,25,90); assert(logic.brightness && !logic.lightManual);
  logic.setLight(0,37003);
  logic.tick(80000,true,true,35,100); assert(!logic.brightness && logic.lightManual);
  logic.setTemperatureDemo(350,90000);
  logic.tick(99999,false,false,0,100); assert(logic.fan && logic.temperatureDemo && logic.demoRemaining(99999)==1);
  logic.tick(100000,false,false,0,100); assert(!logic.fan && !logic.temperatureDemo);
  logic.setTemperatureDemo(350,110000); logic.tick(110000,false,true,20,0); assert(logic.fan);
  logic.setTemperatureDemo(250,115000); logic.tick(115000,false,true,40,0); assert(!logic.fan);
  logic.tick(124999,false,true,40,0); assert(!logic.fan && logic.temperatureDemo);
  logic.tick(125000,true,true,40,0); assert(logic.fan && !logic.temperatureDemo);
  logic.setTemperatureDemo(350,0xFFFFFF00u);
  logic.tick((uint32_t)(0xFFFFFF00u+9999u),false,false,0,0); assert(logic.temperatureDemo && logic.fan);
  logic.tick((uint32_t)(0xFFFFFF00u+10000u),false,false,0,0); assert(!logic.temperatureDemo && !logic.fan);
  logic.setTemperatureDemo(350,1000); logic.setFan(false,1001);
  logic.tick(1002,false,true,40,0); assert(!logic.temperatureDemo && logic.fanManual && !logic.fan);
  logic.unlock(0xFFFFFF00u);
  logic.tick((uint32_t)(0xFFFFFF00u+3000u),false,false,0,0); assert(logic.locked);

  setup(); run(1000);
  fakePir=1; fakeAdc=900; run(150); assert(darkness>=87 && control.brightness>0 && !control.lightManual);
  fakeAdc=500; run(150); assert(control.brightness>0);
  fakeAdc=100; run(150); assert(darkness<=10 && !control.brightness && !control.lightManual);
  fakeAdc=500; run(150); assert(!control.brightness);
  fakePir=0; fakeAdc=200; run(5100);
  send("SH1 CMD light1 LIGHT 80"); assert(control.lightManual && control.brightness==80 && displayedBrightness==80);
  unsigned shows=strip.showCount;
  send("SH1 CMD light2 LIGHT 25");
  assert(control.brightness==25 && displayedBrightness==25 && strip.showCount>shows && strip.pixels[0]==0x3f3f3f);
  run(31000); assert(control.brightness==25 && control.lightManual);
  send("SH1 CMD light3 LIGHT 0"); assert(!control.brightness && control.lightManual);
  send("SH1 CMD light4 LIGHT 60"); assert(control.brightness==60 && strip.pixels[0]==0x999999);
  send("SH1 CMD light5 LIGHT_AUTO"); assert(!control.lightManual && !control.brightness);
  fakePir=1; fakeAdc=900; run(150); assert(control.brightness>0 && !control.lightManual);
  fakePir=0; run(5100); assert(!control.brightness && !control.lightManual);
  fakePir=1; run(150); assert(control.brightness>0 && !control.lightManual);
  fakePir=0; fakeDhtValid=false;
  send("SH1 CMD demo1 TEMP_DEMO 350"); assert(control.fan && control.temperatureDemo);
  run(6000); send("SH1 CMD demo1 TEMP_DEMO 350"); // Duplicate must not extend the ten-second deadline.
  run(4050); assert(!control.temperatureDemo && !control.fan);
  send("SH1 CMD badDemo TEMP_DEMO 601"); assert(!control.temperatureDemo);
  assert(Serial.output.find("SH1 ACK badDemo ERR INVALID")!=std::string::npos);
  assert(Serial.output.find("SH1 HELLO A 1")!=std::string::npos);
  send("SH1 CMD test1 UNLOCK"); assert(!control.locked);
  fakeDhtValid=false; fakeKeyRow=0; fakeKeyCol=0;
  run(4000); assert(control.locked && doorLock.angle==120); // Held key and DHT failure cannot prevent relock.
  fakeKeyRow=-1; run(100);
  send("SH1 CMD test1 UNLOCK"); assert(control.locked); // Duplicate does not execute again.
  assert(Serial.output.find("SH1 ACK test1 OK")!=std::string::npos);
  send("SH1 CMD test1 FAN 1");
  assert(Serial.output.find("SH1 ACK test1 ERR ID_REUSED")!=std::string::npos);
  send(std::string(200,'x')); send("SH1 CMD status STATUS");
  assert(Serial.output.find("SH1 ACK status OK")!=std::string::npos);
  enteredLength=0; entered[0]=0;
  for(const char *p=PASSWORD;*p;p++) key(*p);
  key('#'); assert(!control.locked && enteredLength==0 && entered[0]==0);
  assert(Serial.output.find(PASSWORD)==std::string::npos);
  run(3100); assert(control.locked);
  enteredLength=2; memcpy(entered,"12",3);
  std::string change="SH1 CMD pin1 PIN_CHANGE "+std::string(PASSWORD)+":001234";
  send(change); assert(control.locked && !enteredLength && keypadPassword.matches("001234"));
  int writes=EEPROM.writes;
  send(change); assert(EEPROM.writes==writes); // ACK retry is idempotent, even though old PIN is now invalid.
  send("SH1 CMD pin1 PIN_CHANGE 999999:567890");
  assert(Serial.output.find("SH1 ACK pin1 ERR ID_REUSED")!=std::string::npos);
  send("SH1 CMD pin2 PIN_CHANGE 999999:567890");
  assert(Serial.output.find("SH1 ACK pin2 ERR WRONG_PASSWORD")!=std::string::npos);
  assert(Serial.output.find(PASSWORD)==std::string::npos && Serial.output.find("001234")==std::string::npos);
  for(char c:lineBuffer) assert(c==0);
  for(const char *p=PASSWORD;*p;p++) key(*p); key('#'); assert(control.locked);
  keypadPassword.begin(PASSWORD); // Reboot/load does not restore the compiled default.
  for(const char *p="001234";*p;p++) key(*p); key('#'); assert(!control.locked);
  std::cout<<"Firmware behavioral regression checks passed\n";
}
