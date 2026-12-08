# Narrated walkthrough script (~1:45)

Hi, I’m Harshit, and this is my AI review benchmark for the Proofline Software Engineering Intern assignment.

The repository contains five pull requests: four intentional defects and one clean status-badge control. I compared Proofline with CodeRabbit, then verified the source and runtime behavior locally.

In PR one, both tools caught the infinite fetch loop: `UserDashboard.jsx` updates `users` while the effect depends on `[users]`. Proofline also caught missing failure handling and abort cleanup. In PR two, CodeRabbit caught both missing cleanups; Proofline caught the interval leak but missed the resize listener.

Here is the first live proof. The source shows `setUsers(data)` at line 11 and `[users]` at line 14. Each response creates a new array, so React schedules the effect again.

In PR three, both tools caught the cart crash. The app supplies only `{ name: 'Harshit' }`, while `CartSummary` reads `user.shipping.city`. A Node check produced the exact TypeError. Both also found the fractional-price issue.

Here is the second live proof for PR four. Assigning `<b>test</b>` through the preview’s HTML sink creates a real `B` element, proving that input is markup. Proofline caught this security issue; CodeRabbit missed it but flagged the textarea’s missing accessible name.

`BENCHMARK.md` records exact lines, outcomes, and limits. PR five is also documented: CodeRabbit reported no actionable issue, while Proofline raised a prototype-key edge case—a valid concern, but a false positive for the intended clean path.

Finally, I’ll open benchmark PR six and run Proofline on the consolidated benchmark. I’ll compare that result with this evidence, focusing on recall, precision, severity, and actionable explanations.
