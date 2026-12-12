#!/usr/bin/env python3
"""Build the Skill-Info library in ~/workspace/skillInfor/.

Scans every skill root on this machine, dedupes to one canonical copy per
distinct skill name, categorizes each skill into exactly one primary folder,
copies it (preserving internal structure), and generates:
  - docs/manifest.json   machine-readable inventory
  - know.md              human guide to every skill
  - README.md            repo front page with structure + download help

Scope (user-confirmed 2026-12-12): all user-collected/installed skills plus
the ECC reference skills are copied. Muse system skills (/opt/muse/skills)
are NOT copied into this public repo; they are listed in know.md's appendix.

Safety: this script never executes skill code. It reads, hashes and copies
files only. It excludes node_modules/.git/caches, .env* and credential/key
files, and symlinks, and it secret-scans copied text files, excluding and
reporting any file with a real-looking secret (values are never printed).

Idempotent: re-running cleans only the generated category directories and
rebuilds them. docs/, notes/, scripts/ and Components/ are never deleted.
Components/<Library>/ holds component/icon libraries (Motion Brew, Velora,
React Bits, shadcn-ui, coss-ui, Keyline Icons), each pulled by its own
scripts/pull-*.py into docs/components-<library>.json; Inspiration/ holds
brand-guideline reference images. When those manifests exist, know.md and
README.md include their sections and counts, so regeneration never drops
them. Components/ and Inspiration/ are never deleted by this script.

Usage: python3 scripts/build-library.py [--dry-run]
"""
import hashlib
import json
import os
import re
import shutil
import sys
from collections import Counter, defaultdict

HOME = os.path.expanduser("~")
WS = os.path.join(HOME, "workspace")
OUT = os.path.join(WS, "skillInfor")

# Priority order: earlier roots win when the same skill name appears twice.
ROOTS = [
    ("custom-skills", os.path.join(WS, "custom-skills")),
    ("skills", os.path.join(WS, "skills")),
    ("App_UIs", os.path.join(WS, "App_UIs/.agents/skills")),
    ("Videos_Editer-with-Muse", os.path.join(WS, "Videos_Editer-with-Muse/.agents/skills")),
    ("Crazy_Edits-Video", os.path.join(WS, "Crazy_Edits-Video/.agents/skills")),
    ("ui-skills", os.path.join(WS, "ui-skills")),
    ("ECC", os.path.join(WS, "build-anything/ECC/skills")),
]
SYSTEM_ROOT = "/opt/muse/skills"

CATEGORIES = [
    "Code/Frontend-UI",
    "Code/Backend",
    "Code/Mobile",
    "Code/DevOps-Cloud",
    "Code/Testing-QA",
    "Code/Security",
    "Code/Data-AI-ML",
    "Code/Languages-Frameworks",
    "Agents-Workflows",
    "Video",
    "Animations",
    "Design",
    "Product-Business",
    "Research-Writing",
    "Life-Productivity",
]
GENERATED_TOP = sorted({c.split("/")[0] for c in CATEGORIES})

# Source-root hint: (category, bonus score). Weak on purpose; content wins.
ROOT_HINTS = {
    "App_UIs": ("Code/Frontend-UI", 2.0),
    "ui-skills": ("Code/Frontend-UI", 2.0),
    "Videos_Editer-with-Muse": ("Video", 1.5),
    "Crazy_Edits-Video": ("Video", 1.5),
}
FALLBACK = {
    "App_UIs": "Code/Frontend-UI",
    "ui-skills": "Code/Frontend-UI",
    "Videos_Editer-with-Muse": "Video",
    "Crazy_Edits-Video": "Video",
    "ECC": "Agents-Workflows",
    "custom-skills": "Agents-Workflows",
    "skills": "Agents-Workflows",
}

# Keyword rules per category. Matched case-insensitively with word boundaries
# against "name name name + description" (name hits weigh 3x).
RULES = {
    "Video": [
        "video", "videos", "remotion", "hyperframes", "ffmpeg", "subtitles",
        "subtitle", "b-roll", "voiceover", "voice-over", "youtube", "tiktok",
        "reels", "montage", "color grading", "davinci", "premiere",
        "after effects", "storyboard", "screenplay", "film", "cinema",
        "cinematography", "podcast", "thumbnail", "video editing",
        "motion graphics", "rendering video", "short-form", "captions",
        "audio editing", "sound design", "transcription", "whisper",
        "media generation", "text-to-video", "image-to-video",
    ],
    "Animations": [
        "animation", "animations", "animate", "animated", "animating",
        "motion design", "easing", "lottie", "gsap", "framer motion",
        "micro-interaction", "micro-interactions", "microinteraction",
        "parallax", "keyframes", "tween", "rive", "css animation",
        "page transition", "page transitions", "scroll animation",
        "hover effect", "hover effects", "spring physics", "12 principles",
        "motion vocabulary", "animation vocabulary", "stagger",
        "scroll-triggered", "transitions", "motion",
    ],
    "Code/Mobile": [
        "ios", "android", "swiftui", "uikit", "flutter", "react native",
        "expo", "jetpack compose", "mobile app", "mobile apps", "iphone",
        "ipad", "app store", "xcode", "capacitor", "ionic", "native app",
        "kotlin multiplatform", "dart", "mobile development", "mobile ui",
        "mobile design", "android studio", "gradle", "swift", "kotlin",
    ],
    "Code/Security": [
        "security", "vulnerability", "vulnerabilities", "pentest",
        "penetration testing", "owasp", "threat model", "threat modeling",
        "malware", "phishing", "encryption", "cryptography",
        "secrets management", "cve", "xss", "csrf", "sql injection",
        "hardening", "zero trust", "incident response", "forensics",
        "security audit", "security review", "authentication security",
        "secure coding", "vulnerability scanning", "exploit",
    ],
    "Code/Testing-QA": [
        "testing", "tests", "test", "qa", "quality assurance", "e2e",
        "end-to-end", "playwright", "cypress", "jest", "vitest", "pytest",
        "unit test", "unit tests", "integration test", "coverage", "tdd",
        "test-driven", "debugging", "debug", "bug fix", "bugfix",
        "verification", "regression test", "snapshot test", "mocking",
        "test automation", "manual testing", "exploratory testing",
    ],
    "Code/DevOps-Cloud": [
        "bgp", "network diagnostics", "site reliability engineering",
        "devops", "docker", "kubernetes", "k8s", "ci/cd",
        "continuous integration", "continuous deployment", "github actions",
        "terraform", "ansible", "aws", "azure", "gcp", "google cloud",
        "cloud", "deployment", "deploy", "infrastructure", "observability",
        "monitoring", "logging", "sre", "site reliability", "linux",
        "nginx", "serverless", "lambda", "dns", "networking",
        "load balancing", "containers", "container", "helm", "prometheus",
        "grafana", "infrastructure as code", "iac", "vps", "hosting",
        "release engineering", "gitops", "argocd", "pulumi",
    ],
    "Code/Data-AI-ML": [
        "machine learning", "deep learning", "llm", "llms", "rag",
        "embeddings", "embedding", "vector database", "vector search",
        "data science", "data analysis", "pandas", "numpy", "pytorch",
        "tensorflow", "nlp", "natural language processing",
        "computer vision", "data pipeline", "data pipelines", "etl", "elt",
        "data warehouse", "statistics", "forecasting",
        "recommendation system", "fine-tuning", "fine tuning",
        "model training", "dataset", "datasets", "jupyter", "spark",
        "airflow", "dbt", "data engineering", "mlops", "neural network",
        "transformer", "classification", "regression model", "clustering",
        "data visualization", "charts", "sql",
    ],
    "Code/Backend": [
        "content hash", "hashing", "idempotency",
        "backend", "back-end", "api", "apis", "rest api", "graphql", "grpc",
        "server", "database", "databases", "postgres", "postgresql", "mysql",
        "mongodb", "redis", "sqlite", "supabase", "firebase",
        "authentication", "authorization", "oauth", "jwt", "sessions",
        "microservices", "message queue", "rabbitmq", "websockets",
        "websocket", "node.js", "express", "nestjs", "django", "flask",
        "fastapi", "rails", "laravel", "spring boot", "asp.net", "caching",
        "orm", "prisma", "payments", "stripe", "webhook", "webhooks",
        "cron", "background jobs", "file upload", "server-side",
        "api design", "rate limiting", "queue", "queues", "kafka",
    ],
    "Code/Frontend-UI": [
        "vite", "webpack", "babel", "eslint", "prettier", "storybook", "colors", "colour", "color",
        "frontend", "front-end", "ui", "ux", "user interface",
        "user experience", "react", "vue", "angular", "svelte", "next.js",
        "nextjs", "nuxt", "css", "tailwind", "html", "component",
        "components", "design system", "design systems", "accessibility",
        "a11y", "responsive", "landing page", "dashboard", "web design",
        "website", "websites", "web app", "web apps", "browser", "dom",
        "figma", "shadcn", "radix", "material ui", "layout", "forms",
        "form design", "navigation", "modal", "dropdown", "toast",
        "three.js", "threejs", "webgl", "canvas", "svg", "interface",
        "interfaces", "web development", "electron", "tauri", "desktop app",
        "desktop apps", "macos app", "windows app", "gui", "frontend design",
        "ui design", "ux design", "interaction design", "visual design",
        "web ui", "app ui", "screen design", "wireframe", "prototype",
        "prototyping", "design tokens", "theming", "dark mode",
    ],
    "Code/Languages-Frameworks": [
        "python", "typescript", "javascript", "rust", "golang", "go",
        "java", "c++", "c#", "ruby", "php", "elixir", "erlang", "haskell",
        "scala", "programming language", "refactoring", "code quality",
        "clean code", "design patterns", "software architecture",
        "algorithms", "data structures", "git", "version control",
        "monorepo", "compiler", "regex", "bash", "shell scripting",
        "powershell", "vim", "coding standards", "code style",
        "programming", "developer tools", "cli tool", "cli tools",
        "command line", "sdk", "library design", "game development",
        "game dev", "unity", "unreal", "godot", "game engine",
    ],
    "Agents-Workflows": [
        "orchestrate", "orchestrating", "council", "principle", "principles", "sub-agent", "codebase", "repository", "repo",
        "agent", "agents", "subagent", "subagents", "orchestration",
        "workflow", "workflows", "harness", "prompt engineering",
        "context engineering", "claude", "cursor", "mcp",
        "model context protocol", "skill creation", "creating skills",
        "skill authoring", "write a skill", "planning", "task decomposition",
        "code review", "pair programming", "ai coding", "copilot", "swarm",
        "multi-agent", "delegation", "delegate", "tool use",
        "function calling", "automation", "automate", "poteto", "pstack",
        "agent workflow", "agentic", "llm agent", "ai agent", "ai agents",
        "memory system", "context window", "system prompt", "prompts",
        "prompt", "eval", "evals", "benchmark", "human-in-the-loop",
    ],
    "Design": [
        "graphic design", "brand", "branding", "logo", "illustration",
        "illustrator", "poster", "print design", "editorial design",
        "typography", "typeface", "font", "fonts", "color theory",
        "color palette", "colour palette", "icon design", "icons",
        "visual identity", "art direction", "3d modeling", "blender",
        "game art", "sprite", "sprites", "pixel art", "photography",
        "image generation", "presentation", "presentations", "slides",
        "infographic", "packaging", "design critique", "design principles",
        "composition", "grid system", "visual hierarchy", "aesthetics",
        "design taste", "anti-slop", "image editing", "photo editing",
    ],
    "Product-Business": [
        "logistics", "procurement", "manufacturing", "supply", "energy", "quality management", "healthcare", "clinical", "inventory", "warehouse", "shipping", "crosspost", "cross-posting",
        "product management", "product manager", "roadmap", "marketing",
        "seo", "growth", "sales", "crm", "finance", "accounting",
        "business", "startup", "pricing", "monetization", "ecommerce",
        "e-commerce", "shopify", "customer", "customers", "analytics",
        "metrics", "kpi", "operations", "supply chain", "legal",
        "contracts", "contract", "hiring", "recruiting", "project management",
        "agile", "scrum", "stakeholder", "conversion", "funnel", "ads",
        "advertising", "social media", "email marketing", "copywriting",
        "brand strategy", "market research", "competitive analysis",
        "business model", "revenue", "retention", "onboarding",
        "user research", "product strategy", "go-to-market", "pitch deck",
        "investor", "fundraising", "saas", "b2b", "b2c",
    ],
    "Research-Writing": [
        "teach", "explain", "explaining", "summarisation",
        "research", "writing", "write", "documentation", "docs",
        "technical writing", "blog", "article", "articles", "essay",
        "content creation", "summarize", "summarizing", "summary",
        "knowledge base", "note-taking", "notes", "academic", "literature",
        "citation", "citations", "translation", "translate", "proofreading",
        "storytelling", "narrative", "reading", "learning", "study",
        "education", "teaching", "course", "courses", "tutoring",
        "fact-check", "fact checking", "deep research", "web research",
        "information retrieval", "wiki", "knowledge management",
        "content strategy", "editorial", "publishing", "newsletter",
    ],
    "Life-Productivity": [
        "travel", "trip", "flight", "flights", "hotel", "hotels", "health",
        "fitness", "workout", "nutrition", "diet", "recipe", "recipes",
        "cooking", "food", "shopping", "calendar", "scheduling",
        "email management", "inbox", "personal productivity", "habits",
        "budgeting", "personal finance", "home", "gardening", "pets",
        "weather", "news", "entertainment", "music", "movies", "games",
        "gaming", "restaurant", "restaurants", "groceries", "meal",
        "sleep", "wellness", "mindfulness", "journaling", "to-do",
        "todo", "task management", "reminders", "productivity",
    ],
}
COMPILED = {
    cat: [re.compile(r"(?<![a-z0-9])" + re.escape(kw) + r"(?![a-z0-9])")
          for kw in kws]
    for cat, kws in RULES.items()
}

