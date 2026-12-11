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
  logic.tick(37000,false,false,0,0); assert(!logic.fan && !logic.brightness && !logic.fanManual);
  logic.unlock(0xFFFFFF00u);
  logic.tick((uint32_t)(0xFFFFFF00u+3000u),false,false,0,0); assert(logic.locked);

  setup(); run(1000);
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
  std::cout<<"Firmware behavioral regression checks passed\n";
}
