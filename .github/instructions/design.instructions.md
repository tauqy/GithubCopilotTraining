---
applyTo: "**/*.{html,scss,css,ts}"
---

# Design & UX Instructions — Personal AI Agent Prompt Saver

## 1. Visual Direction & Aesthetic
- **Tone**: Calm, focused, utility-first workspace — built for frequent daily use by developers, writers, and researchers, not a flashy marketing page.
- **No Emojis**: Do **not** use emojis anywhere in the UI (headings, buttons, tags, empty states, tooltips, snackbars, or seed/mock data). Use **Angular Material icons** (`<mat-icon>`) or clean monochrome SVG marks for AI agent logos instead.
- **No Purple Gradients**: Do **not** use purple, violet, indigo, or neon "AI glow" gradients anywhere in backgrounds, buttons, borders, cards, or text.
- **Color Palette (Material 3 Tokens)**:
  - Keep surfaces neutral, layered, and crisp (using `--mat-sys-surface`, `--mat-sys-surface-container-low`, `--mat-sys-surface-container`, and subtle `--mat-sys-outline-variant` borders instead of heavy shadows).
  - Use a single restrained, high-contrast primary accent (e.g., slate blue, deep teal, forest green, or carbon neutral) that reads cleanly in **both Light and Dark mode**.
  - Reserve semantic colors strictly for meaning (e.g., error/destructive delete actions, subtle confirmation states).

## 2. Typography & Hierarchy
- Use a clean, legible sans-serif stack for UI text (e.g., system UI / Inter / Roboto via Material 3).
- Use a **monospace font** for prompt content blocks, variables/placeholders (e.g., `{{topic}}`), and keyboard shortcut hints so prompts feel structured and scannable.
- Maintain clear visual hierarchy:
  1. Prompt title (clear, medium/semibold weight, single line or max 2 lines)
  2. Short description or preview (muted `--mat-sys-on-surface-variant`, truncated cleanly)
  3. Metadata row (tags, last updated date, optional favorite indicator)
  4. Actions (copy & open in agent — always easy to reach)

## 3. Core Layout Structure
- **Top App Bar (`mat-toolbar`)**: Minimal and functional — app title, prominent search bar (with clear button and keyboard shortcut hint like `Ctrl+K` / `/`), primary **New Prompt** button, and Light/Dark theme toggle.
- **Navigation Sidebar (`mat-sidenav`)**: Collapsible on smaller screens. Organize by simple views:
  - All Prompts
  - Favorites / Pinned
  - Recently Used
  - Tags / Categories (with item counts)
  - Target Agents (optional quick filter)
- **Main Content Area**:
  - Toggleable **Card Grid** (default for browsing) or **Compact List** view.
  - Keep generous whitespace and consistent spacing on a 4px/8px grid.
  - Clicking a prompt opens a clean **Detail / Edit View** (drawer, modal dialog, or dedicated route) showing the full prompt, tags, notes, and quick-action bar.

## 4. Core User Flows (Prompt Saver Specific)

### A. One-Click Copy
- Every prompt card/row must expose a **direct Copy button** without requiring the user to open the prompt first.
- On click:
  - Copy the full prompt text to the clipboard immediately.
  - Give instant, understated feedback: briefly swap the icon/label from `content_copy` ("Copy") to `check` ("Copied") and/or show a concise `MatSnackBar` confirmation (e.g., "Prompt copied to clipboard" — no emojis).
  - Never lose scroll position or close the drawer/modal unexpectedly.

### B. Open in Specific Chat Agent
- Provide a clean **Open in Agent** split button or menu (`mat-menu`) next to the Copy button so users can launch a prompt directly in their chosen AI tool (e.g., ChatGPT, Claude, Gemini, GitHub Copilot, Perplexity, or custom agents configured by the user).
- Clearly separate:
  - **Primary action**: Copy Prompt (1 click)
  - **Secondary action**: Open in Agent (dropdown/menu or quick-select button)
- If a prompt has a default/preferred agent assigned, surface that agent directly on the action button while keeping the menu accessible to pick another agent.
- Make each menu item crisp: monochrome/subtle agent icon + agent name + external-link indicator (`open_in_new`). No bright colored stickers or emojis.
- Always open external agent links safely (`target="_blank" rel="noopener noreferrer"`). If an agent does not support URL pre-filling, automatically copy the prompt to the clipboard first, open the agent URL, and show a brief snackbar explaining that the prompt was copied and is ready to paste.

### C. Prompt Variables (Optional / Non-Intrusive)
- If a prompt contains placeholders like `{{variable_name}}`, highlight them subtly in monospace with a muted tinted background (no harsh bright colors or purple highlights).
- Keep creation and editing lightweight so users can save a plain prompt in seconds without filling out optional metadata.

## 5. Component & Surface Polish
- **Cards**: Use flat or subtly outlined surfaces (`border: 1px solid var(--mat-sys-outline-variant)`) with restrained hover feedback (border darkening or slight surface shift — no exaggerated floating/scaling animations).
- **Tags / Chips**: Compact, neutral chips (`mat-chip`). Limit visible tags per card (e.g., up to 3 tags + a `+N` overflow indicator) to prevent cluttered cards.
- **Dialogs & Drawers**: Use clear header, scrollable body, and sticky footer with right-aligned action buttons (`Cancel` as text button, primary action as filled button). Confirm destructive actions like deleting a prompt with a minimal confirmation dialog.
- **Empty States**: Keep them calm and actionable — a simple Material icon, one clear sentence explaining what's missing (no emojis, no fluffy copy), and a single primary CTA (e.g., "Create your first prompt" or "Clear filters").
- **Feedback States**: Handle empty search results, copy failures (clipboard permission denied), and unsaved changes gracefully with clear, concise inline messages or snackbars.

## 6. Anti-Patterns to Avoid
- Do **not** use emojis anywhere in UI text, icons, labels, buttons, or mock data.
- Do **not** use purple, indigo, or violet gradients, glowing neon borders, or glassmorphism blur-heavy cards.
- Do **not** hide the Copy button inside a nested overflow menu (`...`).
- Do **not** overcrowd prompt cards with full multi-paragraph prompt text, excessive badges, or more than 2–3 primary action icons.
- Do **not** use heavy drop shadows or inconsistent border radii across cards, inputs, dialogs, and buttons.
