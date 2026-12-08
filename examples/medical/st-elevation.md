# Case 01 · Why does the ST segment rise?

**Request.** “Start with the membrane potential. Why does the ECG show ST elevation during an acute heart attack? I keep losing the link between the damaged cell and the tracing.”

**Goal and starting point.** Predict an apparent ST shift relative to a baseline in a lead facing a region of acute ischemia. Assume the learner knows that a voltage is a difference but has not learned action potentials or ECG leads.

**Route.** Deep Dive for the mechanism, with Knowledge Bridge when the learner confuses cellular and lead measurements.

**Dependencies.** Voltage reference → cell membrane voltage → action-potential timing → differences between healthy and ischemic regions → injury currents and extracellular field → lead orientation → ST versus diastolic reference.

## Worked lesson

The ST segment can look elevated because an acute regional injury changes the voltages detected by a lead differently during the resting part of the beat and the period when ventricular cells are depolarized.

### Three differences with three meanings

| Difference | Measurement points | What it describes |
| --- | --- | --- |
| Membrane voltage, Vₘ = Vinside − Voutside | Just inside and just outside the same cell | How polarized its membrane is |
| Between-region voltage, for example Voutside,ischemic − Voutside,healthy | Two points in surrounding tissue | Part of the local field created by uneven electrical activity. Currents flow through intracellular and extracellular paths. |
| Lead voltage, Vpositive − Vreference | Body-surface electrodes or a reference constructed from electrodes | A direction-sensitive view of the field that reaches the body surface |

The trace adds a fourth comparison in **time**. ST displacement compares the voltage of **the same lead** during ST with its voltage on a reference segment. In the model below the diastolic reference is the flat T–P portion between beats, called the TQ baseline in many experimental accounts.

### Make the chain run forward

1. **At rest and during the action potential.** A resting ventricular cell has a negative interior relative to its exterior. Depolarization makes the membrane voltage less negative. In working ventricular muscle this is followed by a plateau and then repolarization to the resting state. During much of normal ST, most ventricular tissue is in a similar depolarized state. There is little net spatial gradient for a surface lead to see even though individual membrane voltages remain far from resting.
2. **What ischemia changes.** Insufficient blood flow alters local metabolism and ion balance. Extracellular potassium accumulates and the ischemic cells can become partially depolarized at rest. Ischemia can also lower action-potential amplitude or shorten the plateau. The regional difference therefore depends on which part of the beat we are examining.
3. **During electrical diastole.** The resting differences generate an injury current across the border with surrounding tissue. In the simplified geometry of a lead looking toward the injured outer region, that extracellular field can make the diastolic lead voltage more negative. A lowered comparison level increases the apparent height of ST above it.
4. **During electrical systole.** Different plateau voltages and durations produce a different border gradient. A systolic injury current can move the ST voltage itself upward in a facing lead. The measured offset can contain both effects. Lead orientation and the shape and distribution of ischemia influence the sign and size. This two-region model does not cover all contributors or identify the cause of a real ECG by itself.

### A learner gets stuck

**Learner.** “If the ischemic cell interior becomes less negative, why does the tracing baseline go down? Aren’t those the same voltage?”

**Tutor.** Keep your first step: the ischemic cell's resting membrane voltage became less negative. Now put two voltmeters in different places. One reads across that one cell's membrane. The other connects two points on the body. The second is responding to a field created by the currents between regions. You cannot transfer the first meter’s sign directly to the second.

Use made-up readings for the second meter only. Suppose it records ST at 0 units both before and after injury. The reference in that same lead changes from 0 to −2. The ST height relative to the reference goes from 0 − 0 = 0 to 0 − (−2) = +2. That arithmetic isolates the baseline effect. Step 4 explains how the other measurement in that subtraction can change too.

**Follow-up check.** Reference −2, ST +1. How high is the ST trace relative to its reference? Which part of the calculation would change if the reference alone returned to zero?

<details><summary>Check reasoning</summary>

The offset is +3 units. If the reference alone returned to zero, the same ST reading would sit +1 above it. This is a subtraction of two lead readings, taken at different times.

</details>

## Gallery review

- **Low-quality answer.** “Injured cardiac cells become more positive, so the ECG draws the ST segment higher.” It transfers the membrane measurement straight to the body surface, omits the diastolic reference and treats the lead as independent of orientation.
- **Check.** The learner should identify both measurement locations, separately explain the diastolic and systolic contributions, and get the sign and magnitude right in the example. The repair should keep the correct membrane-level observation and teach the missing measurement distinction.

## Source checks

Mechanism statements were checked against the experimental literature review by Di Diego and Antzelevitch (2014), especially “Diastolic and systolic currents of injury,” and the AHA/ACCF/HRS scientific statement on lead orientation and acute ischemic ST changes. The arithmetic and learner dialogue are original teaching examples. [Electrophysiology review](https://pmc.ncbi.nlm.nih.gov/articles/PMC4116460/), [AHA/ACCF/HRS ECG statement](https://doi.org/10.1016/j.jacc.2008.12.016)
