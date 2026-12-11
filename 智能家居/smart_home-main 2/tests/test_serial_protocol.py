import io
import unittest
from PIL import Image

from app.serial_protocol import CameraParser, LineParser, parse_telemetry
from app.serial_camera import SerialCameraClient, encode_jpeg


def command(body):
    checksum = 0
    for byte in body:
        checksum ^= byte
    return bytes([0, len(body)]) + body + bytes([checksum])


READY = command(b"\x13SHCAM READY")
HEADER = command(bytes([0x11, 2, 1, 0x10]))
# Valid encoded RGB565 bytes, following the vendor's parity-bit transforms.
PIXELS = bytes([0xF0, 0x01, 0x08, 0x01])
PACKET = HEADER + command(b"\x13Vsync") + PIXELS + command(b"\x13Frame 1")
STATE = "SH1 STATE 1 1000 1 31.0 60.0 1 1 200 80 1 65 0 A M"


class ProtocolTests(unittest.TestCase):
    def test_line_chunks_oversize_and_recovery(self):
        parser = LineParser(12)
        self.assertEqual(parser.feed(b"SH1 HE"), [])
        self.assertEqual(parser.feed(b"LLO\r\n"), ["SH1 HELLO"])
        self.assertEqual(parser.feed(b"x" * 10000 + b"\nok\n"), ["ok"])
        self.assertLessEqual(len(parser.buffer), 12)

    def test_state_valid_and_failure_markers(self):
        state = parse_telemetry(STATE)
        self.assertEqual((state.temperature, state.humidity, state.light_mode), (31, 60, "M"))
        state = parse_telemetry(STATE.replace("1 31.0 60.0", "0 nan nan"))
        self.assertFalse(state.valid)
        self.assertIsNone(state.temperature)
        for invalid in (STATE + " extra", STATE.replace("31.0", "inf"), STATE.replace("60.0", "101"), STATE.replace(" A M", " X M")):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                parse_telemetry(invalid)

    def test_bytewise_camera_input_preserves_vsync_metadata(self):
        parser = CameraParser()
        frames = []
        for byte in READY + PACKET:
            frames.extend(parser.feed(bytes([byte])))
        self.assertEqual(len(frames), 1)
        self.assertEqual(frames[0].pixels, PIXELS)
        image = Image.open(io.BytesIO(encode_jpeg(frames[0])))
        self.assertEqual(image.size, (2, 1))

    def test_demo_telemetry_is_separate_from_real_sample_and_strictly_bounded(self):
        sample = parse_telemetry(STATE + " 35.5 10000")
        self.assertEqual((sample.temperature, sample.demo_temperature, sample.demo_remaining_ms), (31, 35.5, 10000))
        self.assertIsNone(parse_telemetry(STATE + " nan 0").demo_temperature)
        sample = parse_telemetry(STATE.replace("1 31.0 60.0", "0 nan nan") + " -20 1")
        self.assertFalse(sample.valid)
        self.assertEqual(sample.demo_temperature, -20)
        for suffix in (" inf 1", " 35 0", " nan 1", " 61 100", " 35 10001", " 35 -1"):
            with self.subTest(suffix=suffix), self.assertRaises(ValueError):
                parse_telemetry(STATE + suffix)

    def test_requires_handshake_and_rejects_checksum_and_pixel_errors(self):
        parser = CameraParser()
        self.assertEqual(parser.feed(PACKET), [])
        parser.feed(READY)
        corrupt = bytearray(HEADER); corrupt[-1] ^= 1
        self.assertEqual(parser.feed(corrupt + PIXELS), [])
        self.assertEqual(parser.feed(HEADER + b"\xf8\x01\x08\x01"), [])
        self.assertEqual(len(parser.feed(PACKET)), 1)

    def test_truncated_frame_resync_and_dimension_bounds(self):
        parser = CameraParser()
        parser.feed(READY + HEADER + PIXELS[:2])
        self.assertEqual(len(parser.feed(PACKET)), 1)
        self.assertGreater(parser.dropped, 0)
        huge = command(bytes([0x11, 255, 255, 0x1F]))
        self.assertEqual(parser.feed(huge + b"\x01" * 1000000), [])
        self.assertLess(len(parser.buffer), 260)
        self.assertLessEqual(len(parser.pixels), 320 * 240 * 2)

    def test_reset_error_and_stale_frames_are_not_served(self):
        client = SerialCameraClient(None)
        with self.assertRaises(RuntimeError): client.fetch_camera_frame()
        client._receive(READY + PACKET)
        first = client.fetch_camera_frame()
        self.assertEqual(first.frame_id, 1)
        from dataclasses import replace
        client.latest = replace(first, captured_at=0.0)
        with self.assertRaises(RuntimeError): client.fetch_camera_frame()
        client._receive(command(b"\x13SHCAM ERROR INIT"))
        with self.assertRaises(RuntimeError): client.fetch_camera_frame()
        client._reset()
        client._receive(PACKET)
        with self.assertRaises(RuntimeError): client.fetch_camera_frame()

    def test_full_qvga_dimensions_and_arbitrary_usb_chunks(self):
        parser = CameraParser()
        header = command(bytes([0x11, 64, 240, 0x11]))
        pixels = PIXELS * (320 * 240 // 2)
        data = READY + header + command(b"\x13Vsync") + pixels
        frames = []
        for offset in range(0, len(data), 137):
            frames.extend(parser.feed(data[offset:offset + 137]))
        self.assertEqual([(f.width, f.height, len(f.pixels)) for f in frames], [(320, 240, 153600)])


if __name__ == "__main__":
    unittest.main()
