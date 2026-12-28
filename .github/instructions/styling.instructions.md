---
applyTo: "**/*.{scss,css,html}"
---

# Styling & Angular Material Theming Instructions

## 1. Styling Approach
- Use **SCSS** alongside **Angular Material 3 custom theming**.
- Place every component's styles in its own separate `.component.scss` file — never inline styles in `.component.ts` or add `style="..."` attributes in HTML (except truly dynamic runtime values).
- Keep global styles minimal and centralized under `src/styles/`:
  - `_theme.scss` — Material 3 theme definition, light/dark palettes, and system token overrides.
  - `_variables.scss` — App-level spacing, border-radius, breakpoint, and typography tokens.
  - `_mixins.scss` — Reusable responsive, flex/grid, and truncation mixins.
  - `src/styles.scss` — Global entry point importing the partials above.

## 2. Light & Dark Mode Theming (Material 3)
- Support **both Light and Dark mode** via a root class toggle (e.g., `.dark-theme` on `<body>` or `<html>`) controlled by `ThemeService`.
- Drive all colors from **Material 3 CSS variables** (`--mat-sys-*`), such as:
  - Backgrounds/surfaces: `var(--mat-sys-surface)`, `var(--mat-sys-surface-container)`, `var(--mat-sys-surface-container-low)`, `var(--mat-sys-surface-container-high)`
  - Text/icons: `var(--mat-sys-on-surface)`, `var(--mat-sys-on-surface-variant)`
  - Brand/accents: `var(--mat-sys-primary)`, `var(--mat-sys-on-primary)`, `var(--mat-sys-secondary-container)`
  - Borders/dividers: `var(--mat-sys-outline)`, `var(--mat-sys-outline-variant)`
  - Status/feedback: `var(--mat-sys-error)`, `var(--mat-sys-on-error)`
- **Never hardcode hex, RGB, or HSL colors** inside component `.scss` files. Always use `--mat-sys-*` tokens or shared variables from `_variables.scss` so both themes stay in sync.
- Keep smooth, subtle theme transitions on major surfaces only when appropriate (avoid animating every element).

## 3. Angular Material Customization
- Prefer Angular Material components and built-in density/appearance options before writing custom CSS.
- **Avoid `::ng-deep`**. To customize Material components, use:
  1. Official Material 3 component override mixins (`mat.<component>-overrides(...)`) in `_theme.scss`.
  2. Official `--mat-*` CSS custom properties scoped to the component or class.
  3. `panelClass` for overlays, menus, tooltips, dialogs, and snackbars.
- Do not override internal `.mdc-*` or `.mat-mdc-*` DOM structures unless no official token or mixin exists, and document why with a brief comment if required.

## 4. SCSS Structure & Best Practices
- Use modern Sass module syntax (`@use`) instead of deprecated `@import`.
- Keep selectors flat and shallow (aim for max 2–3 nesting levels).
- Use `:host` to control the component container's display and layout (e.g., `display: block;`).
- Prefer Flexbox and CSS Grid with `gap` over fragile margin hacks.
- Use `rem` for font sizes and spacing tokens from `_variables.scss` (consistent 4px / 8px spacing scale).
- Never use `!important` to win specificity battles; fix selector scope or use proper Material overrides instead.

## 5. Responsive Design
- Write mobile-first styles using consistent breakpoint mixins from `_mixins.scss` (e.g., tablet `768px`, desktop `1024px`, wide `1280px`).
- Avoid fixed pixel widths on containers that could cause horizontal scrolling on small viewports — prefer `max-width`, `width: 100%`, and fluid grids (`repeat(auto-fill, minmax(..., 1fr))`).
- Ensure dialogs, toolbars, cards, and long code/prompt blocks wrap or scroll cleanly (`overflow-wrap: anywhere` or `overflow-x: auto` for preformatted prompt text).

## 6. Accessibility & Visual Polish
- Maintain readable contrast in **both** light and dark modes by pairing surface tokens with their matching `on-*` tokens (e.g., `--mat-sys-primary` with `--mat-sys-on-primary`).
- Preserve visible `:focus-visible` outlines for keyboard navigation.
- Respect `prefers-reduced-motion: reduce` for any custom animations or transitions.
- Avoid hiding overflow unintentionally where tooltips, focus rings, or shadows may be clipped.