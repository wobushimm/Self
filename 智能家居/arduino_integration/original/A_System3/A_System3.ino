#ifndef SMART_HOME_KEYPAD_PIN
#error "Set SMART_HOME_KEYPAD_PIN to your own quoted six-digit string before compiling this keypad firmware."
#endif
// ==================== 引入库 ====================
#include "DHT.h"
#include <Adafruit_NeoPixel.h>
#include <Servo.h>
#include <U8g2lib.h>
#include <SPI.h>

// ==================== 引脚定义 ====================
#define DHTPIN 3
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

#define FAN_INA 9
#define LED_DATA_PIN 5
#define LED_NUM 8
#define LIGHT_SENSOR A0
#define IR_HUMAN_PIN 2
#define SERVO_PIN 6

// 74HC595 引脚
#define HC595_DS   10
#define HC595_SHCP 12
#define HC595_STCP A3

// 键盘列输入（按实际接线）
byte colPins[4] = {A4, A5, 7, 8};

// 键盘映射
char keys[4][4] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

const String PASSWORD = SMART_HOME_KEYPAD_PIN;
String inputPassword = "";

Adafruit_NeoPixel strip(LED_NUM, LED_DATA_PIN, NEO_GRB + NEO_KHZ800);
Servo doorLock;

// ----- OLED 软件 SPI（引脚按你的接线）-----
// SCK = D13, MOSI = D11, CS = A1, DC = A2, RES = D4
U8G2_SSD1306_128X64_NONAME_1_4W_SW_SPI u8g2(
  U8G2_R0,
  /* clock=*/ 13,
  /* data=*/ 11,
  /* cs=*/ A1,
  /* dc=*/ A2,
  /* reset=*/ 4
);

float currentTemp = 0, currentHumidity = 0;
bool fanRunning = false;
bool lampOpen = false;
byte lampBrightness = 0;
bool havePerson = false;
bool personPresent = false;
unsigned long humanLastTime = 0;
const unsigned long humanDelayOff = 5000;
bool doorLocked = true;
unsigned long doorOpenTime = 0;
const unsigned long doorOpenDuration = 3000;

const float tempOpenThr  = 30.0;
const float tempCloseThr = 28.0;
const int darkOpenThr  = 40;
const int brightCloseThr = 60;

// ==================== 74HC595 写入 ====================
void write595(byte data) {
  digitalWrite(HC595_STCP, LOW);
  shiftOut(HC595_DS, HC595_SHCP, MSBFIRST, data);
  digitalWrite(HC595_STCP, HIGH);
}

// ==================== 键盘扫描 ====================
char getKey() {
  for (int row = 0; row < 4; row++) {
    byte rowData = 0xFF;
    rowData &= ~(1 << row);
    write595(rowData);
    delay(1);
    for (int col = 0; col < 4; col++) {
      if (digitalRead(colPins[col]) == LOW) {
        delay(5);
        if (digitalRead(colPins[col]) == LOW) {
          char keyPressed = keys[row][col];
          while (digitalRead(colPins[col]) == LOW) delay(10);
          return keyPressed;
        }
      }
    }
  }
  return 0;
}

// ==================== 门锁 ====================
void openDoor() {
  if (doorLocked) {
    doorLock.write(0);
    doorLocked = false;
    doorOpenTime = millis();
    Serial.println(F("门已开启"));
  }
}
void lockDoor() {
  if (!doorLocked) {
    doorLock.write(120);
    doorLocked = true;
    Serial.println(F("门已关闭"));
  }
}

// ==================== setup ====================
void setup() {
  Serial.begin(9600); // 硬件串口：既用于USB调试打印，也用于向B板的软串口发送指令
  dht.begin();

  pinMode(FAN_INA, OUTPUT);
  digitalWrite(FAN_INA, LOW);

  strip.begin();
  strip.setBrightness(0);
  strip.show();

  pinMode(IR_HUMAN_PIN, INPUT);

  doorLock.attach(SERVO_PIN);
  doorLock.write(120);
  doorLocked = true;

  // 74HC595 引脚
  pinMode(HC595_DS, OUTPUT);
  pinMode(HC595_SHCP, OUTPUT);
  pinMode(HC595_STCP, OUTPUT);
  digitalWrite(HC595_STCP, LOW);

  // 键盘列输入（上拉）
  for (int i = 0; i < 4; i++) {
    pinMode(colPins[i], INPUT_PULLUP);
  }

  // ----- OLED 初始化（SPI）-----
  u8g2.begin();
  u8g2.setFont(u8g2_font_ncenB08_tr);
  u8g2.clearBuffer();
  u8g2.setCursor(0, 20);
  u8g2.print(F("System Ready"));
  u8g2.sendBuffer();

  Serial.println(F("===== 智能家居主控系统启动 ====="));
}

