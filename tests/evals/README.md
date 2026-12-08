# Behavioral evaluation

[Cases](cases.json) is a runnable-by-hand test set. A test runner may read the same JSON. Each case has a prompt, expected route for the scorer, observable requirements and applicable rubric dimensions. An array of prompts represents sequential user turns in the same conversation.

1. Choose and record the client, model, date, tool allowances, run count and condition. Copy any named fixture into the test workspace or attach it. Run the prompt in a fresh session. For multi-turn cases, wait for each reply before sending the next item.
2. For a treatment condition, make Learncraft available and activate it explicitly, or test implicit routing separately as a discovery condition. For a baseline, keep the skill unavailable. Match model and tools across conditions. Do not give either runner the expected route, requirements or rubric. Record the resulting replies and any artifacts. For empirical routing, use traces when available. A response need not name the route.
3. Judge the artifacts directly. Apply each case’s must-have observations and the [quality rubric](../../skills/learncraft/references/quality-rubric.md). Hide condition labels from reviewers when possible. Where files are produced, open them and exercise the controls. Score the case independently of prose style. The actual program should satisfy the specified values and state transitions.
4. Record each case’s requirement pass/fail and rubric scores 0, 1, 2 or N/A with evidence. Case pass requires every must-have and no applicable 0. If a required observation cannot be made, label the case unverified. Report counts with the denominator and note variation or ambiguity instead of inferring a general effect.

Suggested result fields: case ID, client/model, condition, date, transcript path, each must-have result and evidence, dimension scores, overall status and limits. Store private materials outside the repository.

See [the development report](../../DEVELOPMENT-REPORT.md) for completed comparisons. The automated structure suite checks that the eval inputs and fixtures are usable. It does not generate or score model answers.
