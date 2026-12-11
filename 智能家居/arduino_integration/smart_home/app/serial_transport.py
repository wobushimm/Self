"""One owner per COM port; finite I/O deadlines, reconnect, no automatic command replay."""
from __future__ import annotations

import threading


def open_serial(port, baudrate):
    import serial
    return serial.Serial(port=port, baudrate=baudrate, timeout=0.2, write_timeout=0.5)


class SerialTransport:
    def __init__(self, port, baudrate, *, receive, connected=lambda: None, disconnected=lambda: None,
                 factory=open_serial):
        self.port, self.baudrate = port, baudrate
        self.receive, self.on_connect, self.on_disconnect = receive, connected, disconnected
        self.factory = factory
        self.stop_event = threading.Event()
        self.lock = threading.RLock()
        self.serial = None
        self.thread = None
        self.error = None
        self.generation = 0

    def start(self):
        if self.thread and self.thread.is_alive():
            return
        if not self.port:
            self.error = "No serial port configured"
            return
        self.stop_event.clear()
        self.thread = threading.Thread(target=self._run, daemon=True, name=f"serial-{self.port}")
        self.thread.start()

    def _run(self):
        while not self.stop_event.is_set():
            handle = None
            try:
                handle = self.factory(self.port, self.baudrate)
                with self.lock:
                    self.generation += 1
                    self.serial = handle
                self.on_connect()
                self.error = None
                while not self.stop_event.is_set():
                    data = handle.read(min(4096, max(1, getattr(handle, "in_waiting", 0))))
                    if data:
                        self.receive(data)
            except Exception as exc:
                self.error = str(exc)
            finally:
                with self.lock:
                    self.serial = None
                if handle is not None:
                    try:
                        handle.close()
                    except OSError as exc:
                        self.error = str(exc)
                self.on_disconnect()
            self.stop_event.wait(1.0)

    def write(self, data: bytes):
        with self.lock:
            if self.serial is None:
                raise ConnectionError("Serial port disconnected")
            if self.serial.write(data) != len(data):
                raise ConnectionError("Partial serial command write; outcome is unknown")

    def close(self):
        self.stop_event.set()
        with self.lock:
            handle = self.serial
        if handle is not None:
            cancel = getattr(handle, "cancel_read", None)
            if cancel:
                try:
                    cancel()
                except OSError:
                    pass  # Reader may already have closed the unplugged handle.
        if self.thread and self.thread.is_alive():
            self.thread.join(3.0)
            if self.thread.is_alive():
                raise RuntimeError("Serial reader did not stop")
