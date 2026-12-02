"""Check actual published HTML, not repository files."""
from html.parser import HTMLParser
import time
from urllib.request import Request,urlopen
from urllib.parse import urljoin

ROOT="https://jamesudo222.github.io/"
PROJECTS={"llm-evaluation":"evaluation","ai-safety":"safety","privacy-guard":"privacy","agent-reliability":"agent","quality-intelligence":"quality","document-processing":"document"}

def get(path):
    req=Request(urljoin(ROOT,path),headers={"Cache-Control":"no-cache","User-Agent":"Portfolio deployment verification"})
    with urlopen(req,timeout=15) as r:
        assert r.status==200, path
        return r.read(250000).decode("utf-8")

def check():
    home=get("")
    assert 'data-release="directory-v3"' in home and 'href="/projects/"' in home
    directory=get("projects/")
    assert 'data-page="project-directory"' in directory and directory.count('class="project-card"')==6
    assert 'id="run-' not in directory and 'demo-ui.mjs' not in directory
    for slug,identifier in PROJECTS.items():
        path=f"/demos/{slug}/"
        assert f'href="{path}"' in directory,path
        page=get(path)
        assert f'data-project="{identifier}"' in page and f'id="run-{identifier}"' in page,path
        print("HTTP 200: "+path,flush=True)
    print("Verified public directory and six independent demos.",flush=True)

for attempt in range(12):
    try:
        check()
        break
    except (OSError,AssertionError) as exc:
        if attempt==11:
            raise
        print("Deployment not yet verified:",type(exc).__name__,str(exc),flush=True)
        time.sleep(15)
