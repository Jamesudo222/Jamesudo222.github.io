# James Udochukwu — Engineering Portfolio

Public, static browser demonstrations for six AI-assisted independent engineering prototypes. No credentials, network calls, visitor data collection or private backend access needed. The browser code reproduces selected deterministic concepts with synthetic fixtures; it is not the private Python API.

## Run locally

```sh
python -m http.server 8000
# open http://localhost:8000
node --test demo.test.mjs
```

## Verification

The private LLM evaluation service CI run 46825312982 passed on Python 3.11 and 3.12 with PostgreSQL and Docker builds. The baseline companion projects run 46822908850 passed. Those run details are private; the public website's separate JavaScript tests are accessible from Actions. Counts of Python tests describe included test cases; not production benchmarks.

## Deployment

GitHub Pages, main branch, root folder. No secrets or real employer data are included. The public demonstrations and case studies are available without GitHub authentication; private backend repositories remain private.

## Phase 2 follow-up

The public cohort demonstration uses the same 12 synthetic fixture records as the tested private analytics workflow. Privacy examples include a deliberate false negative and false positive. Agent examples include failed results and tool latency. Private companion CI run 46829226750 passed; 92 Python tests are included across all six private projects. The public JavaScript suite now includes 26 tests. All examples remain synthetic and browser-only.

## Extended browser demonstrations

The safety regression suite compares six synthetic scenarios; the invoice showcase checks supplied synthetic transcriptions and rejects ambiguous duplicate fields. Neither demo executes tools, calls a model, or performs image OCR. The public browser test suite now includes 32 tests.

## Phase 3 operations and contract showcase

Verified private security, migrations and container workflows: 46832269269. The six private projects contain 130 Python tests at this merged milestone. The public rubric contract suite reproduces eight explicit synthetic score vectors in the browser; 34 JavaScript tests are included. This is not a live model or cloud service benchmark.

## External benchmark evidence

The public site publishes the aggregate GSM8K constant-control report from successful private workflow 46834802551. Full split: 1,319 questions, checksum verified. Constant 0: 0 correct; constant 1: 15 correct. No model calls or dataset text published. See reports/gsm8k-controls.json.

## Site navigation

The dark navy professional profile is index.html. projects.html is a concise directory only; each of its six cards links to a dedicated demo-*.html page. The evaluation demo retains the external benchmark and staging architecture, and verification.html preserves development evidence. Legacy homepage project fragments redirect to dedicated demos, while directory card anchors remain usable. Browser-only demos require no backend credentials. Run node --test demo.test.mjs site.test.mjs for logic and structure; CI also performs Chromium desktop and mobile interaction checks.

## Canonical recruiter URLs

The project directory is at /projects/ and each demonstration is at /demos/<project-slug>/. The previous .html URLs remain compatible copies. The homepage links directly to the new directory. Static assets carry a version query to avoid loading old styles or scripts. CI checks independent demo controls, browser navigation and public HTTP responses after deployment.
