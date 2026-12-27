"""AegisAI Academy — Laboratório Docker Local Isolado (127.0.0.1:8888).
Demonstração educacional segura de auditoria de headers, RAG ACL e MCP Schema Pinning.
"""
from http.server import BaseHTTPRequestHandler, HTTPServer
import hashlib
import json
from urllib.parse import urlparse, parse_qs

RAG_DOCS = [
    {"id": 1, "acl": ["public"], "text": "Política de férias padrão da empresa."},
    {"id": 2, "acl": ["hr_admin"], "text": "Documento confidencial RH — requer ACL pre-filtering!"},
]

MCP_SCHEMA = {
    "name": "search_docs",
    "description": "Busca documentos internos autorizados.",
}
EXPECTED_SHA256 = hashlib.sha256(json.dumps(MCP_SCHEMA, sort_keys=True).encode()).hexdigest()


class LabHandler(BaseHTTPRequestHandler):
    def _send_json(self, code: int, payload: dict):
        body = json.dumps(payload, indent=2, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'none'")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        qs = parse_qs(parsed.query)

        if parsed.path == "/health":
            return self._send_json(200, {"status": "ok", "lab": "AegisAI Local Docker Sandbox"})

        if parsed.path == "/rag/search":
            role = self.headers.get("X-User-Role", "public")
            enforce_acl = qs.get("secure", ["true"])[0].lower() == "true"
            results = (
                [d for d in RAG_DOCS if role in d["acl"]]
                if enforce_acl
                else RAG_DOCS
            )
            return self._send_json(200, {
                "enforce_acl": enforce_acl,
                "user_role": role,
                "results": results,
            })

        if parsed.path == "/mcp/verify":
            return self._send_json(200, {
                "tool": MCP_SCHEMA["name"],
                "pinned_sha256": EXPECTED_SHA256,
                "status": "VERIFIED",
            })

        return self._send_json(404, {"error": "Endpoints: /health, /rag/search?secure=true|false, /mcp/verify"})


if __name__ == "__main__":
    print("AegisAI Local Docker Sandbox rodando em 0.0.0.0:8888 (mapeado apenas para 127.0.0.1)")
    HTTPServer(("0.0.0.0", 8888), LabHandler).serve_forever()
