# Narrated walkthrough script (~1:45)

Hi, I’m Harshit, and this is my AI review benchmark for Proofline.

The repository contains five pull requests: four intentional defects and one clean status-badge control. I compared Proofline with CodeRabbit and verified the source and runtime behavior locally.

In PR one, both tools caught the infinite fetch loop: `UserDashboard.jsx` updates `users` while the effect depends on `[users]`. Proofline also caught missing failure handling and abort cleanup. In PR two, CodeRabbit caught both cleanups; Proofline missed the resize listener.

First live proof: the source shows `setUsers(data)` at line 11 and `[users]` at line 14. Each response creates a new array, so React schedules the effect again.

In PR three, both tools caught the cart crash. The app supplies only `{ name: 'Harshit' }`, while `CartSummary` reads `user.shipping.city`. A Node check produced the exact TypeError. Both also found the fractional-price issue.

Here is the second live proof for PR four. Assigning `<b>test</b>` through the HTML sink creates a real `B` element, proving that input is markup. Proofline called out the XSS sink. CodeRabbit did not post an explicit XSS finding, but its advisory identified trusted markup and unintended DOM content, and it flagged the textarea’s missing accessible name.

`BENCHMARK.md` records exact lines, outcomes, and limits. PR five is also documented: CodeRabbit reported no actionable issue, while Proofline raised a valid prototype-key edge case. The report branch fixes that edge case with `Object.hasOwn`.

Finally, I’ll open benchmark PR six and run Proofline on the consolidated benchmark. I’ll compare that result with this evidence, focusing on recall, precision, severity, and actionable explanations.
