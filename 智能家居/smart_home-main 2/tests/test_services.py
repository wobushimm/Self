import unittest

from app import services


class SmartHomeServiceTests(unittest.TestCase):
    def test_default_states_include_required_devices(self):
        states = services.default_states()

        self.assertEqual(states["sensor.indoor_temperature"]["value"], 24.0)
        self.assertEqual(states["binary_sensor.front_door"]["value"], "closed")
        self.assertEqual(states["binary_sensor.window"]["value"], "closed")
        self.assertEqual(states["light.living_room"]["value"], "off")
        self.assertEqual(states["fan.air_conditioner"]["value"], "off")
        self.assertEqual(states["lock.front_door"]["value"], "locked")

    def test_high_temperature_turns_fan_on(self):
        states = services.default_states()

        result = services.apply_temperature(states, 31.5)

        self.assertEqual(states["sensor.indoor_temperature"]["value"], 31.5)
        self.assertEqual(states["fan.air_conditioner"]["value"], "on")
        self.assertTrue(result["fan_auto_started"])

    def test_light_command_updates_power_and_brightness(self):
        states = services.default_states()

        result = services.set_light(states, power="on", brightness=73)

        self.assertEqual(states["light.living_room"]["value"], "on")
        self.assertEqual(states["light.living_room"]["attributes"]["brightness"], 73)
        self.assertEqual(result["entity_id"], "light.living_room")

    def test_light_remembers_nonzero_setting_across_off_and_zero(self):
        states = services.default_states()
        services.set_light(states, power="on", brightness=73)
        off = services.set_light(states, power="off", brightness=73)
        self.assertEqual((off["value"], off["attributes"]["brightness"]), ("off", 0))
        on = services.set_light(states, power="on")
        self.assertEqual(on["attributes"]["brightness"], 73)
        zero = services.set_light(states, power="on", brightness=0)
        self.assertEqual((zero["value"], zero["attributes"]["brightness"]), ("off", 0))
        self.assertEqual(services.set_light(states, power="on")["attributes"]["brightness"], 73)

    def test_face_match_allows_known_person_and_rejects_miss(self):
        alice = services.build_face_access_result(
            {
                "matched": True,
                "person_id": 1,
                "person_name": "Alice",
                "role": "Owner",
                "similarity": 0.82,
                "threshold": 0.55,
            }
        )
        unknown = services.build_face_access_result(
            {
                "matched": False,
                "person_id": None,
                "person_name": "Unknown",
                "role": None,
                "similarity": 0.31,
                "threshold": 0.55,
            }
        )

        self.assertTrue(alice["authorized"])
        self.assertEqual(alice["person_name"], "Alice")
        self.assertEqual(alice["matched_person_id"], 1)
        self.assertEqual(alice["decision"], "allow")
        self.assertFalse(unknown["authorized"])
        self.assertEqual(unknown["decision"], "reject")

    def test_locked_door_cannot_be_opened(self):
        states = services.default_states()

        with self.assertRaisesRegex(ValueError, "unlock the door"):
            services.set_opening_state(states, "door", "open")

        self.assertEqual(states["binary_sensor.front_door"]["value"], "closed")

    def test_open_door_cannot_be_locked_or_unlocked(self):
        states = services.default_states()
        services.unlock_door(states, actor="gui")
        services.set_opening_state(states, "door", "open")

        with self.assertRaisesRegex(ValueError, "close the door"):
            services.lock_door(states, actor="gui")
        with self.assertRaisesRegex(ValueError, "close the door"):
            services.unlock_door(states, actor="gui")

    def test_lock_door_locks_closed_door(self):
        states = services.default_states()
        services.unlock_door(states, actor="gui")

        state = services.lock_door(states, actor="gui")

        self.assertEqual(states["lock.front_door"]["value"], "locked")
        self.assertEqual(state["value"], "locked")
        self.assertEqual(state["attributes"]["actor"], "gui")

    def test_authorized_face_access_unlocks_closed_locked_door(self):
        states = services.default_states()

        result = services.apply_face_access(
            states,
            {
                "matched": True,
                "person_id": 1,
                "person_name": "Alice",
                "role": "Owner",
                "similarity": 0.82,
                "threshold": 0.55,
            },
        )

        self.assertTrue(result["authorized"])
        self.assertTrue(result["lock_changed"])
        self.assertEqual(states["lock.front_door"]["value"], "unlocked")
        self.assertEqual(result["lock_state"]["value"], "unlocked")

    def test_face_access_returns_message_when_unlock_state_changes(self):
        states = services.default_states()
        original_unlock_door = services.unlock_door

        def raise_open_door(_states, actor="gui"):
            raise ValueError("close the door before unlocking it")

        services.unlock_door = raise_open_door
        try:
            result = services.apply_face_access(
                states,
                {
                    "matched": True,
                    "person_id": 1,
                    "person_name": "Alice",
                    "role": "Owner",
                    "similarity": 0.82,
                    "threshold": 0.55,
                },
            )
        finally:
            services.unlock_door = original_unlock_door

        self.assertTrue(result["authorized"])
        self.assertFalse(result["lock_changed"])
        self.assertIn("could not unlock", result["message"])
        self.assertEqual(result["lock_state"]["value"], "locked")

    def test_unknown_face_access_keeps_lock_state(self):
        states = services.default_states()

        result = services.apply_face_access(
            states,
            {
                "matched": False,
                "person_id": None,
                "person_name": "Unknown",
                "role": None,
                "similarity": 0.31,
                "threshold": 0.55,
            },
        )

        self.assertFalse(result["authorized"])
        self.assertFalse(result["lock_changed"])
        self.assertEqual(states["lock.front_door"]["value"], "locked")


if __name__ == "__main__":
    unittest.main()
