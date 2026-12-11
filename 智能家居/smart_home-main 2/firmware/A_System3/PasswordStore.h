#ifndef SMART_HOME_PASSWORD_STORE_H
#define SMART_HOME_PASSWORD_STORE_H
#include <EEPROM.h>
#include <stdint.h>
#include <string.h>

// Two 14-byte records. The commit byte is written last; never erase the active
// record while updating. CRC detects corruption, not malicious EEPROM access.
class PasswordStore {
  static const uint8_t SIZE=14, COMMITTED=0xA7;
  char current[7]={0};
  int8_t active=-1;
  uint32_t generation=0;
  bool ready=false;
  static uint16_t crc(const uint8_t *data,uint8_t size) {
    uint16_t value=0xFFFF;
    while(size--) {
      value^=(uint16_t)*data++<<8;
      for(uint8_t bit=0;bit<8;bit++) value=(value&0x8000) ? (value<<1)^0x1021 : value<<1;
    }
    return value;
  }
  static bool read(uint8_t slot,uint8_t *record) {
    for(uint8_t i=0;i<SIZE;i++) record[i]=EEPROM.read(slot*SIZE+i);
    if(record[0]!=COMMITTED || record[1]!=1) return false;
    for(uint8_t i=6;i<12;i++) if(record[i]<'0' || record[i]>'9') return false;
    return crc(record+1,11)==(uint16_t)(record[12] | (uint16_t)record[13]<<8);
  }
  static uint32_t number(const uint8_t *record) {
    uint32_t value=0;
    for(uint8_t i=0;i<4;i++) value|=(uint32_t)record[i+2]<<(8*i);
    return value;
  }
  void select(uint8_t slot,const uint8_t *record) {
    memcpy(current,record+6,6); current[6]=0;
    active=slot; generation=number(record); ready=true;
  }
  bool write(uint8_t slot,uint32_t version,const char *pin) {
    uint8_t record[SIZE]={0}; record[0]=COMMITTED; record[1]=1;
    for(uint8_t i=0;i<4;i++) record[i+2]=(version>>(8*i))&0xFF;
    memcpy(record+6,pin,6);
    uint16_t checksum=crc(record+1,11); record[12]=checksum&0xFF; record[13]=checksum>>8;
    EEPROM.update(slot*SIZE,0); // Invalidate destination first.
    for(uint8_t i=1;i<SIZE;i++) EEPROM.update(slot*SIZE+i,record[i]);
    EEPROM.update(slot*SIZE,COMMITTED);
    uint8_t saved[SIZE];
    bool valid=read(slot,saved) && !memcmp(record,saved,SIZE);
    if(valid) select(slot,saved);
    memset(record,0,sizeof(record)); memset(saved,0,sizeof(saved));
    return valid;
  }
public:
  static bool validPin(const char *pin) {
    if(!pin || strlen(pin)!=6) return false;
    for(uint8_t i=0;i<6;i++) if(pin[i]<'0' || pin[i]>'9') return false;
    return true;
  }
  bool begin(const char *initial) {
    ready=false; active=-1; generation=0; memset(current,0,sizeof(current));
    uint8_t first[SIZE],second[SIZE];
    bool a=read(0,first),b=read(1,second);
    if(a || b) {
      bool newer=b && (!a || (uint32_t)(number(second)-number(first))<0x80000000UL);
      select(newer ? 1 : 0,newer ? second : first);
    } else {
      bool erased=true;
      for(uint8_t i=0;i<SIZE*2;i++) if(EEPROM.read(i)!=0xFF) erased=false;
      // Corrupt initialized storage fails closed; never restore the known default.
      if(erased && validPin(initial)) write(0,1,initial);
    }
    memset(first,0,sizeof(first)); memset(second,0,sizeof(second));
    return ready;
  }
  bool matches(const char *pin) const { return ready && validPin(pin) && !strcmp(current,pin); }
  uint8_t change(const char *oldPin,const char *newPin) {
    if(!validPin(oldPin) || !validPin(newPin)) return 1;
    if(!ready) return 4;
    if(!matches(oldPin)) return 3;
    if(matches(newPin)) return 0;
    return write(active==0 ? 1 : 0,generation+1,newPin) ? 0 : 4;
  }
};
#endif
