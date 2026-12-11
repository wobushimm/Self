import tempfile
import time
import unittest
from pathlib import Path
from queue import Empty, Queue
from unittest.mock import Mock

from fastapi.testclient import TestClient

from app.arduino import ArduinoAdapter
from app.config import Settings
from app.device_service import DeviceService
from app.main import create_app
from app.runtime import AppResources
from app.schemas import FanCommand
from app.serial_voice import SerialVoiceModule
from tests.support import TestDetector
from tests.test_serial_protocol import STATE


class ReadPort:
    def __init__(self):
        self.input = Queue()
        self.closed = False

    def read(self, size):
        try:
            return self.input.get(timeout=0.02)
        except Empty:
            return b""

    def close(self):
        self.closed = True


class BoardPort(ReadPort):
    def __init__(self):
        super().__init__()
        self.commands = []

    def write(self, data):
        _, _, token, command = data.decode("ascii").strip().split(maxsplit=3)
        if command == "STATUS":
            self.input.put((STATE + "\r\n").encode("ascii"))
        else:
            self.commands.append(command)
            self.input.put(f"SH1 ACK {token} OK\r\n".encode("ascii"))
        return len(data)


def wait_for(predicate):
    deadline = time.monotonic() + 4
    while time.monotonic() < deadline:
        if predicate():
            return
        time.sleep(0.01)
    raise AssertionError("Timed out waiting for the serial command")


class SerialVoiceTests(unittest.TestCase):
    def test_ignores_partial_and_invalid_frames_and_resets_on_reconnect(self):
        devices = Mock(spec=DeviceService)
        module = SerialVoiceModule("COM5", devices)
        module._receive(b"FAN_")
        module._connected()
        module._receive(b"ON\r\nDOOR_OPEN\r\nFAN_AUTO\r\n\xffFAN_OFF\r\n" + b"X" * 40 + b"FAN_OFF\r\n")
        module._receive(b"FAN_O")
        module._receive(b"FF\r")
        self.assertEqual(devices.mock_calls, [])
        module._receive(b"\n")
        devices.set_fan.assert_called_once_with(FanCommand(power="off"), source="voice")
        self.assertEqual(len(devices.mock_calls), 1)

    def test_port_configuration_is_optional_and_cannot_reuse_a_board_port(self):
        self.assertIsNone(Settings.from_env({}).serial_voice_port)
        self.assertEqual(Settings.from_env({"SMART_HOME_SERIAL_VOICE_PORT": "COM5"}).serial_voice_port, "COM5")
        for board_port in ("serial_a_port", "serial_b_port"):
            with self.subTest(board_port=board_port), self.assertRaisesRegex(ValueError, "separate serial port"):
                Settings(serial_voice_port="com5", **{board_port: "COM5"})

    def test_usb_voice_to_arduino_commands_and_acknowledgements(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            settings = Settings(db_path=root / "demo.db", upload_dir=root / "uploads", runtime_dir=root / "runtime",
                                hardware_backend="arduino", serial_a_port="COM3", serial_voice_port="COM5",
                                preload_yolo=False)
            voice_port, board_port = ReadPort(), BoardPort()
            voice_connections = []

            def open_voice(port, baudrate):
                voice_connections.append((port, baudrate))
                return voice_port

            board = ArduinoAdapter(settings.db_path, settings.serial_a_port, serial_factory=lambda *_: board_port)
            runtime = AppResources(settings, detector=TestDetector(), hardware_adapter=board, voice_serial_factory=open_voice)
            with TestClient(create_app(resources=runtime)) as client:
                wait_for(lambda: board.available and runtime.voice_module.status()["connected"])
                hardware = client.get("/api/hardware/status").json()
                self.assertTrue(hardware["voice_module"]["connected"])
                self.assertEqual(voice_connections, [("COM5", 115200)])

                def wait_for_ack(entity, frame):
                    wait_for(lambda: board_port.commands and board_port.commands[-1] == frame)
                    wait_for(lambda: runtime.hardware.status()["devices"][entity]["command"]["status"] == "succeeded")

                light, fan = "light.living_room", "fan.air_conditioner"
                self.assertEqual(client.post("/api/services/light/set", json={"power": "on", "brightness": 47}).status_code, 200)
                wait_for_ack(light, "LIGHT 47")

                for token, entity, frame in (
                    (b"FAN_ON", fan, "FAN 1"), (b"FAN_OFF", fan, "FAN 0"),
                    (b"LIGHT_OFF", light, "LIGHT 0"), (b"LIGHT_ON", light, "LIGHT 47"),
                ):
                    voice_port.input.put(b"DOOR_OPEN\r\n" + token[:3])
                    voice_port.input.put(token[3:] + b"\r\n")
                    wait_for_ack(entity, frame)

                self.assertEqual(board_port.commands, ["LIGHT 47", "FAN 1", "FAN 0", "LIGHT 0", "LIGHT 47"])
                history = client.get("/api/history").json()
                self.assertEqual(sum(item["source"] == "voice" for item in history["commands"]), 4)
                self.assertEqual(sum(item["source"] == "voice" for item in history["history"]), 4)
            self.assertTrue(voice_port.closed)
            self.assertTrue(board_port.closed)
