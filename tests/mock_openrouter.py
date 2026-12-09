"""Tiny stand-in for the OpenRouter API, for testing without a key: python3 tests/mock_openrouter.py  (port 9999)
Lists a retired free Llama (404 on chat) and a working one, to prove the automatic fallback."""
import json, re, sys
from http.server import BaseHTTPRequestHandler, HTTPServer
STATS = {"grade": 0, "gen": 0, "retired_hits": 0}
PARA = " ".join(["A cache keeps recently used data close to the processor so that repeated reads are served quickly instead of reaching the slower main memory each time."] * 3)[:520]
GOOD = {"area": "CPU caches", "paragraph": PARA, "questions": [
    {"type": "mcq", "text": "What does a cache keep close to the processor?", "options": ["Recently used data", "Old backups", "Printer jobs", "Fonts"], "answer": 0},
    {"type": "mcq", "text": "Why is a cache useful?", "options": ["Slower reads", "Quick repeat reads", "More disk space", "Fewer cores"], "answer": 1},
    {"type": "tf", "text": "A cache is slower than main memory.", "answer": False},
    {"type": "short", "text": "Why does a cache speed up reads?", "key": "Repeated reads are served from fast nearby memory instead of slow main memory.", "keywords": ["fast", "nearby", "repeat", "main memory"]},
    {"type": "short", "text": "What is kept in a cache?", "key": "Recently used data.", "keywords": ["recent", "used", "data", "close"]}]}
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def send(self, code, obj):
        b = json.dumps(obj).encode(); self.send_response(code); self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if self.path.startswith("/v1/models"):
            z = {"prompt": "0", "completion": "0"}; self.send(200, {"data": [{"id": "meta-llama/llama-3.3-70b-instruct:free", "pricing": z}, {"id": "meta-llama/llama-3.1-8b-instruct:free", "pricing": z}, {"id": "meta-llama/llama-3.3-70b-instruct", "pricing": {"prompt": "0.0001", "completion": "0.0002"}}, {"id": "google/gemma-3-27b-it:free", "pricing": z}, {"id": "meta-llama/llama-guard-3-8b:free", "pricing": z}]})
        elif self.path == "/stats": self.send(200, STATS)
        else: self.send(404, {})
    def do_POST(self):
        b = json.loads(self.rfile.read(int(self.headers["Content-Length"]))); model = b["model"]; sysm = b["messages"][0]["content"]; user = b["messages"][-1]["content"]
        if model == "meta-llama/llama-3.3-70b-instruct:free": STATS["retired_hits"] += 1; return self.send(404, {"error": "model retired"})
        if "grade short answers" in sysm:
            STATS["grade"] += 1; ids = re.findall(r"^ID (\S+)", user, re.M); out = {i: {"correctness": 2, "completeness": 1, "why": "mock grade"} for i in ids}
            return self.send(200, {"choices": [{"message": {"content": "Here you go:\n" + json.dumps({"results": out})}}]})
        STATS["gen"] += 1; item = dict(GOOD) if STATS["gen"] > 1 else {**GOOD, "paragraph": "Too short."}
        self.send(200, {"choices": [{"message": {"content": json.dumps(item)}}]})
HTTPServer(("127.0.0.1", 9999), H).serve_forever()
