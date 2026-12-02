"""One-shot credential-free verification of the deployed free staging service."""
import json
import time
from urllib.request import Request, urlopen, HTTPRedirectHandler, build_opener
from urllib.error import HTTPError

ROOT="https://llm-evaluation-engine.onrender.com"
class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):
        return None

opener=build_opener(NoRedirect())
def check(path, expected_status, expected_body=None):
    req=Request(ROOT+path,headers={"User-Agent":"Portfolio staging verification","Cache-Control":"no-cache"})
    try:
        response=opener.open(req,timeout=90)
    except HTTPError as exc:
        response=exc
    with response:
        status=response.code
        body=response.read(8192)
        assert status==expected_status, f"{path}: expected {expected_status}, got {status}"
        if expected_body is not None:
            assert json.loads(body)==expected_body, f"{path}: unexpected JSON"
        assert response.headers.get("X-Content-Type-Options")=="nosniff", f"{path}: missing security header"
        assert response.headers.get("Cache-Control")=="no-store", f"{path}: missing cache control"
        print(json.dumps({"path":path,"http_status":status,"expected_body_verified":expected_body is not None,"security_headers_verified":True}),flush=True)

# A single cold-start retry, not a scheduled keepalive.
for attempt in range(2):
    try:
        check("/health",200,{"status":"ok","rubric_version":"1.0"})
        break
    except (OSError,AssertionError):
        if attempt: raise
        time.sleep(10)
check("/ready",200,{"status":"ready"})
check("/v1/summary",401,{"detail":"Invalid or missing API credential"})
check("/v1/metrics",401,{"detail":"Invalid or missing API credential"})
check("/docs",404)
check("/openapi.json",404)
print("PASS: live HTTPS health, database readiness, unauthenticated access rejection, disabled API documentation and response security headers.",flush=True)
