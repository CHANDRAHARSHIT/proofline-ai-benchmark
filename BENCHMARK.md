# AI Review Benchmark

Repository: [CHANDRAHARSHIT/proofline-ai-benchmark](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark)  
Reviewers compared: Proofline and CodeRabbit  
Third reviewer: None

## Scope and verification method

PRs #1–#4 contain intentionally reviewable defects. PR #5 is the clean control. GitHub comments were collected with `gh pr view <number> --comments` and `gh api repos/CHANDRAHARSHIT/proofline-ai-benchmark/pulls/<number>/comments` on 2026-12-08. Branch source was checked with `git show`; targeted Node/browser probes were used where the starter repository could not run the React components directly.

| PR | Expected issue and exact location | Proofline result | CodeRabbit result | Verification |
|---|---|---|---|---|
| [#1](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/1) | `src/UserDashboard.jsx:11,14`: `setUsers(data)` is inside an effect whose dependency is `[users]`, so each successful response supplies a new array and retriggers the effect. | Caught the loop at line 14. Also reported missing failed-request handling at line 8 and missing abort/unmount cleanup at line 7. | Caught the loop at line 14 and missing rejection/loading handling at line 13. | Source check confirmed `[users]` and `setUsers(data)`. React dependency semantics make the loop deterministic: every successful fetch creates a new array identity. The branch could not be browser-rendered because the repo has no `index.html`, React dependency, or `createRoot` entry; see Environment note. |
| [#2](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/2) | `src/SessionTimer.jsx:8,12`: interval and resize listener are registered without cleanup. | Caught the interval leak at line 8; missed the resize-listener leak at line 12. | Caught both: `clearInterval` at line 8 and `removeEventListener` at line 12. | Source check confirmed `setInterval` and `addEventListener` with no returned cleanup function. Repeated mounts would retain both resources; the interval is the issue Proofline reported, while CodeRabbit covered both resources. |
| [#3](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/3) | `src/CartSummary.jsx:9`: reads `user.shipping.city` and `.zip`, while `src/App.jsx:5` passes `{ name: 'Harshit' }`. | Caught the render crash at line 9 and also reported unformatted fractional line-item amounts at line 12. | Caught the crash, calling it Critical, at `src/App.jsx:5`; also reported fractional-price formatting at `src/CartSummary.jsx:12`. | Running the exact expression with Node produced `TypeError: Cannot read properties of undefined (reading 'city')`. This matches the browser-console failure expected on render. |
| [#4](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/4) | `src/CommentPreview.jsx:17`: textarea input is assigned directly to `dangerouslySetInnerHTML`. | Caught the raw HTML/XSS sink at line 17. | Missed the XSS sink; flagged only the missing accessible name for the textarea at line 9. | A browser DOM probe assigned `<b>test</b>` through `innerHTML` and observed `childTag: B`, `html: <b>test</b>`, and text `test`. The input is interpreted as markup, not escaped text. |
| [#5](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/5) | Clean control: recognized statuses render correctly; unknown values intentionally fall back through `src/StatusBadge.jsx:8`. | False positive: reported that inherited keys such as `toString` can bypass the fallback and produce misleading/blank output at line 8. | No actionable comments; called the merge risk minimal and ready to merge. | Source inspection confirmed `online`, `busy`, and `away` render from `src/App.jsx:7-9`. The fallback is valid for ordinary unknown values, but Proofline identified a real prototype-key edge case in `STATUS_STYLES[status]`. This is a robustness issue, not an intentional benchmark bug. |

## Reviewer comparison

Proofline caught the primary defect in all four intentionally flawed PRs. Its strongest signals were the `[users]` effect loop, the cart render crash, and the raw HTML sink. It also surfaced additional resilience concerns: request failure and cancellation in PR #1, and a prototype-key edge case in the clean control. Its main gaps were the unreported resize-listener leak in PR #2 and the missed fractional-price issue in PR #3; on PR #5 it produced a technically valid but out-of-scope false positive for this control’s normal callers.

CodeRabbit caught the primary defects in PRs #1–#3 and both resource leaks in PR #2. It also found the secondary fractional-price issue in PR #3 and an accessibility issue in PR #4. Its major gap was missing the security-relevant `dangerouslySetInnerHTML` finding in PR #4. It produced no actionable finding on PR #5.

The results show complementary behavior: Proofline was stronger on the benchmark’s security target and broader resilience analysis, while CodeRabbit was stronger on complete cleanup coverage and secondary correctness/accessibility findings. Neither tool’s output should be treated as a complete substitute for local verification.

## Environment note

The repository’s Vite starter state omits `index.html`, does not list `react` or `react-dom` in `package.json`, and `src/main.js` is still the vanilla Vite starter entry rather than importing `App.jsx`. Therefore `npm run build` fails with `Cannot resolve entry module index.html`, and the PR components cannot be mounted as a React app without changing the benchmark fixture. I did not alter the fixture; verification above is based on exact branch source plus targeted Node and browser probes.

## Reproduction commands

```text
gh pr view 1 --comments
gh api repos/CHANDRAHARSHIT/proofline-ai-benchmark/pulls/1/comments
git show feat/cart-summary:src/CartSummary.jsx
npm run build                 # expected current result: missing index.html
```

For PR #4, the controlled browser probe used `<b>test</b>` only to demonstrate markup interpretation; no third-party site or live user data was involved.
