import tempfile
import unittest
from pathlib import Path

from app import database


class SmartHomeDatabaseTests(unittest.TestCase):
    def test_seed_default_states_and_update_state(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            database.seed_default_states(db_path)
            database.upsert_state(
                db_path,
                {
                    "entity_id": "sensor.indoor_temperature",
                    "domain": "sensor",
                    "name": "Indoor Temperature",
                    "value": 29.5,
                    "unit": "C",
                    "attributes": {"threshold": 30.0},
                    "updated_at": "2026-07-06T10:00:00+00:00",
                },
            )

            states = database.get_states(db_path)

            self.assertEqual(states["sensor.indoor_temperature"]["value"], 29.5)
            self.assertEqual(states["light.living_room"]["attributes"]["brightness"], 0)

    def test_history_and_commands_are_recorded(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            database.add_history(
                db_path,
                "sensor.indoor_temperature",
                31.2,
                {"unit": "C"},
                "sensor_upload",
            )
            database.add_command(
                db_path,
                "light.living_room",
                "set",
                {"power": "on", "brightness": 80},
                "gui",
            )

            history = database.list_history(db_path, limit=10)
            commands = database.list_commands(db_path, limit=10)

            self.assertEqual(history[0]["entity_id"], "sensor.indoor_temperature")
            self.assertEqual(history[0]["value"], 31.2)
            self.assertEqual(commands[0]["entity_id"], "light.living_room")
            self.assertEqual(commands[0]["payload"]["brightness"], 80)

    def test_images_detections_and_face_logs_are_recorded(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            image_id = database.add_image(db_path, "drone.jpg", "uploads/drone.jpg")
            database.add_detection(
                db_path,
                image_id,
                "drone",
                0.89,
                [140, 42, 210, 116],
            )
            database.add_face_log(
                db_path,
                "alice",
                "Alice",
                True,
                "allow",
                "Access granted",
            )

            detections = database.list_detections(db_path, image_id)
            logs = database.list_face_logs(db_path, limit=5)

            self.assertEqual(detections[0]["label"], "drone")
            self.assertTrue(logs[0]["authorized"])
            self.assertEqual(logs[0]["person_name"], "Alice")

    def test_face_people_and_embeddings_are_recorded(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            person_id = database.add_face_person(db_path, "Alice", "Owner", image_id=3)
            embedding_id = database.add_face_embedding(
                db_path,
                person_id,
                [0.1, 0.2, 0.3],
                "opencv-sface",
                [12, 18, 80, 96],
            )

            people = database.list_face_people(db_path)
            embeddings = database.list_active_face_embeddings(db_path)

            self.assertEqual(people[0]["id"], person_id)
            self.assertEqual(people[0]["person_name"], "Alice")
            self.assertEqual(people[0]["role"], "Owner")
            self.assertEqual(people[0]["image_id"], 3)
            self.assertEqual(embeddings[0]["id"], embedding_id)
            self.assertEqual(embeddings[0]["person_id"], person_id)
            self.assertEqual(embeddings[0]["person_name"], "Alice")
            self.assertEqual(embeddings[0]["embedding"], [0.1, 0.2, 0.3])
            self.assertEqual(embeddings[0]["face_bbox"], [12, 18, 80, 96])

    def test_delete_face_person_removes_only_target_person_embeddings_and_image(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            alice_image_id = database.add_image(db_path, "alice.jpg", "uploads/alice.jpg")
            bob_image_id = database.add_image(db_path, "bob.jpg", "uploads/bob.jpg")
            database.add_detection(db_path, alice_image_id, "face", 0.92, [12, 18, 80, 96])
            alice_id = database.add_face_person(db_path, "Alice", "Owner", alice_image_id)
            bob_id = database.add_face_person(db_path, "Bob", "Resident", bob_image_id)
            database.add_face_embedding(db_path, alice_id, [1, 0, 0], "fake-face", [12, 18, 80, 96])
            database.add_face_embedding(db_path, bob_id, [0, 1, 0], "fake-face", [12, 18, 80, 96])
            database.add_face_log(
                db_path,
                "alice",
                "Alice",
                True,
                "allow",
                "Access granted",
                matched_person_id=alice_id,
            )

            deleted = database.delete_face_person(db_path, alice_id)

            self.assertEqual(deleted["person"]["person_name"], "Alice")
            self.assertEqual(deleted["image"]["id"], alice_image_id)
            self.assertEqual([person["id"] for person in database.list_face_people(db_path)], [bob_id])
            self.assertEqual(
                [embedding["person_id"] for embedding in database.list_active_face_embeddings(db_path)],
                [bob_id],
            )
            self.assertIsNone(database.get_image(db_path, alice_image_id))
            self.assertEqual(database.list_detections(db_path, alice_image_id), [])
            self.assertIsNotNone(database.get_image(db_path, bob_image_id))
            self.assertEqual(database.list_face_logs(db_path)[0]["matched_person_id"], alice_id)

    def test_face_logs_include_similarity_and_threshold(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            database.add_face_log(
                db_path,
                "uploaded:1",
                "Alice",
                True,
                "allow",
                "Access granted",
                similarity=0.82,
                threshold=0.55,
                matched_person_id=7,
            )

            logs = database.list_face_logs(db_path, limit=5)

            self.assertEqual(logs[0]["similarity"], 0.82)
            self.assertEqual(logs[0]["threshold"], 0.55)
            self.assertEqual(logs[0]["matched_person_id"], 7)

    def test_image_can_be_fetched_by_id(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "demo.db"

            database.init_db(db_path)
            image_id = database.add_image(db_path, "drone.jpg", "uploads/drone.jpg")

            image = database.get_image(db_path, image_id)

            self.assertEqual(image["id"], image_id)
            self.assertEqual(image["filename"], "drone.jpg")
            self.assertEqual(image["file_path"], "uploads/drone.jpg")


if __name__ == "__main__":
    unittest.main()