// ==================== loop ====================
void loop() {
  // ---- 红外 ----
  havePerson = digitalRead(IR_HUMAN_PIN);
  if (havePerson) humanLastTime = millis();
  personPresent = havePerson && (millis() - humanLastTime <= humanDelayOff);

  // ---- 温湿度 ----
  currentTemp = dht.readTemperature();
  currentHumidity = dht.readHumidity();
  if (isnan(currentTemp) || isnan(currentHumidity)) {
    Serial.println(F("【警告】DHT11读取失败！"));
    delay(1000);
    return;
  }

  // ---- 风扇 ----
  if (!personPresent) {
    digitalWrite(FAN_INA, LOW);
    fanRunning = false;
  } else {
    if (currentTemp >= tempOpenThr) {
      digitalWrite(FAN_INA, HIGH);
      fanRunning = true;
    } else if (currentTemp <= tempCloseThr) {
      digitalWrite(FAN_INA, LOW);
      fanRunning = false;
    }
  }

  // ---- 灯光 ----
  int rawLight = analogRead(LIGHT_SENSOR);
  int darkLevel = map(rawLight, 0, 1023, 100, 0);
  darkLevel = constrain(darkLevel, 0, 100); // 修正了这里的参数顺序

  if (!personPresent) {
    lampBrightness = 0;
    lampOpen = false;
  } else {
    if (darkLevel > darkOpenThr) {
      lampOpen = true;
      lampBrightness = map(darkLevel, darkOpenThr, 100, 30, 255);
      lampBrightness = constrain(lampBrightness, 30, 255);
    } else if (darkLevel < brightCloseThr) {
      lampOpen = false;
      lampBrightness = 0;
    }
  }

  strip.setBrightness(lampBrightness);
  for (int i = 0; i < LED_NUM; i++) {
    strip.setPixelColor(i, lampBrightness > 0 ? strip.Color(255,255,255) : strip.Color(0,0,0));
  }
  strip.show();

  // ---- 键盘 ----
  char key = getKey();
  if (key) {
    if (key >= '0' && key <= '9') {
      inputPassword += key;
      if (inputPassword.length() > 6) inputPassword = "";
    } else if (key == '#') {
      if (inputPassword == PASSWORD) {
        openDoor();
      } else {
        Serial.println(F("密码错误"));
        inputPassword = "";
      }
    } else if (key == '*') {
      inputPassword = "";
      Serial.println(F("已清空"));
    }
  }

  if (!doorLocked && (millis() - doorOpenTime > doorOpenDuration)) {
    lockDoor();
  }

  // ---- OLED 显示 ----
  u8g2.firstPage();
  do {
    u8g2.setCursor(0, 15);
    u8g2.print(F("T:"));
    u8g2.print(currentTemp, 1);
    u8g2.print(F("C H:"));
    u8g2.print(currentHumidity, 0);
    u8g2.print(F("%"));
    u8g2.setCursor(0, 35);
    u8g2.print(F("暗度:"));
    u8g2.print(darkLevel);
    u8g2.print(F("%"));
    u8g2.setCursor(0, 55);
    u8g2.print(F("门:"));
    u8g2.print(doorLocked ? F("锁") : F("开"));
    u8g2.print(F(" 人:"));
    u8g2.print(personPresent ? F("有") : F("无"));
  } while ( u8g2.nextPage() );

  // ---- 串口调试（完整信息） ----
  Serial.print(F("红外:"));
  Serial.print(havePerson ? 1 : 0);
  Serial.print(F(" 人员:"));
  Serial.print(personPresent ? F("有") : F("无"));
  Serial.print(F(" 温度:"));
  Serial.print(currentTemp);
  Serial.print(F("℃ 风扇:"));
  Serial.print(fanRunning ? F("开") : F("关"));
  Serial.print(F(" 暗度:"));
  Serial.print(darkLevel);
  Serial.print(F("% 灯:"));
  Serial.print(lampOpen ? F("开") : F("关"));
  Serial.print(F(" 亮度:"));
  Serial.print(lampBrightness);
  Serial.print(F(" 门:"));
  Serial.print(doorLocked ? F("锁闭") : F("开启"));
  Serial.print(F(" 输入:"));
  Serial.print(inputPassword.length() > 0 ? inputPassword : F("(空)"));
  Serial.println();

  // ========================================================
  // 【新增核心逻辑】：触发B板拍照
  // 条件：红外检测到人 且 温度大于 28度
  // ========================================================
  if (personPresent && currentTemp > 28.0) {
    Serial.println("CAPTURE"); // 通过D1(TX)引脚发送给B板
    delay(2000); // 防止连续疯狂触发拍照，冷却2秒
  }

  delay(300);
}