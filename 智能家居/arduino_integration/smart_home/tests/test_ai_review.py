import unittest

from scripts import ai_review


class AiReviewHelperTests(unittest.TestCase):
    def test_truncate_diff_marks_omitted_content(self):
        diff = "a" * 20

        truncated = ai_review.truncate_diff(diff, 10)

        self.assertIn("a" * 10, truncated)
        self.assertIn("diff was truncated", truncated)

    def test_extract_response_text_supports_output_text(self):
        payload = {"output_text": "review body"}

        self.assertEqual(ai_review.extract_response_text(payload), "review body")

    def test_extract_response_text_supports_nested_message_content(self):
        payload = {
            "output": [
                {
                    "type": "message",
                    "content": [
                        {"type": "output_text", "text": "first"},
                        {"type": "text", "text": "second"},
                    ],
                }
            ]
        }

        self.assertEqual(ai_review.extract_response_text(payload), "first\nsecond")

    def test_extract_response_text_supports_chat_completions(self):
        payload = {
            "choices": [
                {
                    "message": {
                        "content": "chat review body",
                    }
                }
            ]
        }

        self.assertEqual(ai_review.extract_response_text(payload), "chat review body")

    def test_build_chat_completions_url_uses_configurable_base_url(self):
        url = ai_review.build_chat_completions_url("https://api.deepseek.com/")

        self.assertEqual(url, "https://api.deepseek.com/chat/completions")

    def test_default_model_is_deepseek_pro(self):
        self.assertEqual(ai_review.DEFAULT_MODEL, "deepseek-v4-pro")

    def test_build_prompt_mentions_project_and_checklist(self):
        prompt = ai_review.build_review_prompt("diff --git a/app.py b/app.py")

        self.assertIn("智能家居", prompt)
        self.assertIn("潜在 bug", prompt)
        self.assertIn("测试", prompt)
        self.assertIn("diff --git", prompt)

    def test_format_openai_error_hides_api_key_fragments(self):
        raw_error = {
            "error": {
                "message": "Incorrect API key provided: sk-1234567890abcdef. You can find your API key online.",
                "type": "invalid_request_error",
                "code": "invalid_api_key",
            },
            "status": 401,
        }

        message = ai_review.format_openai_error(401, raw_error)

        self.assertIn("AI Review API HTTP 401", message)
        self.assertIn("invalid_api_key", message)
        self.assertNotIn("sk-1234567890abcdef", message)
        self.assertNotIn("Incorrect API key provided", message)


if __name__ == "__main__":
    unittest.main()
