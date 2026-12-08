# Case 03 · Negative feedback on a conveyor

**Request.** “Show me how a feedback controller can overshoot. Give me something I can try offline.”

**Goal and starting point.** Predict the direction and size of error changes at different gains. Assume signed arithmetic, with no previous control theory.

**Route.** Deep Dive derives the error multiplier. Visual Lab lets the learner change one gain and see the time series.

**Dependencies.** Target → measured position → signed error → corrective movement → new position → measurement repeats.

## Worked lesson

A conveyor carriage starts at 0 cm and should stop at 5 cm. A controller measures its position x each step. It computes error e = 5 − x and moves by g × e centimeters, where gain g is the fraction applied per update. Above the target the error is negative, so the next correction moves backward. That sign is the feedback relationship.

Subtract the updated position from the target. The next error is e − g × e = (1 − g)e. Now the same factor predicts both direction and stability.

| Gain g | Error factor | What the carriage does in this model |
| --- | --- | --- |
| 0 | +1 | Stays at the initial position |
| 0.5 | +0.5 | Approaches the target from the initial side |
| 1 | 0 | Reaches the target in one step |
| 1.5 | −0.5 | Overshoots and then converges |
| 2 | −1 | Alternates with fixed error magnitude |
| 2.2 | −1.2 | Oscillates with growing error magnitude |

The ideal model assumes immediate measurement, discrete updates and no limits on commanded movement. Delay, noise and actuator limits can change the behavior of a real system.

## Try and check

[Open the local feedback lab](feedback-lab.html). Try gains 0.5 and 1.5. With each gain, predict the second position and then step twice. With gain 2.2, infer whether the distance from target is increasing before checking the plot. Without the browser, start at 0 and repeatedly add g times the remaining signed distance.

<details><summary>Check reasoning</summary>

For 0.5 the positions after two moves are 2.5 and 3.75 cm. For 1.5 they are 7.5 and 3.75 cm, with the first move on the opposite side of the target. At 2.2 the magnitude of each error is 1.2 times the previous magnitude.

</details>

## Gallery review

- **Low-quality answer.** “Negative feedback always stabilizes a system.” This confuses corrective direction with the size and timing of the response.
- **Check.** The equation, plot and numerical readout should agree at stable and unstable settings. The learner can apply the sign and magnitude of the multiplier to a gain they have not tried.
