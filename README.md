# Learncraft

**Craft understanding, not just answers.**

Learncraft is an open-source Agent Skill for learning difficult concepts with Codex and other Agent Skills hosts. It turns a question, lecture note, textbook excerpt or practice exercise into an explanation calibrated to the learner’s starting point. Medical education is one of the initial test domains alongside physics, mathematics and computer science.

The installable package contains a task router, teaching procedures, evidence and assessment rules, a reusable browser starter, and a local package validator. The repository also contains worked examples and behavioral checks that maintainers can use to evaluate changes.

[简体中文](README.zh-CN.md) · [Gallery](examples/README.md) · [Development report](DEVELOPMENT-REPORT.md)

## Teaching and modes

Learncraft starts with the required prerequisites, builds a causal chain, and layers intuition, terminology and applications as needed. Analogies make their mappings and limits explicit. Supplied material stays traceable to readable sources. If the learner gets stuck, Learncraft diagnoses the gap and changes the explanation before checking the result. Ask for shorter sections, fewer visual elements, or a different pace at any time.

| Mode | Ask for |
| --- | --- |
| Deep Dive | A start-to-finish explanation of a mechanism |
| Source Study | A page-by-page lesson with source locations and a coverage record |
| Knowledge Bridge | A connection to a familiar idea or repair of a misconception |
| Visual Lab | A diagram or local simulation with observable state changes |
| Exam Trainer | Active recall, error diagnosis, practice or transfer |
| Rapid Review | A time-limited recap and a short retrieval check |

Modes combine automatically according to the request. A short question can receive a direct answer.

## Install in Codex

1. From this repository, copy the **whole** `skills/learncraft` folder into `.agents/skills` in the project where you want to use it. Create the destination directory if needed.
2. Open that project in Codex. The installed entrypoint is `.agents/skills/learncraft/SKILL.md`. Use `$learncraft` to invoke it explicitly. If the selector has not refreshed, restart Codex.

From the Learncraft repository root, the following tested PowerShell commands install it into this repository for a first trial. If a local copy already exists, update or replace that copy deliberately.

```powershell
$destination = New-Item -ItemType Directory -Force -Path '.agents/skills'
Copy-Item -LiteralPath './skills/learncraft' -Destination $destination.FullName -Recurse
```

[Packaged entrypoint](skills/learncraft/SKILL.md) · [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills)

## Install in another Agent Skills host

Copy the same whole folder into the skill directory that your host documents, keeping the folder name `learncraft`. Use its skill selector or explicit invocation format. The standard entrypoint is `SKILL.md`. The optional `agents/openai.yaml` provides Codex UI metadata. Local discovery was checked in Codex. Other host integrations still need testing. [Agent Skills specification](https://agentskills.io/specification)

## Try it

- “Use `$learncraft` to explain why a negative feedback system may overshoot. I know signed arithmetic but no control theory.”
- “With `$learncraft`, teach printed pages 42–43 of my handout. Cite each page, flag anything unreadable and give me one question without the answer.”
- “Use `$learncraft` to connect clinical signs of heart failure to pump mechanics. I know cardiac anatomy.”
- “Use `$learncraft` to make an offline HTML walkthrough of the recursion stack.”

Open the actual files from a local folder for the [feedback lab](examples/physics/feedback-lab.html) and the [recursion lab](examples/computer-science/recursion-lab.html). The [gallery](examples/README.md) includes the worked lessons and checks that go with them.

## Capabilities and privacy

- **Text** · Markdown explanations, equations, tables, text knowledge chains, recall items and provenance. A text-only host can complete the basic lesson.
- **Visual** · SVG, Mermaid source, printable HTML or study cards when a file or renderer is available. Text can carry the same relationship when it is unavailable.
- **Interactive** · The included labs use native HTML, CSS, JavaScript and inline SVG where needed. They open locally and require no server, build step, CDN, account or extra API. File reading, OCR, browsing and image generation depend on the host and task.

Learncraft makes no uploads and has no telemetry or storage service. Your host can still process prompts and files according to its own terms. Choose your host and what you attach accordingly. Keep private, copyrighted or restricted materials out of public examples and commits. Medical examples are educational and use dated sources. Real diagnosis and treatment depend on clinical context.

## Develop and contribute

Run from the repository root:

```text
python -B skills/learncraft/scripts/validate_skill.py
python -B -m unittest discover -s tests -v
node tests/browser.mjs
```

The package and structure checks use Python 3.8+ and its standard library. The browser check needs Node.js 22+ and a Chromium-family browser. It can take an executable path as its first argument. Python and Node are development tools. The labs only need a modern browser.

Update both READMEs for changes to user-facing behavior. Keep source fixtures original or redistributable and cite evidence for specialized teaching claims. When adjusting behavior, add or refine an observable [evaluation case](tests/evals/README.md). The [maintainer notes](AGENTS.md), [research and design](RESEARCH.md) and [changelog](CHANGELOG.md) give project context.

Host tool availability, implicit routing, scan extraction and diagram rendering vary. The medical examples have source checks. The current behavioral evidence comes from one paired smoke test. See the [development report](DEVELOPMENT-REPORT.md) for coverage and open work.

[MIT License](LICENSE)
