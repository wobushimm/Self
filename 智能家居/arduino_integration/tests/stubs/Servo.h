#pragma once
struct Servo { int angle=0; void attach(int) {} void write(int value) { angle=value; } };
