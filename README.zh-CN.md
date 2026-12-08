# Learncraft

**Craft understanding, not just answers.**

Learncraft 是面向 Codex 和其他 Agent Skills 宿主的开源学习技能。它根据学习者已有的知识，把复杂问题、讲义、教材节选或练习题转化为能跟得上推导的课程。首批测试领域包括医学、物理、数学和计算机科学。

可安装目录包含任务路由、教学规范、资料核对与测评方法、可复用的浏览器模板，以及本地校验脚本。仓库另有完整案例和行为评估，方便开发者检查改动。

[English](README.md) · [案例库](examples/README.md) · [开发报告](DEVELOPMENT-REPORT.md)

## 教学方法与模式

Learncraft 先找出理解当前问题所需的前置知识，再逐步串起因果关系，根据需要补上直觉、术语和应用。类比会说明各部分如何对应及何时失效。基于资料的讲解会标明可核查的出处。如果学习者卡在某一步，先定位缺口，再换一种解释方式并检验理解。可以随时要求分成更短的小节、降低视觉信息密度或调整讲解节奏。

| 模式 | 适用任务 |
| --- | --- |
| Deep Dive · 深度理解 | 从前置概念推导复杂机制 |
| Source Study · 资料精读 | 按页讲解，标注出处、覆盖范围及缺失内容 |
| Knowledge Bridge · 知识连接 | 连接已经掌握的知识，修复具体误区 |
| Visual Lab · 可视化实验 | 用示意图或本地模拟观察状态变化 |
| Exam Trainer · 练习测评 | 主动回忆、错因诊断、渐进练习和迁移 |
| Rapid Review · 快速复习 | 在有限时间内复习重点并做一道简短自测 |

模式随任务自动组合。简单问题可以直接回答。

## 在 Codex 中安装

1. 将仓库的 `skills/learncraft` **整个目录**复制到使用项目的 `.agents/skills` 下。如果目标目录不存在，先创建。
2. 用 Codex 打开该项目。入口应位于 `.agents/skills/learncraft/SKILL.md`。输入 `$learncraft` 可显式调用。如果技能列表没有刷新，重启 Codex。

下面的 PowerShell 命令已测试，可在 Learncraft 仓库根目录运行，把技能安装到仓库自身以便试用。如果已有本地副本，请先确认是否需要替换或更新。

```powershell
$destination = New-Item -ItemType Directory -Force -Path '.agents/skills'
Copy-Item -LiteralPath './skills/learncraft' -Destination $destination.FullName -Recurse
```

[技能入口](skills/learncraft/SKILL.md) · [Codex 技能发现文档](https://learn.chatgpt.com/docs/build-skills)

## 在其他 Agent Skills 宿主中安装

将同一目录复制到对应宿主文档指定的技能目录，保留目录名 `learncraft`，再使用该宿主的技能选择器或显式调用语法。通用入口为 `SKILL.md`。`agents/openai.yaml` 提供可选的 Codex 界面信息。本地发现已在 Codex 中验证，其他宿主仍待测试。[Agent Skills 规范](https://agentskills.io/specification)

## 试用

- “使用 `$learncraft` 解释负反馈为什么会过冲。我会算正负数，还没学过控制理论。”
- “用 `$learncraft` 精读讲义印刷第 42 到 43 页，逐页注明出处和无法读取的内容，最后出一道题，先别给答案。”
- “用 `$learncraft` 把心衰表现和心脏泵功能联系起来。我学过心脏解剖。”
- “用 `$learncraft` 做一个可离线打开的 HTML，逐步展示递归调用栈。”

从本地文件夹打开[负反馈实验](examples/physics/feedback-lab.html)和[递归实验](examples/computer-science/recursion-lab.html)。相关讲解和自测见[案例库](examples/README.md)。

## 能力、依赖与隐私

- **文本** · Markdown、公式、对照表、文本知识链、主动回忆题和资料出处。纯文本宿主即可完成基础教学。
- **视觉** · 有文件或渲染能力时可生成 SVG、Mermaid 源码、可打印 HTML 或知识卡片。如果无法展示，用文本保留相同的知识关系。
- **交互** · 随附实验使用原生 HTML、CSS、JavaScript，按需加入内联 SVG。本地打开即可使用，无需服务器、构建、CDN、账号或额外 API。文件读取、OCR、联网和图片生成取决于宿主及任务。

Learncraft 不上传资料，也没有遥测或存储服务。宿主仍可能按其条款处理输入内容，请据此选择宿主和上传材料。不要把私人、受版权保护或受限的资料加入公开案例和提交。医学案例用于教学，并标明引用来源的年份。实际诊疗需要结合临床情境。

## 开发与贡献

在仓库根目录运行：

```text
python -B skills/learncraft/scripts/validate_skill.py
python -B -m unittest discover -s tests -v
node tests/browser.mjs
```

包校验和结构测试使用 Python 3.8+ 标准库。浏览器测试需要 Node.js 22+ 和 Chromium 系浏览器，可把浏览器可执行文件路径作为首个参数传入。Python 和 Node 仅用于开发检查，实验页面只需要现代浏览器。

修改面向用户的行为时请同步更新中英文说明。案例使用原创或可再发布的材料，专业知识请注明证据。调整教学行为时，补充或改进具有明确观察项的[评估案例](tests/evals/README.md)。项目背景见[维护说明](AGENTS.md)、[调研与设计](RESEARCH.md)和[更新日志](CHANGELOG.md)。

工具可用性、自动路由、扫描件提取和图形渲染会随宿主变化。医学案例已做来源核查。目前的行为证据来自一组成对试测，覆盖和待办见[开发报告](DEVELOPMENT-REPORT.md)。

[MIT 许可证](LICENSE)
