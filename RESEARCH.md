# Research and design

Research completed 2026-12-08, before implementation.

| Source inspected | Decision for Learncraft |
| --- | --- |
| [Papercraft repository and installation](https://github.com/xikhar/papercraft), [entrypoint](https://github.com/xikhar/papercraft/blob/main/skills/papercraft/SKILL.md) | Use a self-contained folder with a brief entrypoint, a capability-based router and references loaded when needed. Keep local installation as a folder copy. |
| [Papercraft process](https://github.com/xikhar/papercraft/blob/main/skills/papercraft/references/process.md), [gallery](https://github.com/xikhar/papercraft/blob/main/skills/papercraft/references/gallery.md) | Give the gallery realistic requests, worked outputs and quality criteria. Use the build → check → fix loop. Separate reusable mechanics from worked subject content. The review covered the documented examples, template layout and checks. The upstream demos and rendering pipeline were not executed. |
| [OpenAI skills catalog](https://github.com/openai/skills), [upstream skill-creator](https://github.com/openai/skills/tree/main/skills/.system/skill-creator), local bundled skill-creator and its `openai.yaml` reference | Keep the skill portable and put optional Codex UI metadata in `agents/`. The upstream catalog README marks the catalog deprecated. Use [current Codex discovery guidance](https://learn.chatgpt.com/docs/build-skills) for local installation. |
| [Agent Skills specification](https://agentskills.io/specification) | Match the folder and metadata name, use relative resource links, and keep optional dependencies out of the teaching path. |
| [OpenAI skill evaluation guide](https://developers.openai.com/blog/eval-skills) | Separate deterministic checks of artifacts from rubric-based judgments of instruction following and teaching quality. Record evidence and the conditions of any comparison. |

## Plan

1. Install the whole `skills/learncraft` directory. Keep contributor docs, the gallery and the evaluation suite at repository level.
2. Route by the learner’s desired outcome. Use bounded procedures for source fidelity, causal gaps and medical examples. Let time, scope and available tools determine output depth and format.
3. Give Visual Lab a standalone starter and two worked offline labs. Include a text path and native controls.
4. Audit the package, install it in a temporary project, run real browser interactions and judge representative lessons separately.

The Papercraft project informed the architecture. Learncraft uses original instructions, examples and browser code. The medical source references are links to evidence.

A follow-up inspection confirmed that Papercraft's 2D entrypoint composes a reusable harness with a replaceable scene. For Learncraft the corresponding starter is a small standalone file so learners can open it through `file://`. [Papercraft 2D template](https://github.com/xikhar/papercraft/blob/main/skills/papercraft/assets/templates/popup-2d/index.html)
