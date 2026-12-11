"""Reproducible Uno builds; --prepare installs tools/dependencies, never flashes a board."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cli", default="arduino-cli", help="Arduino CLI executable")
    parser.add_argument("--prepare", action="store_true", help="Install pinned AVR core and standard libraries")
    parser.add_argument("--config-file", type=Path, help="Optional existing Arduino CLI configuration")
    parser.add_argument("--data-dir", type=Path, help="Optional existing Arduino core/tool cache")
    args = parser.parse_args()
    cli = shutil.which(args.cli)
    if cli is None:
        parser.error("Install Arduino CLI 1.6.0 or pass --cli with its executable path")
    build = ROOT / "build"
    build.mkdir(exist_ok=True)
    config = args.config_file
    if config is None:
        config = build / "arduino-cli.yaml"
        directories = {"data": args.data_dir or build / "arduino-data", "downloads": build / "arduino-downloads",
                       "user": build / "arduino-user"}
        config.write_text("directories:\n" + "".join(
            f"  {name}: {json.dumps(str(path.resolve()), ensure_ascii=False)}\n" for name, path in directories.items()), encoding="utf-8")
    base = [cli, "--config-file", str(config.resolve())]
    dependencies = json.loads((ROOT / "firmware/dependencies.json").read_text(encoding="utf-8"))
    for name, record in dependencies["vendored"].items():
        folder = ROOT / record["path"]
        digest = hashlib.sha256()
        for path in sorted(folder.rglob("*")):
            if path.is_file():
                checksum = hashlib.sha256(path.read_bytes()).hexdigest()
                digest.update((path.relative_to(folder).as_posix() + ":" + checksum + "\n").encode())
        if digest.hexdigest() != record["tree_sha256"]:
            parser.error(f"{name} snapshot hash mismatch; update provenance before building")

    if args.prepare:
        subprocess.run([*base, "core", "update-index"], check=True)
        subprocess.run([*base, "core", "install", f"arduino:avr@{dependencies['avr_core']}"], check=True)
        subprocess.run([*base, "lib", "install", *dependencies["libraries"]], check=True)

    for board in ("A", "B"):
        sketch = ROOT / "firmware" / f"{board}_System3"
        command = [*base, "compile", "--fqbn", dependencies["fqbn"], "--libraries", str(ROOT / "firmware/libraries"),
                   "--build-path", str(build / f"firmware-{board}"), str(sketch)]
        result = subprocess.run(command, text=True, encoding="utf-8", errors="replace", stdout=subprocess.PIPE,
                                stderr=subprocess.STDOUT)
        (build / f"firmware-{board}.log").write_text(result.stdout, encoding="utf-8")
        print(result.stdout)
        if result.returncode:
            return result.returncode
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except subprocess.CalledProcessError as exc:
        sys.exit(exc.returncode)
