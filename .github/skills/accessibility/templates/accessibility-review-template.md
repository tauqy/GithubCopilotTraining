# Accessibility Audit Report — [Component / Page / Feature Name]

## 1. Metadata
- **Scope**: [File paths or Git commit range, e.g., `src/app/features/prompts/` or `abc1234..HEAD`]
- **Standard**: WCAG 2.1 / 2.2 Level AA
- **Date**: [YYYY-MM-DD]
- **Reviewer**: [Accessibility Reviewer Agent / Name]
- **Modes Checked**: [ ] Light Mode  [ ] Dark Mode  [ ] Mobile (320px)  [ ] 200% Zoom
- **Overall Status**: [Pass / Pass with Minor Issues / Needs Remediation]

## 2. Executive Summary
- **Critical**: [0]
- **Serious**: [0]
- **Moderate**: [0]
- **Summary**: [1–2 concise sentences summarizing overall readiness and the highest-priority fixes.]

## 3. Findings

### Critical
<!-- Blockers: keyboard traps, unreachable actions, missing labels on core controls, broken screen-reader flows -->

#### [CRIT-01] [Short Title]
- **Location**: `path/to/file.html:line`
- **WCAG Criterion**: [e.g., `2.1.1 Keyboard` / `4.1.2 Name, Role, Value`]
- **Impact**: [Who is affected and what breaks]
- **Current Code**:
  ```html
  <!-- exact snippet from repo -->
  ```
- **Recommended Fix**:
  ```html
  <!-- minimal accessible fix -->
  ```

### Serious
<!-- High-impact: contrast failures in light/dark mode, missing focus indicators, unannounced copy/delete/error states -->

#### [SER-01] [Short Title]
- **Location**: `path/to/file.scss:line`
- **WCAG Criterion**: [e.g., `1.4.3 Contrast (Minimum)`]
- **Impact**: [Who is affected and what breaks]
- **Recommended Fix**: [Concise change or code snippet]

### Moderate
<!-- Polish: redundant aria-hidden omissions, heading tweaks, minor target-size improvements -->

#### [MOD-01] [Short Title]
- **Location**: `path/to/file.html:line`
- **WCAG Criterion**: [e.g., `2.5.8 Target Size (Minimum)`]
- **Impact**: [Brief note]
- **Recommended Fix**: [Concise change or code snippet]

## 4. Passed Checks
- [Briefly note 2–4 areas verified as passing, e.g., semantic landmarks, Escape-to-close on `MatDialog`, `aria-label` on icon buttons.]

## 5. Verification & Manual Checks Needed
- **Automated Tests**: [Updated `.spec.ts` files and pass/fail status, or `Not run (audit only)`]
- **Contrast Verification**: [Note any Material 3 runtime token pairs needing DevTools computed-contrast check in Light and Dark mode]
- **Browser / Screen-Reader Checks**:
  - [ ] Full keyboard-only pass (Tab, Shift+Tab, Enter, Space, Arrow keys, Escape)
  - [ ] Verify focus returns cleanly after closing dialogs and `mat-menu`
  - [ ] Confirm copy, save, delete, and error announcements in NVDA, JAWS, or VoiceOver
  - [ ] Confirm layout reflow at 320px width and 200% zoom

## 6. Follow-Up Actions
1. [Highest-priority fix]
2. [Second fix]
3. [Re-run audit after changes]
