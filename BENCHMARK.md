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
| [#4](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/4) | `src/CommentPreview.jsx:17`: textarea input is assigned directly to `dangerouslySetInnerHTML`. | Caught the raw HTML/XSS sink at line 17. | Did not post an explicit XSS finding. It did flag the missing accessible name at line 9 and, in its architecture advisory, fairly noted that the preview treats note text as trusted page markup and permits unintended DOM content in the editing browser. It did not claim demonstrated remote script execution or cross-user compromise. | A browser DOM probe assigned `<b>test</b>` through `innerHTML` and observed `childTag: B`, `html: <b>test</b>`, and text `test`. The input is interpreted as markup, not escaped text. |
| [#5](https://github.com/CHANDRAHARSHIT/proofline-ai-benchmark/pull/5) | Clean control for ordinary callers, with an inherited-key edge case in the original `src/StatusBadge.jsx:8` lookup. | Valid edge-case finding: inherited keys such as `toString` can bypass the intended fallback and produce misleading or blank output. | No actionable comments; called the merge risk minimal and ready to merge. | Source inspection confirmed `online`, `busy`, and `away` render from `src/App.jsx:7-9`. The original lookup was vulnerable to prototype-key input; this report branch now hardens the component with `Object.hasOwn`. |

## Reviewer comparison

Proofline caught the primary defect in all four intentionally flawed PRs. Its strongest signals were the `[users]` effect loop, the cart render crash, and the raw HTML sink. It also surfaced request failure and cancellation in PR #1, plus a valid prototype-key edge case in PR #5. Its main gap was the unreported resize-listener leak in PR #2; it also reported the fractional-price issue in PR #3.

CodeRabbit caught the primary defects in PRs #1–#3 and both resource leaks in PR #2. It also found the secondary fractional-price issue in PR #3 and an accessibility issue in PR #4. Its PR #4 architecture advisory accurately identified trusted markup and unintended DOM content, while stopping short of claiming script execution or cross-user impact; it did not post an explicit XSS finding. It produced no actionable finding on PR #5.

The results show complementary behavior: Proofline was stronger on the benchmark’s explicit security target and broader resilience analysis, while CodeRabbit was stronger on complete cleanup coverage and secondary correctness/accessibility findings. Both tools identified useful parts of the PR #4 markup risk, with different levels of security specificity. Neither tool’s output should be treated as a complete substitute for local verification.

## Environment note

The repository’s Vite starter state omits `index.html`, does not list `react` or `react-dom` in `package.json`, and `src/main.js` is still the vanilla Vite starter entry rather than importing `App.jsx`. Therefore `npm run build` fails with `Cannot resolve entry module index.html`, and the PR components cannot be mounted as a React app without changing the benchmark fixture. I did not alter the fixture; verification above is based on exact branch source plus targeted Node and browser probes.

## Reproduction commands

```text
gh pr view 1 --comments
gh api repos/CHANDRAHARSHIT/proofline-ai-benchmark/pulls/1/comments
git fetch origin pull/3/head:refs/remotes/origin/pr/3
git show refs/remotes/origin/pr/3:src/CartSummary.jsx
npm run build                 # expected current result: missing index.html
```

For PR #4, the controlled browser probe used `<b>test</b>` only to demonstrate markup interpretation; no third-party site or live user data was involved. For PR #5, `Object.hasOwn` is the remediation for the valid inherited-key edge case described in the original control.
