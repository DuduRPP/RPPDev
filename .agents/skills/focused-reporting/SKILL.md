---
name: focused-reporting
description: Limit context reads and keep routine repository development updates, handoffs, and review reports concise while preserving evidence and decisions.
---

# Focused reporting

- Briefs include the goal, write scope, constraints, checkable finish condition, and links to current decisions and evidence. Include any required handoff fields. Link existing specs and logs instead of pasting them.
- Read the applicable stage instructions, then search for relevant files and read matching sections with enough context to verify assumptions. Expand reads when needed to establish behavior or review impact.
- Capture verbose output locally and record the command's exit status before filtering. Read a bounded summary or the relevant error with surrounding lines. Expand the excerpt when needed and keep the original available as evidence.
- Use [Caveman](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman/SKILL.md) for routine chat status and completion reports. Use [Caveman Review](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-review/SKILL.md) to format straightforward findings after the review. Apply the writing guidance only to the current report, without enabling a persistent mode, proxy, hooks, telemetry, or installs.
- Local fallback when the skills are unavailable: state the outcome, exact checks and results, and any blocker. For each finding, give the file and line, severity, problem, impact, evidence, and an actionable fix. Use as many sentences as the finding needs.
- Keep verification commands, exit statuses, relevant output and errors, paths, commit IDs, and evidence links exact. Report failed, skipped, or inconclusive checks explicitly. Use full prose for design rationale, tradeoffs, approval requests and records, and complex or security-sensitive findings. Preserve review scope, verdict, uncertainty, and evidence.
- Use [unslop](../unslop/SKILL.md) for the final pass on published prose. Follow the [PStack guide](https://github.com/cursor/plugins/tree/main/pstack/docs/guide) approach of specifying a checkable outcome up front and reporting the evidence from the actual run.
