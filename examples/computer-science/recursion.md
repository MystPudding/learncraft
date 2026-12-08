# Case 05 · What waits during recursion?

**Request.** “I understand functions. Recursion feels like the same variable changes until the answer appears. Can I see the calls and returns?”

**Goal and starting point.** Trace a function with distinct stack frames, predict the order of returns and explain how a missing base case can exhaust a stack. Assume function parameters and multiplication.

**Route.** Deep Dive introduces frames. Visual Lab exposes them one step at a time. Knowledge Bridge connects them to ordinary function calls.

**Dependencies.** Function call holds local state → child call → parent waits → base case returns → child result resumes parent → frames exit in reverse order.

## Worked lesson

Use factorial with a positive-integer step and a base case at zero. The non-base case calls factorial(n − 1) and will multiply its result by the current call's own n.

| Event for n = 2 | Stack, oldest → newest | What is pending? |
| --- | --- | --- |
| Call factorial(2) | 2 | It needs factorial(1). |
| Call factorial(1), then factorial(0) | 2, 1, 0 | The waiting multipliers are 2 and 1. |
| Return 1 from factorial(0) | 2, 1 | Frame 1 receives 1 and can multiply. |
| Return 1 from factorial(1) | 2 | Frame 2 receives 1. |
| Return 2 from factorial(2) | empty | The original caller receives 2. |

A frame keeps its own n. With the base case removed, these calls proceed from 0 to negative inputs without a return. A runtime with a bounded call stack will eventually fail if calls continue adding frames. The lab uses six frames as a visible simulation limit; runtime limits and optimization behavior vary.

## Try and check

[Open the local recursion lab](recursion-lab.html). Try n = 3, then switch off the base case. At the first appearance of factorial(0), predict the next caller to resume and whether it has enough information to return. Without the browser, use the table above and insert the frame for n = 3 underneath the others.

<details><summary>Check reasoning</summary>

With the base case, the frame for n = 1 receives 1 and can return 1. Without it, frame 0 calls factorial(−1), so there is no returned value to pass back up.

</details>

## Gallery review

- **Low-quality answer.** “Recursion is a loop that exits at zero.” This hides the pending multiplications and gives no reason for stack growth or reverse return order.
- **Check.** Every push and pop updates the state visibly. For n = 3, the expected result is 6. Removing the base case ends with the simulated limit and no result. The learner can distinguish a call’s parameter from a returned value.
