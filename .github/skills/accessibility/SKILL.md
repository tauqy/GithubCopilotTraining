---
name: accessibility-audit
description: Audits and fixes WCAG 2.1/2.2 AA accessibility issues in Angular and Angular Material (Material 3) components, templates, and light/dark SCSS themes. Use when reviewing UI accessibility, keyboard navigation, ARIA labels, screen-reader announcements, color contrast, focus management, or motion preferences.
---

# Accessibility Audit & Fix Skill (Angular + Material 3)

Use this skill to systematically audit, remediate, and verify WCAG 2.1/2.2 AA compliance across this Vite + Angular + Angular Material (Material 3) repository.

## When to Use
- Auditing a new or existing component, dialog, drawer, or page for accessibility.
- Reviewing recent Git changes for a11y regressions.
- Fixing missing ARIA labels, keyboard navigation bugs, focus traps, contrast issues in Light/Dark mode, or unannounced dynamic feedback (copy, save, delete, search).

## Step-by-Step Workflow

### 1. Gather Scope
- Read the component's companion files together: `.component.ts`, `.component.html`, `.component.scss`, and `.component.spec.ts`.
- If auditing recent work, run read-only Git checks: `git status`, `git diff`, `git diff --cached`, or `git diff <base>..HEAD`.
- For color/theme checks, also inspect `src/styles/_theme.scss`, `src/styles/_variables.scss`, and `src/styles.scss`.

### 2. Run the Targeted Checklist

#### Semantics & Landmarks
- Verify landmarks exist: `<header>`, `<nav>` (with `aria-label` when multiple), `<main>`.
- Verify heading hierarchy (`<h1>` once per view; no skipped levels like `h1` → `h3`).
- Replace clickable `<div>`, `<span>`, or `<mat-card>` handlers with native `<button type="button">` or `<a href="...">`.

#### Angular Material & ARIA
- Every icon-only button (`mat-icon-button`) has a descriptive `aria-label` (disambiguate repeated actions per card, e.g., `aria-label="Copy prompt: {{ prompt.title }}"`).
- Decorative `<mat-icon>` paired with visible text uses `aria-hidden="true"`.
- Every form control has `<mat-label>`, optional `<mat-hint>`, and `<mat-error>` on validation failure.
- Stateful toggles (Favorite/Pin, Theme toggle, View switcher) expose `aria-pressed` or dynamic `aria-label`.
- External AI agent links include `rel="noopener noreferrer"` and announce new-tab behavior (e.g., `aria-label="Open in ChatGPT (opens in new tab)"`).
- **No emojis** in any visible label, tooltip, snackbar, or `aria-label`.

#### Keyboard Navigation & Focus Management
- Verify full keyboard operation: Tab, Shift+Tab, Enter, Space, Arrow keys (in `mat-menu`), and Escape (to close dialogs/drawers/menus).
- Ensure `:focus-visible` outlines remain visible in both Light and Dark mode; never suppress outlines without a high-contrast replacement.
- Remove positive `tabindex` values (`tabindex="1"`, etc.).
- Verify `MatDialog` and `mat-sidenav` trap focus while open and return focus to the trigger when closed.
- Ensure keyboard shortcuts (e.g., `Ctrl+K` or `/`) ignore keystrokes while focus is inside `<input>`, `<textarea>`, or `[contenteditable]`.

#### Screen-Reader Live Announcements
- Ensure async/state feedback is announced via `MatSnackBar` or `@angular/cdk/a11y` `LiveAnnouncer`:
  - Prompt copied (and copy-before-open fallback for external agents) → `polite`
  - Prompt saved, updated, or deleted → `polite`
  - Search/filter results count or empty state → `polite`
  - Clipboard failure or validation errors → `assertive` / `role="alert"`
- Never rely solely on icon swaps (`content_copy` → `check`) or color changes to signal state.

#### Contrast, Light/Dark Theme & Motion
- Confirm contrast targets in **both Light and Dark mode**:
  - Normal text: ≥ **4.5:1**
  - Large text and UI icons/borders: ≥ **3:1**
- Pair every Material 3 surface/accent token (`--mat-sys-surface*`, `--mat-sys-primary`) with its matching foreground token (`--mat-sys-on-*`).
- Flag hardcoded hex/RGB/HSL colors in component `.scss` files.
- Ensure variable highlights (e.g., `{{variable}}`), errors, and active states do not rely on color alone.
- Wrap custom animations/transitions with `@media (prefers-reduced-motion: reduce)`.

#### Reflow & Target Size
- Verify usability at 200% zoom and 320px viewport width (long prompt content wraps or scrolls inside its container without breaking page layout).
- Keep interactive hit areas ≥ 24×24px (WCAG 2.2 AA minimum), preferring 40–48px for primary actions and mobile controls.

### 3. Apply Fixes (Only When Requested)
- If the user asked for an **audit/review only**, report findings without modifying files.
- If the user asked to **fix** issues:
  - Keep changes minimal and scoped strictly to accessibility.
  - Reuse existing Material components and `--mat-sys-*` tokens (avoid `::ng-deep`, `!important`, and new dependencies).
  - Add or update `.spec.ts` assertions covering key accessibility attributes (`aria-label`, `aria-pressed`, `role`, keyboard interactions, and `LiveAnnouncer` / `MatSnackBar` calls).

### 4. Output Format
Report concisely using this structure:
1. **Scope**: Files or commit range checked.
2. **Findings** (grouped by **Critical**, **Serious**, **Moderate**):
   - **Location**: `path/to/file:line`
   - **WCAG**: Criterion number and name (e.g., `4.1.2 Name, Role, Value`)
   - **Issue**: Brief impact summary
   - **Fix**: Minimal snippet or exact change
3. **Verification**: Automated test updates/results run (if fixes were applied) plus 2–3 quick manual browser checks (Tab order, computed dark-mode contrast, NVDA/VoiceOver announcement check).

## Guardrails
- Follow `AGENTS.md`, `.github/copilot-instructions.md`, and `.github/instructions/*.instructions.md`.
- Never use emojis or purple/violet/indigo gradients in suggested fixes.
- Flag any contrast check that depends on runtime theme rendering as needing verification in browser DevTools rather than guessing.
- Never run destructive Git commands.

## References
- CHECKLIST.md (use as your source of truth)
- examples/ for patterns
- snippets for common usage
- tempelate for PR reviews