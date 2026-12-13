from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
r=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
 def translate_path(self,path):
  p=super().translate_path(path);rel=Path(p).relative_to(Path.cwd());dest=r/'package/dist'/rel
  return str(dest if dest.exists() else r/'baseline/dist'/rel)
ThreadingHTTPServer(('127.0.0.1',5175),Handler).serve_forever()
