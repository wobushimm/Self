"""Starts only the isolated app with NO COM ports and stops its own process."""
import json
import os
from pathlib import Path
import socket
import subprocess
import time
import urllib.error
import urllib.request

root = Path(__file__).resolve().parents[1]
project = root / "smart_home"
output = root / "build" / "smoke"
output.mkdir(parents=True, exist_ok=True)
env = os.environ.copy()
env.update(SMART_HOME_HARDWARE_BACKEND="arduino", SMART_HOME_CAMERA_BACKEND="arduino",
           SMART_HOME_SERIAL_A_PORT="", SMART_HOME_SERIAL_B_PORT="", SMART_HOME_PRELOAD_YOLO="0",
           SMART_HOME_DB_PATH=str(output / "app.db"), SMART_HOME_UPLOAD_DIR=str(output / "uploads"),
           SMART_HOME_RUNTIME_DIR=str(output / "runtime"))
with socket.socket() as sock:
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]
with (output / "server.log").open("w", encoding="utf-8") as log:
    process = subprocess.Popen([str(project / ".venv/Scripts/python.exe"), "-m", "uvicorn", "app.main:app",
                                "--host", "127.0.0.1", "--port", str(port)], cwd=project, env=env,
                               stdout=log, stderr=subprocess.STDOUT,
                               creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0)
    try:
        def get(path):
            with urllib.request.urlopen(f"http://127.0.0.1:{port}" + path, timeout=2) as response:
                return response.read()
        deadline = time.monotonic() + 15
        while True:
            try:
                assert json.loads(get("/api/health"))["status"] == "ok"
                break
            except (urllib.error.URLError, ConnectionError):
                if process.poll() is not None or time.monotonic() > deadline: raise
                time.sleep(0.1)
        hardware = json.loads(get("/api/hardware/status"))
        assert hardware["adapter"]["name"] == "arduino-uno-a"
        assert not hardware["adapter"]["available"]
        assert not json.loads(get("/api/camera/status"))["connected"]
        assert "sensor.indoor_humidity" in json.loads(get("/api/states"))["states"]
        assert b"Arduino" in get("/")
        assert b"createDeviceController" in get("/static/js/devices.js")
        for endpoint in ("/api/camera/frame", "/api/camera/stream"):
            try:
                get(endpoint)
                raise AssertionError("Offline camera served fabricated data")
            except urllib.error.HTTPError as exc:
                assert exc.code == 503
        print("Isolated HTTP startup, Arduino selection, offline status, assets and no-frame responses passed")
    finally:
        process.terminate()
        process.wait(timeout=10)
