#ifndef SMART_HOME_KEYPAD_PIN
#error "Set SMART_HOME_KEYPAD_PIN to your own quoted six-digit string before compiling this keypad firmware."
#endif
// Derived from hardware team's A_System3; protocol and changes: docs/protocol.md.
#include <DHT.h>
#include <Adafruit_NeoPixel.h>
#include <Servo.h>
#include <U8g2lib.h>
#include "ControlLogic.h"
#include "PasswordStore.h"
const uint8_t FAN_PIN=9,PIR_PIN=2,LIGHT_PIN=A0,SERVO_PIN=6,DS=10,SHCP=12,STCP=A3;
const uint8_t COLS[4]={A4,A5,7,8};
const char KEYS[4][4]={{'1','2','3','A'},{'4','5','6','B'},{'7','8','9','C'},{'*','0','#','D'}};
// Initial PIN for erased EEPROM only. Saved changes survive reset. Never print digits.
const char PASSWORD[]=SMART_HOME_KEYPAD_PIN;
DHT dht(3,DHT11);
Adafruit_NeoPixel strip(8,5,NEO_GRB+NEO_KHZ800);
Servo doorLock;
U8G2_SSD1306_128X64_NONAME_1_4W_SW_SPI oled(U8G2_R0,13,11,A1,A2,4);
ControlLogic control;
PasswordStore keypadPassword;
float temperature=0,humidity=0;
bool dhtValid=false,pir=false,sampledDht=false;
int rawLight=0,darkness=0;
uint32_t lastDht=0,lastSample=0,lastState=0,lastDisplay=0,sequence=0;
uint8_t displayedBrightness=255,enteredLength=0,lineLength=0,nextReceipt=0;
char entered[7]={0},lineBuffer[96];
bool discardLine=false;
struct Receipt { char id[25]; char signature[25]; uint8_t result; };
Receipt receipts[4]={};

