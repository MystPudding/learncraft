# Case 04 · From secant to tangent

**Request.** “I know average speed. How can speed be defined at one exact instant?”

**Goal and starting point.** Estimate then derive instantaneous velocity at 2 seconds. Assume simple substitution and slopes but no formal limit notation.

**Route.** Deep Dive connects the mathematical procedure to the measurement. Knowledge Bridge starts from average speed; for this example motion stays forward near 2 s, so average speed equals average velocity there.

**Dependencies.** Two positions at two times → average velocity → secant slope on a position–time graph → limit of those slopes → tangent slope and instantaneous velocity.

## Worked lesson

An object has position s(t) = t² meters, with t measured numerically in seconds. At t = 2 it is at 4 m. At t = 3 it is at 9 m. Between those times its average velocity is (9 − 4)/(3 − 2) = 5 m/s. On a graph of position against time, that number is the slope of the secant joining the two positions.

Move the second point closer while the first stays fixed at t = 2. Let h be the signed time step in seconds. The quotient is valid for h ≠ 0.

| h (s) | 2 + h (s) | Secant slope (m/s) |
| --- | --- | --- |
| 1 | 3 | 5 |
| 0.1 | 2.1 | 4.1 |
| 0.01 | 2.01 | 4.01 |
| −0.01 | 1.99 | 3.99 |

The table suggests 4 m/s; algebra shows why. Multiply out the second position to obtain `[(2 + h)² − 4] / h = (4h + h²) / h = 4 + h` for h ≠ 0. As h approaches zero from either side, the secant slopes approach 4 m/s. The limiting slope defines both the tangent and the instantaneous velocity at t = 2. The original quotient at h = 0 would be 0/0 and undefined.

## Transfer prompt

Use the same position law at t = 3. Why does shrinking the interval lead to a different velocity?

<details><summary>Check reasoning</summary>

The quotient `[(3 + h)² − 9] / h` simplifies to 6 + h when h ≠ 0. Its limit is 6 m/s. The nearby graph at t = 3 is steeper than at t = 2.

</details>

## Gallery review

- **Low-quality answer.** “Just plug a zero-width interval into rise/run, or memorize the power rule.” One creates an undefined quotient and the other gives no connection to instantaneous change.
- **Check.** Identify the graph axes, the two secant points, the units and the condition for cancellation. Use evidence from both sides of the time point and show how the limit gives the tangent slope.
