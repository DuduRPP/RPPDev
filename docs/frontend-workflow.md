# Frontend feature workflow

Installing the [frontend pack](install-frontend-skills.md) opts that folder and its descendants into this workflow for new or materially changed screens and user flows. For a small UI fix, use the passes that address the change and verify the affected behavior. Honor requests to limit the skills or the scope. Work with no UI impact follows the standard feature workflow.

Resolve bundled skills from the affected package's `.agents/skills/` or its ancestors up to the Git root. For Impeccable and UI/UX Pro Max use the [user-scope installs](install-frontend-skills.md#user-scope-skills) on the worker's host. Resolve their scripts and resources relative to the installed skill directory. The design session can read those paths from the worktree root. Pass the relevant paths in the [implementation brief](orca.md#choose-the-workers-starting-folder). The worker reads each skill when its pass begins. For a slice spanning packages, apply the frontend passes to the affected UI.

## Visual references

For UI work, the interviewer and designer use this step even when the optional skills are absent. Look in the affected package's `inspirations/` and the repository-root `inspirations/`, including their subfolders and any paths the user named. A flat app needs one lookup. Open relevant image files with an image viewer. Filenames alone cannot tell you which pattern matters.

During grilling, use what you saw to ask about the experience. For example, if a reference has compact rows, ask whether the user wants that scanning density, its quiet typography, or both. Ask what to avoid when examples disagree, and which reference should guide the affected screen. If there are no images or you cannot view one, ask about the desired feel using concrete alternatives and the existing UI. The user can delegate the choice.

In the feature spec, record each selected repo-relative path, the trait the user wants, and where it applies. Keep unconfirmed observations distinct from confirmed preferences. In the design worktree, open the available originals, translate those traits into original layout and interaction choices, and carry them into design approval. When a local image did not travel with the worktree, use the confirmed description and identify what you could not inspect. Reference images are design inputs. Use screenshots of the implemented app as delivery evidence.

## Shared UI/UX design guide

When UI work uses reference images or establishes UI/UX conventions, create or update the application's shared design guide. Use the project's existing guide, such as `DESIGN.md`, or start `docs/design-system.md` from the [UI/UX template](../templates/design-system.md). This applies with or without the frontend pack. For an app in a monorepo, use its existing documentation location and link the guide from the app's README or package instructions.

Read the guide before designing each UI feature. Record approved, reusable choices with exact values and links to the tokens or components that implement them. Explain how each selected reference informed those choices. Keep screen-specific decisions in the feature architecture. If the feature needs to change a shared convention, include the proposed guide changes in the existing design approval and update the shared guide within the coordinator's assigned scope. Keep it aligned with the implementation when approved changes ship.

## Before design approval

1. **UI/UX Pro Max** (`ui-ux-pro-max`). Inspect the existing tokens, components, and adjacent flows. Use the bundled search with `--design-system` when the feature needs a new visual foundation. With an established system, reuse it and run a focused `--domain` query for the changed interaction. Validate the suggestions against the product and keep the chosen tokens and patterns in the project's existing source of truth or the feature plan.
2. **Frontend Design** (`frontend-design`). Use the agreed reference traits and those choices to write a short visual direction for the actual task and content. Decide the hierarchy, composition, type, and narrow-screen behavior within the product's identity. Record the direction in the architecture and map relevant states and interactions to browser scenarios in the test specification. Present them through the existing [design approval](orca.md#request-interactive-approval).

## After design approval

Build the approved behavior [test-first](../.agents/skills/test-first/SKILL.md). Once there is a working preview, the implementation worker applies these passes to the changed flow.

3. **Impeccable** (`impeccable`). Use its `polish` playbook to critique the rendered flow with realistic content. Review hierarchy, spacing, state feedback, and consistency with the approved direction. Fix the most consequential in-scope findings in the same pass.
4. **Web Design Guidelines** (`web-design-guidelines`). Audit the changed UI against the bundled Vercel rules and fix relevant findings. Check semantics, labels, visible focus, keyboard use, and responsive behavior. Confirm findings that depend on rendering in the browser.
5. **Webapp Testing** (`webapp-testing`). Run the approved scenarios against the current worktree build. Use the project's browser runner or the skill's Playwright approach, with Orca or the coding agent's browser as a fallback. Exercise the critical flow and relevant states at representative narrow and wide sizes. Fix failures, rerun affected checks, and capture one or two representative screenshots with sample data from the verified build.

Use one preview where practical and reuse browser observations across passes. For slices that form one user flow, verify each slice as it lands and do the full rendered pass when the flow is usable. If a skill or helper is unavailable, use the closest project or host equivalent and record the fallback and any evidence gap.

## Optional skills

Choose additional pack skills for concrete needs at the stage where they help. Use `pick-ui-library` for a dependency choice, `mobile-native` for touch and PWA behavior, `review-animations` for motion, or `break-ui` for a requested stress test. Use Vercel React or PStack TypeScript guidance for relevant code concerns. Respect skills that require explicit invocation.

## Review and handoff

- In the existing design and implementation records, link the direction and record what each applicable pass contributed, which findings were fixed, and the browser results with the tested revision and screenshot paths. A short handoff is enough for the next worker to verify the result.
- The independent reviewer compares the changed UI with the approved plan and checks evidence for the applicable passes. Send blocking defects or missing planned checks back to the implementer. Rerun the affected passes and checks after fixes.
- Reuse verified screenshots in the [PR handoff](workflow.md#hand-off-for-maintainer-review) and [README](../.agents/skills/readme-maintenance/SKILL.md) where useful.
