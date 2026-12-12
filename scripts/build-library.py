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
Components/ holds the Motion Brew component library (pulled by
scripts/pull-motion-brew.py into docs/components-manifest.json); when that
manifest exists, know.md and README.md include its Components section and
counts, so regeneration never drops them.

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
    components = load_components()
    if components:
        print(f"components: {components['total']} from "
              "docs/components-manifest.json")
    write_know(entries, system, summary, components)
    write_readme(entries, summary, components)
    print("wrote docs/manifest.json, know.md, README.md")


def load_components():
    """Motion Brew components manifest, if the pull script has run."""
    path = os.path.join(OUT, "docs", "components-manifest.json")
    if not os.path.exists(path):
        return None
    try:
        data = json.load(open(path))
    except (OSError, ValueError):
        return None
    if not data.get("components"):
        return None
    return data


def fmt_size(n):
    if n >= 1_000_000:
        return f"{n/1e6:.1f} MB"
    if n >= 1_000:
        return f"{n/1e3:.0f} KB"
    return f"{n} B"


def write_know(entries, system, summary, components=None):
    by_cat = defaultdict(list)
    for e in entries:
        by_cat[e["category"]].append(e)
    out = []
    out.append("# know.md — every skill in this library\n")
    out.append(
        f"This repo holds **{summary['total_skills']} skills** "
        f"({summary['total_files']:,} files, "
        f"{fmt_size(summary['total_bytes'])}), deduped from "
        f"{summary['total_instances_scanned']} installed copies found across "
        "the owner's workspaces, plus the ECC reference collection. Each "
        "skill lives in exactly one category folder and keeps its original "
        "internal structure (`SKILL.md`, `references/`, `scripts/`, "
        "`assets/`…), so a downloaded folder works standalone: drop it into "
        "your agent's skills directory (for example `.agents/skills/` or "
        "`~/.claude/skills/`) and the agent picks it up by its `SKILL.md` "
        "description.\n")
    out.append("## How to download\n")
    out.append(
        "- **Whole library:** `git clone https://github.com/GeltraxGT/Skill-Info.git` "
        "or use GitHub's *Code → Download ZIP*.\n"
        "- **One category or one skill (sparse checkout):**\n\n"
        "  ```bash\n"
        "  git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git\n"
        "  cd Skill-Info\n"
        "  git sparse-checkout set Code/Frontend-UI Animations   # folders you want\n"
        "  ```\n\n"
        "- **One skill folder in the browser:** open the folder on GitHub and "
        "use a folder-download tool, or sparse-checkout just that path, e.g. "
        "`git sparse-checkout set Video/remotion-best-practices`.\n")
    out.append("## Category index\n")
    out.append("| Category | Skills | What belongs here |")
    out.append("|---|---:|---|")
    blurb = {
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
    for cat in CATEGORIES:
        out.append(f"| [{cat}](#{cat.lower().replace('/', '').replace(' ', '-')}) "
                   f"| {summary['categories'][cat]} | {blurb[cat]} |")
    out.append("")
    if components:
        out.append(
            f"Plus **{components['total']} Motion Brew React components** "
            "under `Components/` (Cards, Forms, Navigation, Buttons, "
            "Charts, Text, Galleries, Backgrounds, Feedback), listed in "
            "the Components section near the end of this file.\n")
    out.append(
        "Cross-tags under a skill name list other categories it also fits; "
        "the folder shown is its one primary home. *Source* is where the "
        "canonical copy came from; *also found in* lists duplicate installs "
        "that were deduped away. Nested sub-skills inside a bundle are "
        "separate entries in this library and are not duplicated inside the "
        "parent folder.\n")

    for cat in CATEGORIES:
        skills = sorted(by_cat.get(cat, []), key=lambda e: e["name"].lower())
        out.append(f"## {cat} ({len(skills)} skills)\n")
        for e in skills:
            out.append(f"### {e['name']}\n")
            meta = [f"**Path:** `{e['dest']}/`"]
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

    if components:
        comp_cats = components.get("categories", {})
        out.append(f"## Components: Motion Brew "
                   f"({components['total']} components)\n")
        out.append(
            "Animated React components from "
            "[Motion Brew](https://motion-brew.com), pulled "
            f"{components.get('fetched', '')} through its public MCP server "
            "and arranged under `Components/` by category. Each component "
            "is one self-contained `.tsx` file (animated icons and the "
            "`cn()` helper inside) with a README (props, usage, packages) "
            "and `metadata.json` beside it. Needs React 18 or 19 and "
            "Tailwind CSS v4, plus the npm packages listed per component. "
            "MIT License, © Md Eftakher; see "
            "`Components/LICENSE-Motion-Brew.md` and the index in "
            "`Components/README.md`. Refresh with "
            "`python3 scripts/pull-motion-brew.py`.\n")
        out.append("| Category | Components |")
        out.append("|---|---:|")
        for cat, count in comp_cats.items():
            out.append(f"| Components/{cat} | {count} |")
        out.append("")
        by_comp_cat = defaultdict(list)
        for comp in components["components"]:
            by_comp_cat[comp["category"]].append(comp)
        for cat in comp_cats:
            items = sorted(by_comp_cat.get(cat, []),
                           key=lambda c: c["slug"])
            out.append(f"### Components/{cat} ({len(items)} components)\n")
            out.append("| Component | Path | Engine | Dependencies | "
                       "What it does |")
            out.append("|---|---|---|---|---|")
            for comp in items:
                blurb = clean_md(comp.get("blurb") or
                                 comp.get("description", ""), 300)
                blurb = blurb.replace("|", "\\|")
                deps = ", ".join(comp.get("npm_packages", [])) or "—"
                out.append(
                    f"| {comp['name']} | `{comp['path']}/` | "
                    f"{comp.get('engine', '')} | {deps} | {blurb} |")
            out.append("")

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


def write_readme(entries, summary, components=None):
    by_cat = Counter(e["category"] for e in entries)
    lines = []
    lines.append("# Skill-Info\n")
    lines.append(
        f"**{summary['total_skills']} agent skills, categorized and ready to "
        f"download** — {summary['total_files']:,} files, "
        f"{fmt_size(summary['total_bytes'])}. Collected from the owner's "
        "workspaces (custom skills, UI skill bundles, video workspaces) plus "
        "the ECC reference collection, deduped to one canonical copy per "
        "skill. Each skill folder is self-contained: copy it into your "
        "agent's skills directory and it works as-is.\n")
    if components:
        comp_cats = components.get("categories", {})
        cat_line = ", ".join(f"{c} {n}" for c, n in comp_cats.items())
        lines.append(
            f"Plus **{components['total']} animated React components** "
            "from [Motion Brew](https://motion-brew.com) under "
            f"`Components/` ({cat_line}), each one self-contained `.tsx` "
            "file with props, usage and packages in its README. Index: "
            "[Components/README.md](Components/README.md).\n")
    lines.append("📖 **[know.md](know.md)** describes every skill: what it "
                 "does, how it works, what it contains, and where it came "
                 "from. Machine-readable inventory: "
                 "[docs/manifest.json](docs/manifest.json).\n")
    lines.append("## Download\n")
    lines.append(
        "```bash\n"
        "# everything\n"
        "git clone https://github.com/GeltraxGT/Skill-Info.git\n\n"
        "# just the folders you want (sparse checkout)\n"
        "git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git\n"
        "cd Skill-Info\n"
        "git sparse-checkout set Code/Frontend-UI Video Animations Components\n"
        "```\n\n"
        "Or use GitHub's *Code → Download ZIP* for the whole library.\n")
    lines.append("## Structure\n")
    lines.append("```")
    tree = {}
    for cat in CATEGORIES:
        parts = cat.split("/")
        node = tree
        for p in parts:
            node = node.setdefault(p, {})
    def render(node, prefix, path):
        items = sorted(node.items())
        for idx, (name, sub) in enumerate(items):
            last = idx == len(items) - 1
            full = f"{path}/{name}" if path else name
            count = by_cat.get(full)
            label = name + "/" + (f"  ({count} skills)" if count else "")
            lines.append(prefix + ("└── " if last else "├── ") + label)
            render(sub, prefix + ("    " if last else "│   "), full)
    lines.append("Skill-Info/")
    render(tree, "", "")
    for i in range(len(lines) - 1, -1, -1):
        if lines[i].startswith("└──"):
            lines[i] = "├──" + lines[i][3:]
            break
    if components:
        comp_cats = components.get("categories", {})
        lines.append(f"├── Components/     Motion Brew React components "
                     f"({components['total']})")
        comp_items = list(comp_cats.items())
        for idx, (cat, count) in enumerate(comp_items):
            branch = "└──" if idx == len(comp_items) - 1 else "├──"
            lines.append(f"│   {branch} {cat}/  ({count} components)")
    lines.append("├── know.md          every skill + component explained")
    lines.append("├── docs/manifest.json + docs/components-manifest.json")
    lines.append("└── scripts/         build + push tooling")
    lines.append("```\n")
    lines.append("## Notes\n")
    lines.append(
        "- **Muse system skills** are listed in know.md's appendix only; "
        "they are Muse built-ins and are not redistributed here.\n"
        "- **ECC skills** come from the ECC reference collection "
        "(MIT License, © Affaan Mustafa); per-skill license info is in "
        "know.md where a LICENSE file ships with the skill.\n"
        "- Duplicate installs of the same skill were deduped to one "
        "canonical copy; alternates are recorded in know.md/manifest.\n"
        "- Nested sub-skills inside bundles (e.g. pstack) are separate "
        "entries, not duplicated inside the parent folder.\n"
        "- Regenerate the library with `python3 scripts/build-library.py` "
        "(categorization overrides live in "
        "`scripts/category-overrides.json`).\n")
    if components:
        lines.append(
            "- **Motion Brew components** are MIT licensed "
            "(© Md Eftakher); see `Components/LICENSE-Motion-Brew.md`. "
            "They need React 18 or 19 and Tailwind CSS v4. Refresh them "
            "with `python3 scripts/pull-motion-brew.py`, then re-run "
            "`python3 scripts/build-library.py`.\n")
    with open(os.path.join(OUT, "README.md"), "w") as fh:
        fh.write("\n".join(lines))


if __name__ == "__main__":
    main()
