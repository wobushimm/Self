from __future__ import annotations

import argparse
import random
import time
from urllib import request
import json


def post_json(base_url: str, path: str, payload: dict) -> dict:
    data = json.dumps(payload).encode("utf-8")
    req = request.Request(
        f"{base_url.rstrip('/')}{path}",
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with request.urlopen(req, timeout=5) as response:
        return json.loads(response.read().decode("utf-8"))


def main() -> None:
    parser = argparse.ArgumentParser(description="Simulate smart home hardware sensors.")
    parser.add_argument("--base-url", default="http://127.0.0.1:8000")
    parser.add_argument("--interval", type=float, default=3.0)
    parser.add_argument("--cycles", type=int, default=20)
    args = parser.parse_args()

    door = "closed"
    window = "closed"
    print(f"Simulating hardware against {args.base_url}")

    for index in range(args.cycles):
        temperature = round(random.uniform(23.0, 33.5), 1)
        if index % 4 == 0:
            door = "open" if door == "closed" else "closed"
        if index % 5 == 0:
            window = "open" if window == "closed" else "closed"

        temp_result = post_json(args.base_url, "/api/sensors/temperature", {"value": temperature})
        post_json(args.base_url, "/api/sensors/opening", {"kind": "door", "value": door})
        post_json(args.base_url, "/api/sensors/opening", {"kind": "window", "value": window})

        fan_note = " fan-auto-on" if temp_result["result"]["fan_auto_started"] else ""
        print(f"{index + 1:02d}: temperature={temperature}C door={door} window={window}{fan_note}")
        time.sleep(args.interval)


if __name__ == "__main__":
    main()
