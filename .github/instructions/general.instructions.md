# GitHub Copilot Instructions

## 1. Project Context
- **Project**: [Project Name] — [1-sentence summary of what the app does]
- **Stack**: [e.g., Vite, Angular, Angular Material, TypeScript, SCSS]
- **Runtime / Package Manager**: [e.g., Node.js 20+, npm]
- **Commands**:
  - Dev server: `[e.g., npm run dev]`
  - Build: `[e.g., npm run build]`
  - Test: `[e.g., npm run test]`
  - Lint: `[e.g., npm run lint]`

## 2. Architecture & Folder Structure
- Follow the repository's existing directory structure before creating new folders.
- Group code by domain/feature rather than dumping unrelated files into a single folder.
- Keep shared, reusable utilities and UI primitives separate from feature-specific logic.
- Place models, configuration, and app-wide singleton services in a central `core/` layer.
- Avoid creating premature abstractions; extract helpers only when logic is reused or genuinely complex.

## 3. Coding Standards
- **Language & Typing**:
  - Use strict typing; avoid `any` unless unavoidable and explicitly justified.
  - Add explicit return types on public methods and exported functions.
  - Prefer immutable updates and `const` / `readonly` where appropriate.
- **Naming**:
  - Files: `kebab-case`
  - Types, interfaces, and classes: `PascalCase`
  - Variables, functions, and methods: `camelCase`
  - Constants: `UPPER_SNAKE_CASE`
- **Functions & Components**:
  - Keep functions focused, small, and easy to read.
  - Separate presentation/UI logic from data access and business logic.
  - Match the existing conventions in the file you are editing (syntax, formatting, imports).
- **Comments**:
  - Write self-documenting code with clear names.
  - Add brief comments/JSDoc only for non-obvious behavior, edge cases, or public APIs.

## 4. Styling & UI
- Reuse existing design tokens, theme variables, and shared UI components instead of building duplicates.
- Do not hardcode colors, spacing, or typography values when theme variables exist.
- Ensure interactive controls are accessible (`aria-label` on icon-only buttons, visible focus states, proper form labels, keyboard support).
- Keep layouts responsive across desktop and mobile viewports.

## 5. Data & State
- Abstract data access behind dedicated services or repository layers so storage/backends can be changed without rewriting UI components.
- Handle empty, loading, and error states gracefully.
- Validate user input at boundaries and give clear feedback on failures.

## 6. Testing
- Write or update unit tests alongside new features, bug fixes, and refactored logic.
- Keep tests fast, isolated, and deterministic (no real network calls, shared mutable state, or flaky timers).
- Test behavior and edge cases rather than internal implementation details.

## 7. Security & Performance
- Never hardcode secrets, API keys, or credentials in source code.
- Sanitize or safely escape untrusted input before rendering or executing.
- Avoid unnecessary re-renders, heavy computations in templates, and memory leaks (clean up subscriptions/listeners).

## 8. How Copilot Should Work in This Repo
- Make minimal, focused edits scoped strictly to the task — do not refactor unrelated code.
- Check for existing helpers, services, and components before writing new ones.
- Do not add or upgrade third-party dependencies unless explicitly asked.
- If a requirement is ambiguous or conflicts with existing patterns, ask or note the assumption clearly before making broad changes.
- Explain briefly what changed and note any follow-up steps (such as running tests or adding environment variables).