EXCLUDE_DIRS = {
    "node_modules", ".git", "__pycache__", ".cache", ".next", ".turbo",
    ".venv", "venv", "coverage", ".pytest_cache", ".mypy_cache",
    ".ruff_cache", ".DS_Store",
}
EXCLUDE_FILE_RE = re.compile(
    r"(^\.env($|\.)|\.pem$|\.key$|\.p12$|\.pfx$|^id_rsa|^id_ed25519|"
    r"^credentials\.json$|^service-account.*\.json$|^\.npmrc$|^\.pypirc$|"
    r"^\.netrc$|\.keystore$)", re.I)

SECRET_PATTERNS = [
    ("private-key", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----")),
    ("github-token", re.compile(r"\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b")),
    ("github-pat", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{30,}\b")),
    ("openai-key", re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b")),
    ("anthropic-key", re.compile(r"\bsk-ant-[A-Za-z0-9_-]{32,}\b")),
    ("aws-access-key", re.compile(r"\b(?:AKIA|ASIA)[0-9A-Z]{16}\b")),
    ("slack-token", re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{20,}\b")),
    ("google-api-key", re.compile(r"\bAIza[0-9A-Za-z_-]{35}\b")),
    ("stripe-key", re.compile(r"\b[rs]k_(?:live|test)_[0-9A-Za-z]{24,}\b")),
    ("jwt", re.compile(r"\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\b")),
    ("bearer-token", re.compile(r"(?i)\bbearer\s+[A-Za-z0-9._~+/=-]{40,}")),
]
GENERIC_ASSIGN = re.compile(
    r"(?i)\b(api[_-]?key|secret|token|password|passwd|private[_-]?key|"
    r"access[_-]?key|client[_-]?secret)\b\s*[:=]\s*['\"]([^'\"]{16,})['\"]")
PLACEHOLDER_HINTS = (
    "example", "your", "xxx", "placeholder", "<", "${", "process.env",
    "changeme", "change-me", "dummy", "sample", "redacted", "test",
    "fake", "insert", "replace", "todo", "none", "null", "undefined",
    "os.environ", "getenv", "env.", "...", "123456", "abcdef",
    "your-", "my-", "the-", "a-very", "super-secret", "s3cr3t",
)


def parse_frontmatter(text):
    """Tiny YAML-frontmatter reader: name/description, incl. folded scalars."""
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    if end < 0:
        return {}
    block = text[3:end]
    data = {}
    lines = block.splitlines()
    i = 0
    while i < len(lines):
        m = re.match(r"^(name|description):\s*(.*)$", lines[i])
        if m:
            key, val = m.group(1), m.group(2).strip()
            if val in (">", ">-", "|", "|-", ""):
                parts = []
                i += 1
                while i < len(lines) and (lines[i].startswith((" ", "\t"))
                                          or not lines[i].strip()):
                    if lines[i].strip():
                        parts.append(lines[i].strip())
                    i += 1
                data[key] = " ".join(parts)
                continue
            # continuation lines indented under a plain scalar
            parts = [val]
            j = i + 1
            while j < len(lines) and re.match(r"^\s{2,}\S", lines[j]) \
                    and not re.match(r"^\s+[\w-]+:", lines[j]):
                parts.append(lines[j].strip())
                j += 1
            data[key] = " ".join(parts)
            i = j
            continue
        i += 1
    for k in data:
        v = data[k].strip().strip('"').strip("'").strip()
        if "\\u" in v or "\\\\" in v:
            try:
                v = v.encode("utf-8").decode("unicode_escape")
            except (UnicodeDecodeError, ValueError):
                pass
        data[k] = v
    return data


def clean_md(s, cap=500):
    s = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", s)
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"[*_`#]", "", s)
    s = s.replace("<", "&lt;").replace(">", "&gt;")
    s = re.sub(r"~/(workspace|memory|docs)/", r"\1/", s)
    s = s.replace("/opt/hatch/bin/", "")
    s = re.sub(r"\s+", " ", s).strip()
    if len(s) > cap:
        s = s[:cap].rsplit(" ", 1)[0] + "…"
    return s


def body_of(text):
    if text.startswith("---"):
        end = text.find("\n---", 3)
        if end >= 0:
            nl = text.find("\n", end + 1)
            return text[nl + 1:] if nl >= 0 else ""
    return text


def extract_how(text):
    """First real paragraph, section headings, and workflow steps."""
    body = body_of(text)
    lines = body.splitlines()
    paras = []
    buf = []
    in_code = False
    skip_section = False
    for line in lines:
        s = line.strip()
        if s.startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue
        hm = re.match(r"^#{1,3}\s+(.+)$", s)
        if hm:
            if buf:
                paras.append(" ".join(buf)); buf = []
            skip_section = bool(re.search(
                r"initial response|when invoked|first response",
                hm.group(1), re.I))
            continue
        if skip_section:
            continue
        if not s:
            if buf:
                paras.append(" ".join(buf)); buf = []
            continue
        if s.startswith(("<", "|", "![", "---", ">")):
            if buf:
                paras.append(" ".join(buf)); buf = []
            continue
        buf.append(re.sub(r"^[-*]\s+", "", s))
        if sum(len(b) for b in buf) > 700:
            paras.append(" ".join(buf)); buf = []
    if buf:
        paras.append(" ".join(buf))
    para = ""
    for cand in paras:
        low = cand.lower()
        if len(cand) < 40:
            continue
        if low.startswith(("when this skill", "respond only",
                           "do not provide", "you are an ai")):
            continue
        para = cand
        break
    if not para and paras:
        para = max(paras, key=len)
    headings = []
    for line in lines:
        m = re.match(r"^#{2,3}\s+(.+)$", line)
        if m:
            h = clean_md(m.group(1), 80)
            if h and h not in headings:
                headings.append(h)
    steps = []
    capture = False
    for line in lines:
        m = re.match(r"^#{2,3}\s+(.+)$", line)
        if m:
            capture = bool(re.search(
                r"workflow|how|steps|process|instructions|usage|quick ?start|"
                r"getting started|procedure|method", m.group(1), re.I))
            continue
        if capture:
            sm = re.match(r"^\s*(?:[-*]|\d+[.)])\s+(.+)$", line)
            if sm:
                step = clean_md(sm.group(1), 170)
                if step:
                    steps.append(step)
                if len(steps) >= 5:
                    break
    return clean_md(para, 520), headings[:10], steps


def appendix_desc(inst):
    """Public-safe one-liner for a Muse system skill: title + first
    sentence that carries no internal paths or guardrail text."""
    text = inst["text"]
    title = ""
    m = re.search(r"^#\s+(.+)$", text, re.M)
    if m:
        title = clean_md(m.group(1), 80)
    para, _, _ = extract_how(text)
    bad = ("~/", "/opt/", "muse.", "jarvis", "regulation", "this user",
           "do not offer", "prohibit", "cli", "bin/")
    for sent in re.split(r"(?<=\.)\s+", para):
        sent = sent.strip()
        if len(sent) >= 40 and not any(b in sent.lower() for b in bad):
            return clean_md(sent, 320)
    desc = inst["description"]
    if desc and not any(b in desc.lower() for b in bad):
        return clean_md(desc, 320)
    return title or inst["name"]


def slugify(name):
    s = re.sub(r"\s+", "-", name.strip())
    s = re.sub(r"[^A-Za-z0-9._-]", "-", s)
    return s.strip("-") or "skill"


def scan_root(label, root):
    found = []
    if not os.path.isdir(root):
        print(f"WARN root missing: {root}", file=sys.stderr)
        return found
    for dp, dn, fn in os.walk(root):
        dn[:] = sorted(d for d in dn if d not in EXCLUDE_DIRS)
        if "SKILL.md" in fn:
            if re.search(r"/tests?/(.*/)?(oracle|fixtures?)/", dp + "/"):
                continue  # test-fixture skill, not a real installed skill
            path = os.path.join(dp, "SKILL.md")
            try:
                text = open(path, encoding="utf-8", errors="replace").read()
            except OSError:
                continue
            fm = parse_frontmatter(text)
            name = fm.get("name") or os.path.basename(dp)
            desc = fm.get("description", "")
            if not desc:
                para, _, _ = extract_how(text)
                desc = para
            found.append({
                "name": name, "description": desc, "dir": dp,
                "root_label": label, "root": root, "text": text,
            })
    return found


def categorize(name, desc, root_label, overrides):
    if name in overrides:
        return overrides[name], []
    hay_name = name.lower().replace("-", " ").replace("_", " ")
    hay_desc = desc.lower()
    scores = {}
    for cat, pats in COMPILED.items():
        score = 3.0 * sum(1 for p in pats if p.search(hay_name)) \
            + 1.0 * sum(1 for p in pats if p.search(hay_desc))
        if score:
            scores[cat] = score
    hint = ROOT_HINTS.get(root_label)
    if hint:
        scores[hint[0]] = scores.get(hint[0], 0) + hint[1]
    if not scores:
        return FALLBACK.get(root_label, "Agents-Workflows"), ["fallback"]
    ranked = sorted(scores.items(),
                    key=lambda kv: (-kv[1], CATEGORIES.index(kv[0])))
    top_cat, top_score = ranked[0]
    tags = [c for c, s in ranked[1:]
            if s >= max(3.0, 0.6 * top_score)][:3]
    return top_cat, tags


def secret_scan(data):
    """Return pattern label if a real-looking secret is present, else None."""
    if b"\x00" in data[:8192]:
        return None  # binary
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        text = data.decode("utf-8", errors="ignore")
    for label, pat in SECRET_PATTERNS:
        for m in pat.finditer(text):
            val = m.group(0).lower()
            if any(h in val for h in ("example", "xxxx", "placeholder")):
                continue
            return label
    for m in GENERIC_ASSIGN.finditer(text):
        val = m.group(2)
        low = val.lower()
        if any(h in low for h in PLACEHOLDER_HINTS):
            continue
        # Real secrets are single high-entropy tokens. Sentences, error
        # messages and form labels assigned to password/token fields are
        # not secrets, so require: no whitespace, token charset, >=20
        # chars, letters+digits, and decent character variety.
        if len(val) < 20 or re.search(r"\s", val):
            continue
        if not re.fullmatch(r"[A-Za-z0-9_\-+/=.]+", val):
            continue
        if not (re.search(r"[A-Za-z]", val) and re.search(r"[0-9]", val)):
            continue
        if len(set(val)) < 10:
            continue
        return "generic-assignment:" + m.group(1).lower()
    return None


def find_license(skill_dir, root):
    d = skill_dir
    while True:
        for fn in sorted(os.listdir(d)) if os.path.isdir(d) else []:
            if re.match(r"(?i)^(license|licence|copying)(\..*)?$", fn):
                p = os.path.join(d, fn)
                if os.path.isfile(p) and not os.path.islink(p):
                    head = open(p, errors="replace").read(2000)
                    for name, pat in [("MIT", r"MIT License"),
                                      ("Apache-2.0", r"Apache License"),
                                      ("GPL", r"GNU GENERAL PUBLIC LICENSE"),
                                      ("BSD", r"BSD|Redistribution and use"),
                                      ("ISC", r"ISC License")]:
                        if re.search(pat, head):
                            return name
                    return "see LICENSE file"
        if os.path.abspath(d) == os.path.abspath(root) or d == os.path.dirname(d):
            return None
        d = os.path.dirname(d)


def main():
    dry = "--dry-run" in sys.argv
    overrides_path = os.path.join(OUT, "scripts/category-overrides.json")
    overrides = {}
    if os.path.exists(overrides_path):
        overrides = json.load(open(overrides_path))

    instances = []
    for label, root in ROOTS:
        got = scan_root(label, root)
        print(f"{label}: {len(got)} SKILL.md")
        instances.extend(got)
    system = [s for s in scan_root("system", SYSTEM_ROOT)
              if "/templates/" not in s["dir"]]
    print(f"system (appendix only): {len(system)}")

    all_skill_dirs = {i["dir"] for i in instances}
    canon = {}
    alternates = defaultdict(list)
    for inst in instances:  # ROOTS already in priority order
        if inst["name"] in canon:
            alternates[inst["name"]].append(inst)
        else:
            canon[inst["name"]] = inst
    print(f"instances={len(instances)} distinct={len(canon)}")

    # Assign categories + destination folders (handle slug collisions).
    used_dest = {}
    entries = []
    for name in sorted(canon, key=str.lower):
        inst = canon[name]
        cat, tags = categorize(name, inst["description"],
                               inst["root_label"], overrides)
        slug = slugify(name)
        dest = f"{cat}/{slug}"
        if dest.lower() in used_dest:
            slug = slug + "-" + inst["root_label"].lower()
            dest = f"{cat}/{slug}"
        used_dest[dest.lower()] = name
        entries.append({**inst, "category": cat, "tags": tags,
                        "slug": slug, "dest": dest})

    if not dry:
        for top in GENERATED_TOP:
            p = os.path.join(OUT, top)
            if os.path.isdir(p):
                shutil.rmtree(p)

    excluded = []       # {skill, file, reason}
    skipped_links = []  # {skill, file}
    for e in entries:
        src = e["dir"]
        dst = os.path.join(OUT, e["dest"])
        files = []
        total = 0
        sub_counts = Counter()
        for dp, dn, fn in os.walk(src):
            keep = []
            for d in sorted(dn):
                full = os.path.join(dp, d)
                rel = os.path.relpath(full, src)
                if os.path.islink(full):
                    skipped_links.append({"skill": e["name"], "file": rel})
                    continue
                if d in EXCLUDE_DIRS:
                    continue
                if full in all_skill_dirs:
                    # Nested skill: it is its own library entry.
                    e.setdefault("nested", []).append(
                        os.path.basename(full))
                    continue
                keep.append(d)
            dn[:] = keep
            for f in sorted(fn):
                full = os.path.join(dp, f)
                rel = os.path.relpath(full, src)
                if os.path.islink(full):
                    skipped_links.append({"skill": e["name"], "file": rel})
                    continue
                if EXCLUDE_FILE_RE.search(f):
                    excluded.append({"skill": e["name"], "file": rel,
                                     "reason": "credential/env filename"})
                    continue
                try:
                    data = open(full, "rb").read()
                except OSError as exc:
                    excluded.append({"skill": e["name"], "file": rel,
                                     "reason": f"unreadable: {exc}"})
                    continue
                hit = secret_scan(data)
                if hit:
                    excluded.append({"skill": e["name"], "file": rel,
                                     "reason": f"secret-scan:{hit}"})
                    continue
                files.append(rel)
                total += len(data)
                top = rel.split(os.sep)[0] if os.sep in rel else "(root files)"
                sub_counts[top] += 1
                if not dry:
                    target = os.path.join(dst, rel)
                    os.makedirs(os.path.dirname(target), exist_ok=True)
                    shutil.copy2(full, target)
        e["files"] = len(files)
        e["bytes"] = total
        e["contents"] = dict(sub_counts.most_common())
        e["root_files"] = sorted(f for f in files if os.sep not in f)
        e["license"] = find_license(src, e["root"]) or (
            "MIT (ECC upstream)" if e["root_label"] == "ECC" else None)
        para, headings, steps = extract_how(e["text"])
        e["how_para"] = para
        e["headings"] = headings
        e["steps"] = steps
        e["alternates"] = [
            {"root": a["root_label"],
             "path": os.path.relpath(a["dir"], WS)}
            for a in alternates.get(e["name"], [])]

    cat_counts = Counter(e["category"] for e in entries)
    summary = {
        "total_skills": len(entries),
        "total_instances_scanned": len(instances),
        "total_files": sum(e["files"] for e in entries),
        "total_bytes": sum(e["bytes"] for e in entries),
        "categories": {c: cat_counts.get(c, 0) for c in CATEGORIES},
        "system_skills_appendix": len(system),
        "excluded_files": len(excluded),
        "skipped_symlinks": len(skipped_links),
    }
    print(json.dumps(summary, indent=2))
    print("excluded:", json.dumps(excluded, indent=2)[:4000])
    print("skipped symlinks:", len(skipped_links), skipped_links[:10])
    fallbacks = [e["name"] for e in entries if e["tags"] == ["fallback"]]
    print("fallback-categorized:", len(fallbacks), fallbacks[:40])

    manifest = {
        "generated": "scripts/build-library.py",
        "summary": summary,
        "skills": [{
            "name": e["name"], "category": e["category"], "tags": e["tags"],
            "path": e["dest"], "description": e["description"],
            "source_root": e["root_label"],
            "source_path": os.path.relpath(e["dir"], WS),
            "alternates": e["alternates"], "files": e["files"],
            "bytes": e["bytes"], "contents": e["contents"],
            "license": e["license"],
            "nested_skills_excluded": e.get("nested", []),
        } for e in entries],
        "excluded_files": excluded,
        "skipped_symlinks": skipped_links,
        "system_skills_appendix": [
            {"name": s["name"], "description": appendix_desc(s)}
            for s in sorted(system, key=lambda s: s["name"].lower())],
    }
    if dry:
        print("dry-run: nothing written")
        return
    os.makedirs(os.path.join(OUT, "docs"), exist_ok=True)
    with open(os.path.join(OUT, "docs/manifest.json"), "w") as fh:
        json.dump(manifest, fh, indent=1)
    libraries = load_component_libraries()
    for lib in libraries:
        print(f"components: {lib['library']} {lib['total']} from "
              f"docs/{lib['_manifest']}")
    extras = load_extras()
    write_know(entries, system, summary, libraries, extras)
    write_readme(entries, summary, libraries, extras)
    write_components_index(libraries)
    print("wrote docs/manifest.json, know.md, README.md")


LIBRARY_INFO = {
    "Motion Brew": {
        "folder": "Motion-Brew",
        "blurb": "Animated React components from "
                 "[Motion Brew](https://motion-brew.com), pulled through "
                 "its public MCP server. Each component is one "
                 "self-contained `.tsx` file (animated icons and the "
                 "`cn()` helper inside) with a README (props, usage, "
                 "packages) and `metadata.json` beside it. Needs React 18 "
                 "or 19 and Tailwind CSS v4, plus the npm packages listed "
                 "per component. MIT License, \u00a9 Md Eftakher.",
        "refresh": "python3 scripts/pull-motion-brew.py",
    },
    "Velora": {
        "folder": "Velora",
        "blurb": "React components and blocks from "
                 "[Velora UI](https://velora.colorlib.com) by Colorlib, "
                 "pulled from its shadcn registry as data. Each folder "
                 "holds the exact registry source file(s), a README with "
                 "example usage, props and dependencies, and "
                 "`metadata.json`. React 19, Tailwind CSS v4 and shadcn; "
                 "about half need the `motion` package. MIT License.",
        "refresh": "python3 scripts/pull-velora.py",
    },
    "React Bits": {
        "folder": "React-Bits",
        "blurb": "Index of [React Bits](https://reactbits.dev) components. "
                 "**Source is not copied here**: React Bits is MIT + "
                 "Commons Clause, which forbids redistributing the "
                 "components themselves in a bundle. Each folder holds "
                 "metadata, variants, dependencies and the install "
                 "command instead; fetch the code from the registry with "
                 "the `@react-bits` shadcn registry config shown in "
                 "`Components/React-Bits/README.md`. A private local-only "
                 "source mirror (all 424, TS-TW/TS variants) lives outside "
                 "this repo at `~/workspace/React-Bits-Local/` "
                 "(`pull-local.py` refreshes it) — never publish it.",
        "refresh": "python3 scripts/pull-react-bits.py",
    },
    "shadcn-ui": {
        "folder": "shadcn-ui",
        "blurb": "UI components from [shadcn/ui](https://ui.shadcn.com) "
                 "(github.com/shadcn-ui/ui), registry components only, "
                 "with upstream examples where provided. Copy a component "
                 "folder into a shadcn project, or install with "
                 "`npx shadcn@latest add <name>` after "
                 "`npx shadcn@latest init`. MIT License.",
        "refresh": "python3 scripts/pull-shadcn-coss.py",
    },
    "coss-ui": {
        "folder": "coss-ui",
        "blurb": "Components from [coss ui](https://coss.com/ui) "
                 "(github.com/cosscom/ui), the Cal.com design system, "
                 "packages/ui only, with examples where provided. "
                 "MIT License.",
        "refresh": "python3 scripts/pull-shadcn-coss.py",
    },
    "Keyline Icons": {
        "folder": "Keyline-Icons",
        "blurb": "Every icon from `@keyline-icons/react`, extracted as "
                 "individual files by style (stroke, two-tone, duotone, "
                 "fill; rounded/sharp), 24x24 grid, built for shadcn/ui. "
                 "Install in a project with "
                 "`npm i @keyline-icons/react`. MIT License.",
        "refresh": "python3 scripts/pull-keyline-icons.py",
    },
    "EasyUI": {
        "folder": "EasyUI",
        "blurb": "Animated React components from "
                 "[EasyUI](https://easyui.site) "
                 "(github.com/Surajmaurya1/easyui), pulled from its "
                 "shadcn registry + repo tarball as data, with upstream "
                 "usage examples, props and accessibility notes. "
                 "MIT License, © Suraj Maurya.",
        "refresh": "python3 scripts/pull-easyui-pinui.py",
    },
    "PinUI": {
        "folder": "PinUI",
        "blurb": "Components and Blocx blocks from "
                 "[PinUI](https://www.pinui.xyz), pulled from its "
                 "shadcn registry as data. MIT per pinui.xyz/terms "
                 "(redistribution expressly contemplated; Pin UI "
                 "name/mark and demo media not covered).",
        "refresh": "python3 scripts/pull-easyui-pinui.py",
    },
    "OpenSourceUI": {
        "folder": "OpenSourceUI",
        "blurb": "Copy-paste React components from "
                 "[OpenSourceUI](https://opensourceui.in) "
                 "(github.com/bidyut10/opensourceui), catalogued from "
                 "its showcase registry with usage per component. "
                 "MIT License.",
        "refresh": "python3 scripts/pull-opensourceui-panelui.py",
    },
    "PanelUI": {
        "folder": "PanelUI",
        "blurb": "Web (React) and Native (React Native/Expo) "
                 "components plus native blocks from PanelUI "
                 "(github.com/panel-ui/PanelUI) by Khalid Abdi, with "
                 "upstream reference docs per item. Scaffold a project "
                 "with `npx create-panelui-app@latest` (documented as "
                 "text, never run here). MIT License.",
        "refresh": "python3 scripts/pull-opensourceui-panelui.py",
    },
    "Liquid-Glass": {
        "folder": "Liquid-Glass",
        "blurb": "The `@samasante/liquid-glass` React component "
                 "(install with `pnpm add @samasante/liquid-glass`): "
                 "exact dist files plus original TS sources recovered "
                 "from the bundle sourcemap, full props/optics table "
                 "in its README. Zero runtime deps, react peer. "
                 "MIT License, © Sam Asante.",
        "refresh": "python3 scripts/pull-liquid-glass-toolcraft.py",
    },
    "Toolcraft": {
        "folder": "Toolcraft",
        "blurb": "UI primitives/composites/controls, runtime modules "
                 "and the starter app from `@pixel-point/toolcraft` "
                 "(scaffold with `npx @pixel-point/toolcraft create`, "
                 "documented as text, never run here), vendored from "
                 "the npm tarball; CLI generator, e2e/check harnesses "
                 "and prebuilt artefacts excluded (listed in the "
                 "manifest). MIT License, © Pixel Point.",
        "refresh": "python3 scripts/pull-liquid-glass-toolcraft.py",
    },
    "Penpot": {
        "folder": "Penpot",
        "blurb": "**Index only — no Penpot source in this repo.** "
                 "[Penpot](https://penpot.app) is the open-source "
                 "design tool (github.com/penpot/penpot, MPL-2.0 "
                 "monorepo). This section maps its frontend design "
                 "system, design-token tooling, templates/libraries, "
                 "plugin system and self-hosting, with paths into a "
                 "private local clone at `~/workspace/penpot-local/` "
                 "(never publish that clone as part of this repo).",
        "refresh": "python3 scripts/pull-penpot-index.py",
    },
}
LIBRARY_ORDER = ["Motion Brew", "Velora", "React Bits", "shadcn-ui",
                 "coss-ui", "Keyline Icons", "EasyUI", "PinUI",
                 "OpenSourceUI", "PanelUI", "Liquid-Glass", "Toolcraft",
                 "Penpot"]


def load_component_libraries():
    """All docs/components-<library>.json manifests, in display order."""
    docs = os.path.join(OUT, "docs")
    libs = []
    if os.path.isdir(docs):
        for name in sorted(os.listdir(docs)):
            if not (name.startswith("components-")
                    and name.endswith(".json")):
                continue
            try:
                data = json.load(open(os.path.join(docs, name)))
            except (OSError, ValueError):
                continue
            if not data.get("components") and not data.get("total"):
                continue
            data["_manifest"] = name
            libs.append(data)
    libs.sort(key=lambda d: (LIBRARY_ORDER.index(d["library"])
                             if d.get("library") in LIBRARY_ORDER else 99,
                             d.get("library", "")))
    return libs


def load_extras():
    """Inspiration + mattpocock manifests and ShapeFS connector status."""
    extras = {}
    for key, fname in (("inspiration", "inspiration-manifest.json"),
                       ("mattpocock", "mattpocock-skills.json"),
                       ("round3", "skills-round3.json"),
                       ("fonts", "fonts-fontshare.json"),
                       ("inspo", "inspo-manifest.json")):
        path = os.path.join(OUT, "docs", fname)
        if os.path.exists(path):
            try:
                extras[key] = json.load(open(path))
            except (OSError, ValueError):
                pass
    extras["shapefs_connected"] = os.path.exists(os.path.join(
        WS, "custom-connectors", "custom.shapefs", "CONNECTOR.md"))
    extras["inspo_connected"] = os.path.exists(os.path.join(
        WS, "custom-connectors", "custom.inspo", "CONNECTOR.md"))
    return extras


def comp_deps(comp):
    deps = comp.get("dependencies") or comp.get("npm_packages") or []
    if isinstance(deps, dict):
        deps = list(deps)
    return ", ".join(deps) or "\u2014"


def comp_blurb(comp):
    text = comp.get("blurb") or comp.get("description", "") or ""
    return clean_md(text, 300).replace("|", "\\|")


def fmt_size(n):
    if n >= 1_000_000:
        return f"{n/1e6:.1f} MB"
    if n >= 1_000:
        return f"{n/1e3:.0f} KB"
    return f"{n} B"



CATEGORY_BLURB = {
    "Code/Frontend-UI": "Web/desktop UI: React, CSS, components, design systems, accessibility",
    "Code/Backend": "APIs, servers, databases, auth, payments",
    "Code/Mobile": "iOS, Android, Flutter, React Native",
    "Code/DevOps-Cloud": "Docker, Kubernetes, CI/CD, cloud, observability",
    "Code/Testing-QA": "Unit/E2E testing, QA, debugging, verification",
    "Code/Security": "AppSec, audits, threat modeling, hardening",
    "Code/Data-AI-ML": "ML, LLMs, RAG, data engineering and analysis",
    "Code/Languages-Frameworks": "Language/framework patterns, refactoring, architecture, game dev",
    "Agents-Workflows": "Agent harnesses, orchestration, prompting, skill authoring, automation",
    "Video": "Video editing/generation, Remotion, HyperFrames, ffmpeg, captions",
    "Animations": "UI/motion animation, easing, transitions, micro-interactions",
    "Design": "Brand, graphics, illustration, typography, non-UI design",
    "Product-Business": "Product, marketing, sales, finance, operations",
    "Research-Writing": "Research, writing, documentation, knowledge work",
    "Life-Productivity": "Travel, health, shopping, scheduling, personal productivity",
}

LIBRARY_SHORT = {
    "Motion Brew": "Animated React components (cards, charts, galleries) via public MCP",
    "Velora": "Animated components + landing-page blocks (Colorlib)",
    "React Bits": "Text/animation/background components — index only, licence gate",
    "shadcn-ui": "shadcn/ui registry components + upstream examples",
    "coss-ui": "coss ui components + examples (incl. chat set)",
    "Keyline Icons": "2,525 icons x 8 style variants, SVG + TSX each",
    "EasyUI": "Micro-animated React components with examples",
    "PinUI": "Physics-y components + Blocx blocks",
    "OpenSourceUI": "Copy-paste React components across 31 categories",
    "PanelUI": "React web + React Native components and blocks",
    "Liquid-Glass": "Headless liquid-glass lens refracting the live DOM",
    "Toolcraft": "Toolcraft UI primitives, runtime and starter",
    "Penpot": "Penpot design-tool index (monorepo not vendored)",
}


def anchor(heading):
    """GitHub markdown anchor for a heading's text."""
    a = heading.lower()
    a = re.sub(r"[^a-z0-9 _-]", "", a)
    return "#" + a.replace(" ", "-")


def cat_anchor(cat, count):
    return anchor("%s (%s skills)" % (cat, count))


def licence_gates_md():
    return [
        "| Source | In this repo | Why |",
        "|---|---|---|",
        "| React Bits (424) | Index, metadata, install commands — **no source** | MIT + Commons Clause forbids redistributing the components themselves |",
        "| Fontshare ITF families (64) | Index, CSS imports, download links — **no font files** | ITF Free Font License forbids redistribution via a repository |",
        "| Fontshare OFL families (36) | **Full packages** with `License/OFL.txt` | SIL OFL 1.1 allows redistribution with licence |",
        "| Muse system skills (57) | Appendix listing only | Muse built-ins, no redistribution licence |",
        "| Penpot (38) | Index entries with paths | MPL-2.0 design-tool monorepo, not vendored |",
        "| Inspo archive (832 sites) | Site index, palettes, structure | Screenshots are third-party site captures, kept local-only |",
        "| Inspiration screens/pins | Curated reference images with source links | Third-party design work, inspiration only — credit creators, do not reuse commercially |",
        "| Everything else | Full source with licence/attribution | MIT or similarly permissive |",
        "",
    ]


def write_know(entries, system, summary, libraries=None, extras=None):
    libraries = libraries or []
    extras = extras or {}
    by_cat = defaultdict(list)
    for e in entries:
        by_cat[e["category"]].append(e)
    total_items = sum(lib["total"] for lib in libraries)
    fonts = extras.get("fonts") or {}
    inspo = extras.get("inspo") or {}
    out = []
    out.append("# know.md \u2014 the complete index\n")
    out.append(
        "Everything in this repo, explained: every skill (what it does, "
        "how it works, what it contains, where it came from), every "
        "component and icon library item, every font family, and every "
        "inspiration collection. If it is in Skill-Info, it is listed "
        "here; if it is licence-gated out of the repo, it is listed here "
        "too, with the reason.\n")
    out.append("| | Count |")
    out.append("|---|---:|")
    out.append(f"| Agent skills | {summary['total_skills']} |")
    out.append(f"| Component + icon items ({len(libraries)} libraries) "
               f"| {total_items:,} |")
    if fonts:
        out.append(f"| Fontshare families indexed "
                   f"| {fonts.get('total_families')} "
                   f"({fonts.get('total_styles')} styles) |")
    if inspo:
        out.append(f"| Inspo archive sites indexed | {inspo.get('total')} |")
    out.append(f"| Muse system skills (appendix only) | {len(system)} |")
    out.append("")
    out.append("## Contents\n")
    out.append("**Skills** \u2014 " + " \u00b7 ".join(
        f"[{cat}]({cat_anchor(cat, summary['categories'][cat])}) "
        f"({summary['categories'][cat]})" for cat in CATEGORIES) + "\n")
    if libraries:
        out.append("**Components** \u2014 " + " \u00b7 ".join(
            f"[{lib['library']}]"
            "(" + anchor("Components: %s (%s items)" % (lib['library'], lib['total'])) + ") "
            f"({lib['total']:,})" for lib in libraries) + "\n")
    out.append(
        "**Inspiration** \u2014 [Brand guidelines & screens]"
        "(#inspiration-brand-guidelines--screens) \u00b7 "
        "[Fontshare fonts](#inspiration-fontshare-fonts-36-ofl-in-repo-64-index-only) \u00b7 "
        "[Inspo archive](#inspiration-inspo-archive-index-only)\n")
    out.append(
        "**Provenance & connections** \u2014 "
        "[Skills added in round 3](#skills-added-in-round-3) \u00b7 "
        "[mattpocock/skills](#skills-from-mattpocockskills) \u00b7 "
        "[ShapeFS MCP](#shapefs-shape-mcp) \u00b7 "
        "[Inspo MCP](#inspo-mcp) \u00b7 "
        "[Appendix: Muse system skills]"
        "(#appendix-muse-system-skills-not-in-this-repo)\n")
    out.append("## How to download\n")
    out.append(
        "```bash\n"
        "# everything\n"
        "git clone https://github.com/GeltraxGT/Skill-Info.git\n\n"
        "# just the folders you want (sparse checkout)\n"
        "git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git\n"
        "cd Skill-Info\n"
        "git sparse-checkout set Code/Frontend-UI Animations Components\n"
        "```\n\n"
        "Or GitHub's *Code \u2192 Download ZIP*. One skill or component: "
        "sparse-checkout just its path, e.g. "
        "`git sparse-checkout set Video/remotion-best-practices`.\n")
    out.append("## How to read the entries\n")
    out.append(
        f"Skills ({summary['total_skills']}, "
        f"{summary['total_files']:,} files, "
        f"{fmt_size(summary['total_bytes'])}) were deduped from "
        f"{summary['total_instances_scanned']} installed copies across the "
        "owner's workspaces plus the ECC reference collection. Each skill "
        "has one primary category home and keeps its original internal "
        "structure (`SKILL.md`, `references/`, `scripts/`, `assets/`\u2026), "
        "so a downloaded folder works standalone: drop it into your "
        "agent's skills directory (`.agents/skills/`, `~/.claude/skills/`\u2026) "
        "and the agent picks it up by its `SKILL.md` description. "
        "**Also fits** lists other categories a skill belongs to; "
        "**Source** is where the canonical copy came from; **Also found "
        "in** lists duplicate installs deduped away. Nested sub-skills "
        "inside a bundle are separate entries, not duplicated inside the "
        "parent folder.\n\n"
        "Components are arranged `Components/<Library>/<Category>/<item>/`; "
        "each item folder holds its source (where the licence allows), a "
        "README with example usage, props and dependencies, and "
        "`metadata.json`. The tables below give every item's path, "
        "dependencies and one-line description.\n")
    out.append("## Licence gates\n")
    out.append(
        "Not everything could be copied into a public repo. The gates "
        "below are deliberate and recorded per library; everything else "
        "ships with source and attribution.\n")
    out.extend(licence_gates_md())
    out.append("## Skill categories\n")
    out.append("| Category | Skills | What belongs here |")
    out.append("|---|---:|---|")
    for cat in CATEGORIES:
        out.append(f"| [{cat}]({cat_anchor(cat, summary['categories'][cat])}) "
                   f"| {summary['categories'][cat]} | {CATEGORY_BLURB[cat]} |")
    out.append("")
    if libraries:
        out.append("## Component libraries\n")
        out.append("| Library | Items | What it is | Licence |")
        out.append("|---|---:|---|---|")
        for lib in libraries:
            folder = LIBRARY_INFO.get(lib.get("library"), {}).get(
                "folder", lib.get("library", ""))
            lic = clean_md(lib.get("license", ""), 90)
            out.append(
                f"| [{lib['library']}]"
                "(" + anchor("Components: %s (%s items)" % (lib['library'], lib['total'])) + ") "
                f"| {lib['total']:,} | "
                f"{LIBRARY_SHORT.get(lib['library'], '')} | {lic} |")
        out.append("")

    round3_status = {}
    for sk in (extras.get("round3") or {}).get("skills", []):
        if sk.get("inProgress"):
            round3_status[sk["name"]] = (
                "**Status:** in-progress upstream (mattpocock/skills, "
                "installed on request; expect changes)")
        elif sk.get("mattpocockBucket") == "misc":
            round3_status[sk["name"]] = (
                "**Status:** misc/frozen upstream (mattpocock/skills, "
                "installed on request)")
    for cat in CATEGORIES:
        skills = sorted(by_cat.get(cat, []), key=lambda e: e["name"].lower())
        out.append(f"## {cat} ({len(skills)} skills)\n")
        for e in skills:
            out.append(f"### {e['name']}\n")
            meta = [f"**Path:** `{e['dest']}/`"]
            if e["name"] in round3_status:
                meta.append(round3_status[e["name"]])
            if e["tags"] and e["tags"] != ["fallback"]:
                meta.append("**Also fits:** " + ", ".join(e["tags"]))
            meta.append(f"**Size:** {e['files']} files, {fmt_size(e['bytes'])}")
            if e["license"]:
                meta.append(f"**License:** {e['license']}")
            out.append(" · ".join(meta) + "\n")
            if e["description"]:
                out.append(f"**What it does:** {clean_md(e['description'], 700)}\n")
            how = []
            if e["how_para"] and e["how_para"] not in (e["description"] or ""):
                how.append(e["how_para"])
            if e["steps"]:
                how.append("Workflow: " + " → ".join(e["steps"]) + ".")
            if e["headings"]:
                how.append("Key sections in its SKILL.md: "
                           + "; ".join(e["headings"][:8]) + ".")
            if how:
                out.append("**How it works:** " + " ".join(how) + "\n")
            if e["files"] == 1:
                contents = "SKILL.md only"
            else:
                parts = [f"{k}/ ({v})" for k, v in
                         list(e["contents"].items())[:8]
                         if k != "(root files)"]
                if e["root_files"]:
                    parts.append("root: " + ", ".join(e["root_files"][:6]))
                contents = ", ".join(parts)
            out.append(f"**Contents:** {contents}\n")
            src = f"**Source:** {e['root_label']} — `{os.path.relpath(e['dir'], WS)}`"
            if e["alternates"]:
                alts = "; ".join(f"{a['root']}: `{a['path']}`"
                                 for a in e["alternates"][:6])
                if len(e["alternates"]) > 6:
                    alts += f"; +{len(e['alternates']) - 6} more"
                src += f" · **Also found in:** {alts}"
            if e.get("nested"):
                src += (" · **Bundled sub-skills** (separate entries here): "
                        + ", ".join(sorted(set(e["nested"]))[:12]))
            out.append(src + "\n")

    for lib in libraries:
        info = LIBRARY_INFO.get(lib.get("library"), {})
        folder = info.get("folder", lib.get("library", ""))
        comp_cats = lib.get("categories", {})
        out.append(f"## Components: {lib['library']} "
                   f"({lib['total']} items)\n")
        blurb = info.get("blurb") or clean_md(lib.get("description", ""), 600)
        fetched = lib.get("fetched", "")
        out.append(
            f"{blurb} Pulled {fetched} as data (no install commands run, "
            f"no code executed). Index: `Components/{folder}/README.md`. "
            f"Manifest: `docs/{lib['_manifest']}`. Refresh with "
            f"`{info.get('refresh', 'the pull script in scripts/')}`.\n")
        out.append("| Category | Items |")
        out.append("|---|---:|")
        for cat, count in comp_cats.items():
            out.append(f"| Components/{folder}/{cat} | {count} |")
        out.append("")
        by_comp_cat = defaultdict(list)
        for comp in lib.get("components", []):
            by_comp_cat[comp.get("category", "")].append(comp)
        for cat in comp_cats:
            items = sorted(by_comp_cat.get(cat, []),
                           key=lambda c: c.get("slug", ""))
            if not items:
                continue
            out.append(f"### Components/{folder}/{cat} "
                       f"({len(items)} items)\n")
            out.append("| Item | Path | Dependencies | What it does | "
                       "Example |")
            out.append("|---|---|---|---|---|")
            for comp in items:
                name = comp.get("name") or comp.get("slug", "")
                path = comp.get("path", "")
                example = f"`{path}/README.md`" if path else "\u2014"
                out.append(
                    f"| {name} | `{path}/` | {comp_deps(comp)} | "
                    f"{comp_blurb(comp)} | {example} |")
            out.append("")
        icon_names = []
        for comp in lib.get("components", []):
            for icon in comp.get("icons", []):
                name = icon.get("name") if isinstance(icon, dict) else icon
                if name and name not in icon_names:
                    icon_names.append(name)
        if icon_names:
            out.append(f"**All {len(icon_names)} distinct icon names** "
                       "(each in every style above; per-style indexes "
                       "with file links are in each style folder's "
                       "README):\n")
            out.append(", ".join(sorted(icon_names)) + "\n")

    insp = extras.get("inspiration")
    if insp:
        out.append("## Inspiration: brand guidelines & screens\n")
        out.append(
            "Reference boards for brand-guideline work in `Inspiration/` "
            "(third-party brand work, inspiration only \u2014 do not reuse "
            "logos or assets commercially). Index: "
            "`Inspiration/README.md`. Deep extraction and reusable "
            "playbook: `Inspiration/brand-guideline-maxxing.md`.\n")
        for img in insp.get("images", []):
            out.append(f"- **{img.get('title', img.get('file', ''))}** "
                       f"(`{img.get('file', '')}`) \u2014 "
                       f"{img.get('shows', '')}")
        for col in insp.get("collections", []):
            out.append(f"- **{col.get('name', '')}** (`{col.get('path', '')}`, "
                       f"{col.get('count', '')}) \u2014 {col.get('shows', '')}")
        out.append("")

    fonts = extras.get("fonts")
    if fonts:
        out.append("## Inspiration: Fontshare fonts (36 OFL in repo, 64 index-only)\n")
        out.append(
            f"All **{fonts.get('total_families', fonts.get('total'))} "
            "Fontshare families** "
            f"({fonts.get('total_styles')} styles) indexed in "
            "`Inspiration/Fonts/README.md` with category, styles, "
            "designer/publisher, CSS `@import` snippet, download URL "
            "and licence per family. **36 SIL OFL families are "
            "published in full** under `Inspiration/Fonts/<slug>/` "
            "(complete package + `License/OFL.txt`); 64 ITF Free Font "
            "License families are index-only — that licence forbids "
            "redistributing the font files (repositories explicitly "
            "named). Binaries for all 100 live in a private local "
            "mirror at `~/workspace/Fonts-Local/Fontshare/` — for ITF "
            "families download your own copy from "
            "[fontshare.com](https://www.fontshare.com). "
            "Manifest: `docs/fonts-fontshare.json`. Refresh with "
            "`python3 scripts/pull-fontshare.py`.\n")
        out.append("| Family | Category | What it is | Index |")
        out.append("|---|---|---|---|")
        for comp in fonts.get("components", []):
            out.append(
                f"| {comp.get('name', '')} | {comp.get('category', '')} "
                f"| {comp_blurb(comp)} | `{comp.get('path', '')}` |")
        out.append("")

    inspo = extras.get("inspo")
    if inspo:
        out.append("## Inspiration: Inspo archive (index only)\n")
        out.append(
            f"[Inspo](https://inspomcp.dev) is a curated archive of "
            f"**{inspo.get('total')} production sites / "
            f"{inspo.get('total_screens')} screens**. Every site is "
            "indexed in `Inspiration/Inspo/README.md` (grouped by "
            "industry, with palette, fonts, macrostructure and mode) "
            "and `docs/inspo-manifest.json`; detailed entry for the "
            "owner-linked example: "
            "`Inspiration/Inspo/daybridge-com.md`. Screenshots belong "
            "to their respective owners: **none are stored in this "
            "repo**; 832 preview thumbnails live in a private local "
            "mirror at `~/workspace/Inspo-Local/`. Refresh with "
            "`python3 scripts/pull-inspo.py`.\n")
        out.append("| Industry | Sites |")
        out.append("|---|---:|")
        for cat, count in inspo.get("categories", {}).items():
            out.append(f"| {cat} | {count} |")
        out.append("")
        out.append("Every indexed site (name — category — palette — "
                   "fonts):\n")
        for comp in inspo.get("components", []):
            palette = " ".join(comp.get("palette") or [])
            fonts_list = ", ".join(comp.get("fonts") or [])
            out.append(
                f"- **{comp.get('name', '')}** "
                f"({comp.get('category', '')}) — "
                f"{clean_md(comp.get('description', ''), 200)} "
                f"Palette: {palette}. Fonts: {fonts_list}. "
                f"Inspo: {comp.get('inspo_url', '')}")
        out.append("")

    round3 = extras.get("round3")
    if round3:
        out.append("## Skills added in round 3\n")
        out.append(
            "Installed into the owner's custom skills from upstream "
            "repos as data (no install commands run), so they appear "
            "in the category sections above. Manifest: "
            "`docs/skills-round3.json`.\n")
        for sk in round3.get("skills", []):
            status = sk.get("status", "")
            extra = ""
            if sk.get("inProgress"):
                extra = " **[in-progress upstream]**"
            elif sk.get("mattpocockBucket") == "misc":
                extra = " **[misc/frozen upstream]**"
            reason = f" — {sk['reason']}" if sk.get("reason") else ""
            out.append(
                f"- **{sk.get('name', '')}** ({status}){extra} — "
                f"{clean_md(sk.get('description', ''), 300)} "
                f"Source: {sk.get('source', '')}; "
                f"{sk.get('license', '')}{reason}")
        out.append("")

    mp = extras.get("mattpocock")
    if mp:
        installed = mp.get("installed", [])
        out.append("## Skills from mattpocock/skills\n")
        out.append(
            f"{len(installed)} skills pulled from "
            "[mattpocock/skills](https://github.com/mattpocock/skills) "
            f"({mp.get('license', 'license in repo')}) and installed into "
            "the owner's custom skills, so they appear in the category "
            "sections above like every other skill. "
            + (f"Skipped collisions (already existed, not overwritten): "
               + ", ".join(c.get("name", "") for c in
                           mp.get("skipped_collisions", [])) + ". "
               if mp.get("skipped_collisions") else "")
            + "The 13 previously excluded in-progress/misc skills "
              "were installed in round 3 on request and are marked "
              "**in-progress** / **misc/frozen** in their entries "
              "above and in the round-3 section. "
              "Manifest: `docs/mattpocock-skills.json`.\n")
        for sk in installed:
            out.append(f"- **{sk.get('name', '')}** \u2014 "
                       f"{clean_md(sk.get('description', ''), 300)}")
        out.append("")

    out.append("## ShapeFS (Shape) MCP\n")
    if extras.get("shapefs_connected"):
        out.append(
            "[ShapeFS](https://shapefs.app/mcp) is a file-workspace MCP "
            "server (files, folders, tags, fields, versions, views). It "
            "is **connected to Muse** as the `custom.shapefs` connector "
            "(OAuth, scope `shape:mcp`, resource "
            "`https://shapefs.app/mcp`) and verified 2026-12-12: "
            "`list-tools` returned 37 tools and a root `list_folder` "
            "read succeeded. Only the 15 read-capability tools are "
            "allowed in the helper (`list_folder`, `view_folder`, "
            "`search`, `read_file`, `inspect_file`, `find_in_file`, "
            "`list_tags`, `list_fields`, `list_versions`, "
            "`list_changes`, `run_view`, `get_link`, `open_link`, "
            "`prepare_download`, `read_contact_sheet`); write, "
            "organize, trash and publish tools stay blocked until the "
            "user approves a task needing them. Connector doc and "
            "helper live outside this repo in "
            "`~/workspace/custom-connectors/custom.shapefs/`. Nothing "
            "is uploaded to Shape without the user's instruction.\n")
    else:
        out.append(
            "[ShapeFS](https://shapefs.app/mcp) is a file-workspace MCP "
            "server (OAuth, scope `shape:mcp`). Connection pending user "
            "sign-in; not yet verified.\n")

    out.append("## Inspo MCP\n")
    if extras.get("inspo_connected"):
        out.append(
            "[Inspo](https://inspomcp.dev) is a curated archive of "
            "832 production sites / 2,320 screens with design-system, "
            "palette, macrostructure and reference-component data. "
            "Its hosted MCP server (`https://inspomcp.dev/api/mcp`, "
            "public, no key, stateless) is **connected to Muse** as "
            "the `custom.inspo` connector and verified 2026-12-12: "
            "`list-tools` returned 15 read-only tools "
            "(`search_screens`, `recommend`, `get_screen`, "
            "`get_design_system`, `find_similar`, `compare`, "
            "`find_by_color`, `find_examples_for_macrostructure`, "
            "`list_collections`, `get_collection`, `get_filters`, "
            "`get_site_pages`, `find_components`, "
            "`find_reference_components`, `get_reference_jsx`) and "
            "live search/get calls succeeded. Connector doc and "
            "helper live outside this repo in "
            "`~/workspace/custom-connectors/custom.inspo/`. The "
            "archive index is in `Inspiration/Inspo/` (see above); "
            "screenshots stay in the local-only mirror.\n")
    else:
        out.append(
            "[Inspo](https://inspomcp.dev) MCP connection pending; "
            "archive index in `Inspiration/Inspo/`.\n")

    out.append("## Appendix: Muse system skills (not in this repo)\n")
    out.append(
        f"These {len(system)} skills are built into Muse and are listed "
        "here for reference only — they are **not copied into this public "
        "repo** (built-ins, no redistribution license). If you use Muse, "
        "you already have them.\n")
    for s in sorted(system, key=lambda s: s["name"].lower()):
        desc = appendix_desc(s) or "—"
        out.append(f"- **{s['name']}** — {desc}")
    out.append("")
    with open(os.path.join(OUT, "know.md"), "w") as fh:
        fh.write("\n".join(out))


def write_readme(entries, summary, libraries=None, extras=None):
    libraries = libraries or []
    extras = extras or {}
    by_cat = Counter(e["category"] for e in entries)
    total_items = sum(lib["total"] for lib in libraries)
    fonts = extras.get("fonts") or {}
    inspo = extras.get("inspo") or {}
    lines = []
    lines.append("# Skill-Info\n")
    lines.append(
        "**One downloadable library: agent skills, UI components, icons, "
        "fonts and design inspiration.** Collected from the owner's "
        "workspaces and upstream sources, deduped, categorized, and "
        "documented item by item in **[know.md](know.md)**.\n")
    lines.append("| | Count | Where |")
    lines.append("|---|---:|---|")
    lines.append(f"| Agent skills | {summary['total_skills']} | "
                 "category folders below |")
    lines.append(f"| Component + icon items | {total_items:,} | "
                 "[Components/](Components/README.md) |")
    if fonts:
        lines.append(f"| Fontshare families | {fonts.get('total_families')} "
                     f"({fonts.get('total_styles')} styles) | "
                     "[Inspiration/Fonts/](Inspiration/Fonts/README.md) |")
    if inspo:
        lines.append(f"| Inspo archive sites indexed | {inspo.get('total')} | "
                     "[Inspiration/Inspo/](Inspiration/Inspo/README.md) |")
    lines.append("| Inspiration screens & pins | 93 images + overviews | "
                 "[Inspiration/](Inspiration/README.md) |")
    lines.append("")
    lines.append("## Quick start\n")
    lines.append(
        "```bash\n"
        "# everything\n"
        "git clone https://github.com/GeltraxGT/Skill-Info.git\n\n"
        "# just the folders you want (sparse checkout)\n"
        "git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git\n"
        "cd Skill-Info\n"
        "git sparse-checkout set Code/Frontend-UI Video Animations Components\n"
        "```\n\n"
        "Or GitHub's *Code \u2192 Download ZIP*. **Use a skill:** copy its "
        "folder into your agent's skills directory (`.agents/skills/`, "
        "`~/.claude/skills/`\u2026) \u2014 it is self-contained and works "
        "as-is. **Use a component:** copy the item folder into your "
        "project and follow its README (example, props, dependencies). "
        "**Find anything:** [know.md](know.md) explains every skill, "
        "component, font and collection; `docs/` holds the "
        "machine-readable manifests.\n")
    lines.append("## Skills\n")
    lines.append(
        f"{summary['total_skills']} skills "
        f"({summary['total_files']:,} files, "
        f"{fmt_size(summary['total_bytes'])}), deduped to one canonical "
        "copy each. Full descriptions, contents and provenance in "
        "[know.md](know.md#skill-categories).\n")
    lines.append("| Category | Skills | What belongs here |")
    lines.append("|---|---:|---|")
    for cat in CATEGORIES:
        lines.append(
            f"| [{cat}](know.md{cat_anchor(cat, by_cat.get(cat, 0))}) "
            f"| {by_cat.get(cat, 0)} | {CATEGORY_BLURB[cat]} |")
    lines.append("")
    if libraries:
        lines.append("## Components & icons\n")
        lines.append(
            f"{total_items:,} items across {len(libraries)} libraries, "
            "arranged `Components/<Library>/<Category>/<item>/`, each "
            "with source (where the licence allows), example usage, "
            "props and dependencies. Index: "
            "[Components/README.md](Components/README.md).\n")
        lines.append("| Library | Items | What it is | Licence |")
        lines.append("|---|---:|---|---|")
        for lib in libraries:
            folder = LIBRARY_INFO.get(lib.get("library"), {}).get(
                "folder", lib.get("library", ""))
            lic = clean_md(lib.get("license", ""), 90)
            lines.append(
                f"| [{lib['library']}](Components/{folder}/README.md) "
                f"| {lib['total']:,} | "
                f"{LIBRARY_SHORT.get(lib['library'], '')} | {lic} |")
        lines.append("")
    lines.append("## Inspiration\n")
    lines.append("| Collection | Contents |")
    lines.append("|---|---|")
    lines.append("| [Brand guidelines](Inspiration/README.md) | Arbiter "
                 "guideline boards, nine-brand collage, font posters, and "
                 "`brand-guideline-maxxing.md` \u2014 the deep extraction "
                 "+ reusable template |")
    lines.append("| [Uizze screens](Inspiration/Uizze/README.md) | "
                 "12 mobile apps (36 screens) + 12 web design packs "
                 "(24 screens) with palette/type specs |")
    lines.append("| [Pinterest pins](Inspiration/Pinterest/README.md) | "
                 "16 phone-UI + 17 web-UI pins with source links |")
    if fonts:
        lines.append("| [Fontshare fonts](Inspiration/Fonts/README.md) | "
                     f"{fonts.get('total_families')} families indexed; "
                     "36 OFL families in full, 64 ITF index-only |")
    if inspo:
        lines.append("| [Inspo archive](Inspiration/Inspo/README.md) | "
                     f"{inspo.get('total')} production sites indexed "
                     "(palette, fonts, structure); screenshots local-only |")
    lines.append("")
    lines.append("## Licence gates\n")
    lines.append(
        "Some sources cannot be redistributed in a public repo, so they "
        "are indexed instead of copied. Everything else ships with "
        "source and attribution.\n")
    lines.extend(licence_gates_md())
    lines.append("## Repo map\n")
    lines.append("```")
    lines.append("Skill-Info/")
    lines.append("├── Code/                 Frontend-UI, Backend, Mobile, DevOps-Cloud,")
    lines.append("│                         Testing-QA, Security, Data-AI-ML, Languages-Frameworks")
    lines.append("├── Agents-Workflows/     agent harnesses, orchestration, skill authoring")
    lines.append("├── Video/  Animations/  Design/  Product-Business/")
    lines.append("├── Research-Writing/  Life-Productivity/")
    lines.append(f"├── Components/           {len(libraries)} libraries, {total_items:,} items")
    lines.append("├── Inspiration/          brand boards, Uizze/Pinterest screens,")
    lines.append("│                         Fonts/, Inspo/ archive index")
    lines.append("├── know.md               complete index of everything")
    lines.append("├── docs/                 manifest.json + per-library manifests")
    lines.append("└── scripts/              pull-*.py refreshers + build + push")
    lines.append("```\n")
    lines.append("## Maintaining\n")
    lines.append(
        "Everything here is generated. Refresh a source with its pull "
        "script, then rebuild \u2014 never edit README.md or know.md by "
        "hand, they are regenerated (categorization overrides live in "
        "`scripts/category-overrides.json`). Pull scripts fetch as data "
        "only: no install commands are run and no third-party code is "
        "executed; secret-scanned before every push.\n")
    lines.append("| Refresh | Command |")
    lines.append("|---|---|")
    seen = set()
    for lib in libraries:
        refresh = LIBRARY_INFO.get(lib.get("library"), {}).get("refresh")
        if refresh and refresh not in seen:
            seen.add(refresh)
            lines.append(f"| {lib['library']} | `{refresh}` |")
    lines.append("| Fontshare fonts | `python3 scripts/pull-fontshare.py` |")
    lines.append("| Inspo archive | `python3 scripts/pull-inspo.py` |")
    lines.append("| Rebuild docs + library | `python3 scripts/build-library.py` |")
    lines.append("")
    lines.append("## Connected MCPs\n")
    if extras.get("shapefs_connected"):
        lines.append(
            "- **ShapeFS** file-workspace MCP \u2014 connected to Muse "
            "as `custom.shapefs` (OAuth, 15 read tools allowed, writes "
            "blocked until approved), verified 2026-12-12. "
            "Details in [know.md](know.md#shapefs-shape-mcp).")
    if extras.get("inspo_connected"):
        lines.append(
            "- **Inspo** design-archive MCP \u2014 connected to Muse "
            "as `custom.inspo` (public hosted MCP, 15 read-only tools), "
            "verified 2026-12-12. "
            "Details in [know.md](know.md#inspo-mcp).")
    lines.append(
        "- **Motion Brew** MCP \u2014 public, read-only; the 101 "
        "components above were pulled through it.")
    lines.append("")
    lines.append("## Credits\n")
    lines.append(
        "Skills keep their original authorship and licences (per-skill "
        "info in know.md); ECC skills are MIT \u00a9 Affaan Mustafa. "
        "Component libraries credit their authors in each library "
        "README (Motion Brew \u00a9 Md Eftakher, Velora/Colorlib, "
        "React Bits \u00a9 David Haz, shadcn, coss, Keyline, EasyUI, "
        "PinUI, OpenSourceUI, PanelUI, liquid-glass, Toolcraft, Penpot). "
        "Inspiration images are third-party design work collected as "
        "reference only \u2014 follow the source links and credit the "
        "creators. Muse system skills are listed in know.md's appendix "
        "only and are not redistributed here.\n")
    with open(os.path.join(OUT, "README.md"), "w") as fh:
        fh.write("\n".join(lines))


def write_components_index(libraries):
    """Components/README.md — top index over every library."""
    if not libraries:
        return
    lines = ["# Components\n"]
    total = sum(lib["total"] for lib in libraries)
    lines.append(
        f"**{total} components and icons** across {len(libraries)} "
        "libraries, arranged `Components/<Library>/<Category>/<item>/`. "
        "Each item folder holds its source (where the license allows "
        "redistribution), a README with what it does, example usage, "
        "props and dependencies, and `metadata.json`. Full descriptions "
        "for every item are in [../know.md](../know.md).\n")
    lines.append("| Library | Items | Categories | License | Index |")
    lines.append("|---|---:|---|---|---|")
    for lib in libraries:
        info = LIBRARY_INFO.get(lib.get("library"), {})
        folder = info.get("folder", lib.get("library", ""))
        cats = ", ".join(f"{c} {n}"
                         for c, n in lib.get("categories", {}).items())
        lines.append(
            f"| {lib['library']} | {lib['total']} | {cats} | "
            f"{lib.get('license', '')} | "
            f"[{folder}/README.md]({folder}/README.md) |")
    lines.append("")
    lines.append(
        "Refresh a library with its `scripts/pull-*.py`, then re-run "
        "`python3 scripts/build-library.py` to regenerate know.md, "
        "README.md and this index. Pull scripts fetch as data only: no "
        "install commands are run and no third-party code is executed.\n")
    os.makedirs(os.path.join(OUT, "Components"), exist_ok=True)
    with open(os.path.join(OUT, "Components", "README.md"), "w") as fh:
        fh.write("\n".join(lines))


if __name__ == "__main__":
    main()