void writeRows(uint8_t data) {
  digitalWrite(STCP,LOW); shiftOut(DS,SHCP,MSBFIRST,data); digitalWrite(STCP,HIGH);
}
void applyOutputs() {
  digitalWrite(FAN_PIN,control.fan ? HIGH : LOW);
  doorLock.write(control.locked ? 120 : 0);
  if(displayedBrightness!=control.brightness) {
    displayedBrightness=control.brightness;
    uint8_t value=(uint16_t)control.brightness*255/100;
    for(uint8_t i=0;i<8;i++) strip.setPixelColor(i,strip.Color(value,value,value));
    strip.show();
  }
}
void sendState() {
  uint16_t demoRemaining=control.demoRemaining(millis());
  Serial.print(F("SH1 STATE ")); Serial.print(++sequence);
  Serial.print(' '); Serial.print(millis());
  Serial.print(' '); Serial.print(dhtValid ? 1 : 0);
  Serial.print(' '); if(dhtValid) Serial.print(temperature,1); else Serial.print(F("nan"));
  Serial.print(' '); if(dhtValid) Serial.print(humidity,1); else Serial.print(F("nan"));
  Serial.print(' '); Serial.print(pir ? 1 : 0);
  Serial.print(' '); Serial.print(control.present ? 1 : 0);
  Serial.print(' '); Serial.print(rawLight);
  Serial.print(' '); Serial.print(darkness);
  Serial.print(' '); Serial.print(control.fan ? 1 : 0);
  Serial.print(' '); Serial.print(control.brightness);
  Serial.print(' '); Serial.print(control.locked ? 1 : 0);
  Serial.print(' '); Serial.print(control.fanManual ? 'M' : 'A');
  Serial.print(' '); Serial.print(control.lightManual ? 'M' : 'A');
  Serial.print(' '); if(demoRemaining) Serial.print(control.demoTemperatureTenths/10.0f,1); else Serial.print(F("nan"));
  Serial.print(' '); Serial.println(demoRemaining);
  lastState=millis();
}
void sendAck(const char *id,uint8_t result) {
  Serial.print(F("SH1 ACK ")); Serial.print(id);
  Serial.println(result==0 ? F(" OK") : result==1 ? F(" ERR INVALID") : result==2 ? F(" ERR ID_REUSED")
                 : result==3 ? F(" ERR WRONG_PASSWORD") : F(" ERR STORAGE"));
}
bool validId(const char *id) {
  if(!id || !*id || strlen(id)>24) return false;
  for(const char *p=id;*p;p++) if(!isalnum((unsigned char)*p) && *p!='_' && *p!='-') return false;
  return true;
}
void handleCommand(char *line) {
  char *cursor;
  char *prefix=strtok_r(line," ",&cursor),*kind=strtok_r(NULL," ",&cursor);
  char *id=strtok_r(NULL," ",&cursor),*op=strtok_r(NULL," ",&cursor);
  char *arg=strtok_r(NULL," ",&cursor),*extra=strtok_r(NULL," ",&cursor);
  if(!prefix || strcmp(prefix,"SH1") || !kind || strcmp(kind,"CMD") || !validId(id)) return;
  char signature[25];
  if(op && !strcmp(op,"PIN_CHANGE")) {
    // Keep only an argument fingerprint in the short-lived dedup cache.
    uint32_t fingerprint=2166136261UL;
    if(arg) for(const char *p=arg;*p;p++) { fingerprint^=(uint8_t)*p; fingerprint*=16777619UL; }
    snprintf(signature,sizeof(signature),"PIN_CHANGE %08lx",(unsigned long)fingerprint);
  } else snprintf(signature,sizeof(signature),"%s %s",op ? op : "",arg ? arg : "");
  for(uint8_t i=0;i<4;i++) if(!strcmp(receipts[i].id,id)) {
    sendAck(id,strcmp(receipts[i].signature,signature) || extra ? 2 : receipts[i].result); return;
  }
  uint8_t result=1;
  uint32_t now=millis();
  if(op && !extra) {
    if(!strcmp(op,"PIN_CHANGE") && arg && strlen(arg)==13 && arg[6]==':') {
      arg[6]=0; result=keypadPassword.change(arg,arg+7); arg[6]=':';
      memset(entered,0,sizeof(entered)); enteredLength=0;
    } else if(!strcmp(op,"FAN") && arg && (!strcmp(arg,"0") || !strcmp(arg,"1"))) {
      control.setFan(!strcmp(arg,"1"),now); result=0;
    } else if(!strcmp(op,"LIGHT") && arg && *arg) {
      char *end; long value=strtol(arg,&end,10);
      if(!*end && value>=0 && value<=100) { control.setLight(value,now); result=0; }
    } else if(!strcmp(op,"TEMP_DEMO") && arg && *arg) {
      char *end; long value=strtol(arg,&end,10);
      if(!*end && value>=-200 && value<=600) { control.setTemperatureDemo(value,now); result=0; }
    } else if(!arg) {
      if(!strcmp(op,"UNLOCK")) { control.unlock(now); result=0; }
      else if(!strcmp(op,"LOCK")) { control.locked=true; result=0; }
      else if(!strcmp(op,"FAN_AUTO")) { control.restoreFanAutomation(); result=0; }
      else if(!strcmp(op,"LIGHT_AUTO")) { control.lightManual=false; result=0; }
      else if(!strcmp(op,"STATUS")) result=0;
    }
  }
  Receipt &receipt=receipts[nextReceipt]; nextReceipt=(nextReceipt+1)%4;
  strncpy(receipt.id,id,sizeof(receipt.id)-1);
  strncpy(receipt.signature,signature,sizeof(receipt.signature)-1);
  receipt.result=result;
  control.tick(now,pir,dhtValid,temperature,darkness); applyOutputs();
  sendAck(id,result); // Firmware execution acknowledgement, not physical position feedback.
  sendState();
}
void pollSerial() {
  for(uint8_t count=0;count<32 && Serial.available();count++) {
    char c=Serial.read();
    if(c=='\r') continue;
    if(c=='\n') {
      if(!discardLine) { lineBuffer[lineLength]=0; handleCommand(lineBuffer); }
      memset(lineBuffer,0,sizeof(lineBuffer));
      lineLength=0; discardLine=false;
    } else if((uint8_t)c<32 || (uint8_t)c>126 || lineLength>=sizeof(lineBuffer)-1) discardLine=true;
    else if(!discardLine) lineBuffer[lineLength++]=c;
  }
}
void handleKey(char key,uint32_t now) {
  if(key>='0' && key<='9') {
    if(enteredLength<6) { entered[enteredLength++]=key; entered[enteredLength]=0; }
    else { enteredLength=0; entered[0]=0; }
  } else if(key=='#') {
    if(keypadPassword.matches(entered)) control.unlock(now);
    enteredLength=0; memset(entered,0,sizeof(entered));
  } else if(key=='*') { enteredLength=0; memset(entered,0,sizeof(entered)); }
}
void pollKeypad(uint32_t now) {
  static uint8_t row=0,count=0;
  static char scanned=0,raw=0,candidate=0,stable=0;
  static uint32_t changed=0,lastRow=0;
  if((uint32_t)(now-lastRow)<2) return;
  lastRow=now;
  for(uint8_t col=0;col<4;col++) if(digitalRead(COLS[col])==LOW) { scanned=KEYS[row][col]; count++; }
  row=(row+1)%4;
  if(row==0) { raw=count==1 ? scanned : 0; scanned=0; count=0; }
  writeRows(0xFF & ~(1<<row));
  if(raw!=candidate) { candidate=raw; changed=now; }
  if((uint32_t)(now-changed)>=25 && candidate!=stable) {
    stable=candidate; if(stable) handleKey(stable,now);
  }
}
void drawDisplay() {
  oled.firstPage();
  do {
    oled.setCursor(0,12); oled.print(F("T:"));
    if(control.temperatureDemo) { oled.print(control.demoTemperatureTenths/10.0f,1); oled.print('D'); }
    else if(dhtValid) oled.print(temperature,1); else oled.print(F("ERR"));
    oled.print(F(" H:")); if(dhtValid) oled.print(humidity,0); else oled.print(F("ERR"));
    oled.setCursor(0,28); oled.print(F("Dark:")); oled.print(darkness);
    oled.print(F(" PIR:")); oled.print(control.present ? 1 : 0);
    oled.setCursor(0,44); oled.print(F("Servo:")); oled.print(control.locked ? F("LOCK") : F("OPEN"));
    oled.setCursor(0,60); oled.print(F("Input:")); for(uint8_t i=0;i<enteredLength;i++) oled.print('*');
  } while(oled.nextPage());
}
void setup() {
  keypadPassword.begin(PASSWORD);
  Serial.begin(115200);
  pinMode(FAN_PIN,OUTPUT); digitalWrite(FAN_PIN,LOW); pinMode(PIR_PIN,INPUT);
  pinMode(DS,OUTPUT); pinMode(SHCP,OUTPUT); pinMode(STCP,OUTPUT);
  for(uint8_t i=0;i<4;i++) pinMode(COLS[i],INPUT_PULLUP);
  writeRows(0xFE); strip.begin(); strip.setBrightness(255); strip.clear(); strip.show();
  doorLock.attach(SERVO_PIN); doorLock.write(120);
  dht.begin(); oled.begin(); oled.setFont(u8g2_font_6x10_tr);
  Serial.println(F("SH1 HELLO A 1"));
}
void loop() {
  uint32_t now=millis(); pir=digitalRead(PIR_PIN)==HIGH;
  control.tick(now,pir,dhtValid,temperature,darkness); // Relock never depends on DHT success.
  applyOutputs(); pollSerial(); pollKeypad(now);
  if(!sampledDht || (uint32_t)(now-lastDht)>=2000) {
    lastDht=now; sampledDht=true;
    temperature=dht.readTemperature(); humidity=dht.readHumidity();
    dhtValid=!isnan(temperature) && !isnan(humidity) && temperature>=0 && temperature<=50 && humidity>=0 && humidity<=100;
  }
  if((uint32_t)(now-lastSample)>=100) {
    lastSample=now; rawLight=analogRead(LIGHT_PIN);
    // Hardware verified: covering the sensor raises ADC, so higher means darker.
    darkness=constrain(map(rawLight,0,1023,0,100),0,100);
  }
  now=millis(); control.tick(now,pir,dhtValid,temperature,darkness); applyOutputs();
  if((uint32_t)(now-lastState)>=1000) sendState();
  if((uint32_t)(now-lastDisplay)>=500) { lastDisplay=now; drawDisplay(); }
}
