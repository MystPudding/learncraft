# Visualize one learning relationship

| Learning question | First representation |
| --- | --- |
| What leads to what? | Causal chain or labeled flowchart |
| Where is it? | Annotated schematic or cross-section |
| What happens next? | Timeline or stepped states |
| How do these categories differ? | Comparison matrix |
| How does the response return to the input? | Signed feedback loop |
| How does changing x affect y? | Labeled graph with units, optionally a slider |
| Which criterion changes the branch? | Educational decision tree |
| What do I need to learn first? | Dependency graph |

Use a static form unless manipulation reveals a useful pattern. For an interactive lab, specify state, control, visible response, range/reset behavior, and a predict-observe-explain task. Include a text or table equivalent, keyboard-operable native controls, visible focus, useful labels, and signals beyond color. Avoid autoplay and respect reduced-motion preferences where motion is used.

Use the [standalone starter](../assets/templates/local-lab.html) for a single control and quantitative relationship. Replace the stated model, control range, units and exercise together. Prefer inline CSS/JS/SVG and relative local assets. Eliminate third-party requests by default. Supply a text fallback when browser or file tools are unavailable. For print, check visible labels and readable contrast.

Open the actual file when a browser is available. Try the default, both bounds, reset and an answer reveal if present. Compare rendered values with a known calculation and test keyboard operation and a narrow viewport. Record actual checks and any unverified behavior.
