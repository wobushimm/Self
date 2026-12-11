from tests.support import IsolatedAppTestCase, JPEG_BYTES
from app.errors import AppError
import io
import sqlite3
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi import HTTPException, UploadFile
from fastapi.testclient import TestClient

from app import database, face, vision, schemas


class StabilityTests(IsolatedAppTestCase):

    def counts(self):
        with database.db_session(self.db) as conn:
            return {table: conn.execute("SELECT COUNT(*) FROM " + table).fetchone()[0]
                    for table in ["state_history", "control_commands", "face_access_logs", "images", "face_people", "face_embeddings"]}

    def test_state_and_history_roll_back_together(self):
        state = database.get_state("light.living_room", self.db_path)
        state["value"] = "on"
        with patch.object(database, "add_history", side_effect=sqlite3.OperationalError("history failure")):
            with self.assertRaises(sqlite3.OperationalError):
                self.runtime.devices.persist(state, "test")
        self.assertEqual(database.get_state("light.living_room", self.db_path)["value"], "off")
        self.assertEqual(self.counts()["state_history"], 0)

    def test_temperature_fan_and_command_roll_back_together(self):
        with patch.object(database, "add_command", side_effect=sqlite3.OperationalError("command failure")):
            with self.assertRaises(sqlite3.OperationalError):
                self.runtime.devices.upload_temperature(schemas.TemperatureReading(value=32))
        self.assertEqual(database.get_state("sensor.indoor_temperature", self.db_path)["value"], 24)
        self.assertEqual(database.get_state("fan.air_conditioner", self.db_path)["value"], "off")
        self.assertEqual(self.counts()["state_history"], 0)

    def prepare_person_and_image(self):
        image_id = database.add_image(self.db_path, "face.jpg", str(self.uploads / "face.jpg"))
        person = database.add_face_person(self.db_path, "Alice", "Owner")
        database.add_face_embedding(self.db_path, person, [1, 0, 0], "test", None)
        return {"image_id": image_id, "file_path": str(self.uploads / "face.jpg"), "file_url": "/uploads/face.jpg"}

    def test_face_decision_uses_door_state_after_inference(self):
        stored = self.prepare_person_and_image()

        def extract(_):
            self.runtime.devices.upload_opening(schemas.OpeningReading(kind="door", value="open"))
            return {"embedding": [1, 0, 0], "model": "test"}

        with patch.object(self.runtime.faces, "extract_embedding", side_effect=extract):
            response = self.runtime.faces.recognize(stored)
        self.assertTrue(response["result"]["authorized"])
        self.assertFalse(response["result"]["lock_changed"])
        self.assertEqual(database.get_state("binary_sensor.front_door", self.db_path)["value"], "open")
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "locked")

    def test_face_log_lock_history_and_command_roll_back_together(self):
        stored = self.prepare_person_and_image()
        with patch.object(self.runtime.faces, "extract_embedding", return_value={"embedding": [1, 0, 0], "model": "test"}), \
             patch.object(database, "add_command", side_effect=sqlite3.OperationalError("command failure")):
            with self.assertRaises(sqlite3.OperationalError):
                self.runtime.faces.recognize(stored)
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "locked")
        counts = self.counts()
        self.assertEqual(counts["face_access_logs"], 0)
        self.assertEqual(counts["state_history"], 0)

    def test_failed_registration_rolls_back_all_records_and_file(self):
        with patch.object(self.runtime.faces, "extract_embedding", return_value={"embedding": [1, 0, 0], "model": "test"}), \
             patch.object(database, "add_face_embedding", side_effect=sqlite3.OperationalError("embedding failure")):
            with self.assertRaises(sqlite3.OperationalError):
                self.runtime.faces.register("Alice", "Owner", io.BytesIO(JPEG_BYTES), "face.jpg")
        for table in ["images", "face_people", "face_embeddings"]:
            self.assertEqual(self.counts()[table], 0)
        self.assertEqual(list(self.uploads.iterdir()), [])

    def test_failed_extraction_does_not_leave_a_registered_image(self):
        with patch.object(self.runtime.faces, "extract_embedding", side_effect=AppError(422, "no face")):
            with self.assertRaises(AppError):
                self.runtime.faces.register("Alice", "Owner", io.BytesIO(JPEG_BYTES), "face.jpg")
        self.assertEqual(self.counts()["images"], 0)
        self.assertEqual(list(self.uploads.iterdir()), [])

    def test_nonfinite_sensor_values_are_rejected_without_state_change(self):
        for value in ["NaN", "Infinity", "-Infinity"]:
            with self.subTest(value=value):
                response = self.client.post("/api/sensors/temperature", json={"value": value})
                self.assertEqual(response.status_code, 422)
        self.assertEqual(database.get_state("sensor.indoor_temperature", self.db_path)["value"], 24)
        self.assertEqual(self.counts()["state_history"], 0)


if __name__ == "__main__":
    unittest.main()
