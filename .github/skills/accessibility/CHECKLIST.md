# Accessibility Checklist (WCAG 2.1/2.2 AA)

Use this checklist before merging UI changes or shipping a release.

## 1. Structure & Semantics
- [ ] One `<h1>` per view; heading levels do not skip (`h1` → `h2` → `h3`).
- [ ] Page uses semantic landmarks (`<header>`, `<nav>`, `<main>`).
- [ ] Multiple `<nav>` elements have distinct `aria-label` attributes.
- [ ] All clickable controls use native `<button type="button">` or `<a href="...">` (no clickable `<div>`, `<span>`, or `<mat-card>`).
- [ ] Prompt and tag collections use semantic list markup where appropriate.

## 2. Labels, ARIA & Angular Material
- [ ] Every icon-only button (`mat-icon-button`) has a descriptive `aria-label`.
- [ ] Repeated card actions are disambiguated (e.g., `aria-label="Copy prompt: Code Review Helper"`).
- [ ] Decorative `<mat-icon>` elements paired with visible text have `aria-hidden="true"`.
- [ ] Every form input has a `<mat-label>` and linked `<mat-error>` for validation failures.
- [ ] Toggle controls (Favorite/Pin, Light/Dark theme, Grid/List view) expose state via `aria-pressed` or an updated `aria-label`.
- [ ] External AI agent links include `target="_blank" rel="noopener noreferrer"` and announce opening in a new tab.
- [ ] No emojis appear in UI text, tooltips, snackbars, or `aria-label` values.

## 3. Keyboard Navigation & Focus
- [ ] Every core flow works with keyboard only (Tab, Shift+Tab, Enter, Space, Arrow keys, Escape):
  - [ ] Search and clear search
  - [ ] Filter by tag / favorites / agent
  - [ ] Copy a prompt (1-click / 1-keypress directly from card or list row)
  - [ ] Open the **Open in Agent** menu and launch an agent
  - [ ] Create, edit, save, and delete a prompt
  - [ ] Toggle Light/Dark mode and `mat-sidenav`
- [ ] `:focus-visible` outlines are clearly visible in both Light and Dark mode.
- [ ] No positive `tabindex` values (`tabindex="1"` or higher).
- [ ] `MatDialog` and `mat-sidenav` trap focus while open and restore focus on close.
- [ ] Keyboard shortcuts (e.g., `Ctrl+K`, `/`) do not trigger while typing inside `<input>`, `<textarea>`, or `[contenteditable]`.

## 4. Screen Reader Feedback & Live Regions
- [ ] Copying a prompt announces confirmation (`MatSnackBar` / `LiveAnnouncer`, `polite`).
- [ ] Copy-before-open fallback for external agents announces that the prompt was copied and is ready to paste.
- [ ] Creating, updating, or deleting a prompt announces confirmation (`polite`).
- [ ] Search/filter empty states and result counts are announced (`polite`).
- [ ] Validation and clipboard permission errors use `role="alert"` or `assertive` announcements.
- [ ] State changes are never communicated by color or icon swap alone (e.g., `content_copy` → `check`).

## 5. Color Contrast, Theming & Motion
- [ ] Normal text meets **>= 4.5:1** contrast in **Light mode**.
- [ ] Normal text meets **>= 4.5:1** contrast in **Dark mode**.
- [ ] Large text, icons, focus rings, and input borders meet **>= 3:1** contrast in both modes.
- [ ] Component `.scss` files use Material 3 `--mat-sys-*` tokens (no hardcoded hex/RGB/HSL colors).
- [ ] Variable highlights (e.g., `{{variable}}`), active filters, and errors do not rely on color alone.
- [ ] Custom transitions and animations respect `@media (prefers-reduced-motion: reduce)`.

## 6. Zoom, Reflow & Touch Targets
- [ ] App remains usable at **200% browser zoom** without overlapping or clipped controls.
- [ ] Layout reflows at **320px viewport width** with no horizontal page scroll.
- [ ] Long prompt text wraps or scrolls cleanly inside its container.
- [ ] Interactive targets are at least **24x24px** (WCAG 2.2 AA minimum), ideally **40–48px** for primary actions and mobile controls.

## 7. Quick Manual & Test Sign-Off
- [ ] `.spec.ts` tests cover key accessibility attributes (`aria-label`, `aria-pressed`, `role`) and feedback announcements.
- [ ] Tabbed through the full screen once using keyboard only.
- [ ] Verified computed contrast in browser DevTools for both Light and Dark mode.
- [ ] Smoke-tested copy, dialog, and menu flows with a screen reader (NVDA, JAWS, or VoiceOver).
