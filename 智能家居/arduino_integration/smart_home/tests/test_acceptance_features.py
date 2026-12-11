from tests.support import IsolatedAppTestCase, JPEG_BYTES
from app.errors import AppError
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

from fastapi.testclient import TestClient

from app import database, face, vision


class AcceptanceFeatureTests(IsolatedAppTestCase):

    def seed_history(self):
        # Insert out of chronological order, including an offset timestamp.
        samples = [
            ("2026-11-14T01:01:00Z", 100),
            ("2026-11-14T00:00:00Z", 10),
            ("2026-11-14T08:30:00+08:00", 30),
            ("2026-11-14T01:00:00Z", 20),
            ("2026-11-13T23:59:00Z", -50),
        ]
        for timestamp, value in samples:
            with patch.object(database, "utc_now_iso", return_value=timestamp):
                database.add_history(self.db_path, "sensor.indoor_temperature", value, {}, "sensor_upload")
                database.add_command(self.db_path, "sensor.indoor_temperature", "set", {}, "gui")
                database.add_face_log(self.db_path, "test", "Test", True, "allow", "test")
        with patch.object(database, "utc_now_iso", return_value="2026-11-14T00:45:00Z"):
            database.add_history(self.db_path, "light.living_room", "on", {"brightness": 80}, "gui")
            database.add_command(self.db_path, "light.living_room", "set", {}, "gui")

    def query_range(self, **extra):
        return self.client.get("/api/history", params={
            "start_time": "2026-11-14T08:00:00+08:00",
            "end_time": "2026-11-14T09:00:00+08:00", **extra,
        })

    def test_history_range_is_inclusive_timezone_aware_and_stats_ignore_limit(self):
        self.seed_history()
        response = self.query_range(limit=1)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(len(data["history"]), 1)
        self.assertEqual(data["history"][0]["value"], 20)
        self.assertEqual(data["summary"]["count"], 4)
        self.assertEqual(data["summary"]["temperature"], {"count": 3, "min": 10, "max": 30, "avg": 20})
        self.assertEqual([item["value"] for item in data["temperature_history"]], [10, 30, 20])
        self.assertEqual(len(data["commands"]), 1)
        self.assertEqual(len(data["face_logs"]), 1)

    def test_history_device_filter_applies_to_records_commands_and_stats(self):
        self.seed_history()
        data = self.query_range(entity_id="light.living_room").json()
        self.assertEqual(data["summary"]["count"], 1)
        self.assertEqual([row["entity_id"] for row in data["history"]], ["light.living_room"])
        self.assertEqual([row["entity_id"] for row in data["commands"]], ["light.living_room"])
        self.assertEqual(data["face_logs"], [])
        self.assertEqual(data["temperature_history"], [])
        self.assertEqual(data["summary"]["temperature"]["count"], 0)
        self.assertIsNone(data["summary"]["temperature"]["avg"])

    def test_empty_range_and_single_sided_ranges(self):
        self.seed_history()
        data = self.client.get("/api/history", params={"start_time": "2027-01-01T00:00:00Z"}).json()
        self.assertEqual(data["history"], [])
        self.assertEqual(data["summary"]["count"], 0)
        self.assertIsNone(data["summary"]["temperature"]["min"])
        data = self.client.get("/api/history", params={"end_time": "2026-11-14T00:00:00Z"}).json()
        self.assertEqual([item["value"] for item in data["history"]], [10, -50])
        self.assertEqual(self.client.get("/api/history").status_code, 200)

    def test_history_rejects_invalid_ranges_limits_dates_and_devices(self):
        for params in [
            {"start_time": "2026-11-15", "end_time": "2026-11-14"},
            {"start_time": "bad-date"}, {"limit": 0}, {"limit": 501},
            {"entity_id": "' OR 1=1 --"},
        ]:
            with self.subTest(params=params):
                self.assertEqual(self.client.get("/api/history", params=params).status_code, 422)

    def test_sensor_observation_preserves_open_locked_door_and_warns_then_clears(self):
        response = self.client.post("/api/sensors/opening", json={"kind": "door", "value": "open"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["warnings"], ["door_open_while_locked"])
        self.assertTrue(response.json()["state"]["attributes"]["lock_conflict"])
        self.assertEqual(database.get_state("binary_sensor.front_door", self.db_path)["value"], "open")
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "locked")
        self.assertEqual(database.list_history(self.db_path)[0]["source"], "sensor_upload")
        closed = self.client.post("/api/sensors/opening", json={"kind": "door", "value": "closed"})
        self.assertEqual(closed.json()["warnings"], [])
        self.assertFalse(closed.json()["state"]["attributes"]["lock_conflict"])

    def test_gui_control_still_cannot_open_locked_door_and_invalid_sensor_is_rejected(self):
        self.assertEqual(self.client.post("/api/services/opening/set", json={"kind": "door", "value": "open"}).status_code, 400)
        self.assertEqual(self.client.post("/api/sensors/opening", json={"kind": "door", "value": "broken"}).status_code, 422)
        self.assertEqual(database.get_state("binary_sensor.front_door", self.db_path)["value"], "closed")

    def test_snapshot_saves_unique_photos_and_records_without_inference_or_unlock(self):
        frame = SimpleNamespace(content=JPEG_BYTES, media_type="image/jpeg")
        with patch.object(self.runtime.camera, "fetch_camera_frame", return_value=frame), \
             patch.object(self.runtime.detector, "detect_objects", side_effect=AssertionError("must not infer")), \
             patch.object(self.runtime, "get_face_engine", side_effect=AssertionError("must not recognize")):
            first = self.client.post("/api/camera/snapshot")
            second = self.client.post("/api/camera/snapshot")
        self.assertEqual(first.status_code, 200)
        self.assertEqual(second.status_code, 200)
        a, b = first.json(), second.json()
        self.assertNotEqual(a["image_id"], b["image_id"])
        self.assertNotEqual(a["filename"], b["filename"])
        self.assertEqual((self.uploads / a["filename"]).read_bytes(), frame.content)
        self.assertEqual(database.get_image(self.db_path, a["image_id"])["file_path"], str(self.uploads / a["filename"]))
        self.assertTrue(a["file_url"].startswith("/uploads/"))
        self.assertTrue(a["saved_at"])
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "locked")
        self.assertEqual(database.list_face_logs(self.db_path), [])
        self.assertEqual(database.list_commands(self.db_path), [])

    def test_snapshot_fetch_failure_or_empty_frame_does_not_create_files_or_rows(self):
        for camera_call in [Mock(side_effect=RuntimeError("offline")), Mock(return_value=SimpleNamespace(content=b""))]:
            with patch.object(self.runtime.camera, "fetch_camera_frame", camera_call):
                self.assertEqual(self.client.post("/api/camera/snapshot").status_code, 503)
        self.assertEqual(list(self.uploads.iterdir()), [])
        with database.db_session(self.db_path) as conn:
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM images").fetchone()[0], 0)


if __name__ == "__main__":
    unittest.main()
