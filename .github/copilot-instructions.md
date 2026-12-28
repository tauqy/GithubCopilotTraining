# GitHub Copilot Instructions — Personal AI Agent Prompt Saver

## 1. Project Overview
- **Application**: Personal AI Agent Prompt Saver (save, organize, search, copy, and manage reusable prompts for AI agents).
- **Tech Stack**: Vite + Angular + Angular Material (Material 3) + TypeScript + SCSS.
- **Goal**: Keep code clean, modular, strictly typed, easy to swap to a real backend later, and consistently styled with light/dark theme support.

---

## 2. Folder Structure (Feature-Based)
Organize `src/app/` strictly by feature and responsibility:

```text
src/
├── styles/
│   ├── _theme.scss           # Angular Material 3 theme & palettes (light/dark)
│   ├── _variables.scss       # App-specific SCSS variables & design tokens
│   └── _mixins.scss          # Reusable layout/responsive mixins
├── styles.scss               # Global styles & theme entry point
└── app/
    ├── core/                 # Singleton services, theme service, models, mock data
    │   ├── models/           # Domain interfaces (e.g., prompt.model.ts, tag.model.ts)
    │   └── services/         # App-wide services (e.g., prompt-storage.service.ts, theme.service.ts)
    ├── shared/               # Reusable standalone UI components, pipes, directives
    │   └── components/       # e.g., confirm-dialog, tag-chip, theme-toggle
    └── features/             # Feature areas grouped by domain
        ├── prompts/          # Prompt list, editor, viewer, search/filter
        │   ├── components/
        │   ├── prompts.module.ts
        │   └── prompts-routing.module.ts (or route config)
        └── tags/             # Tag/category management
            ├── components/
            └── tags.module.ts
```

- Keep feature-specific code inside its feature folder.
- Only move a component, pipe, or directive to `shared/` when it is reused by 2 or more features.
- Keep global singletons (`providedIn: 'root'`) and core TypeScript interfaces in `core/`.

---

## 3. Angular Architecture & Component Rules
- **Mixed Architecture**:
  - Use **standalone components** (`standalone: true`) for new and reusable UI components (especially in `shared/` and leaf UI widgets).
  - Use **`NgModule`s** for grouping feature areas under `features/` (e.g., `PromptsModule`, `TagsModule`).
- **Component File Separation**:
  - Always create **separate files** for every component:
    - `<name>.component.ts`
    - `<name>.component.html`
    - `<name>.component.scss`
    - `<name>.component.spec.ts`
  - Do **not** inline `template` or `styles` inside `.component.ts`.
- **Template Control Flow**:
  - Match the control flow syntax already used in the file you are editing:
    - If the file uses built-in control flow (`@if`, `@for`, `@switch`), continue using it.
    - If the file uses structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`), continue using them.
  - For brand-new files when no local convention exists in that folder, stay consistent with sibling components in the same feature.
  - Always provide a `track` / `trackBy` expression when rendering lists of prompts or tags.

---

## 4. State Management
- Use **simple component state + injectable Services** with **plain TypeScript arrays and objects**.
- Do **not** introduce NgRx, SignalStore, Signals, or complex RxJS `BehaviorSubject` stores unless explicitly requested.
- Keep state mutations immutable where practical (e.g., returning shallow copies `[...this.prompts]` or `{ ...prompt }` from services) so Angular change detection remains predictable and side-effect free.
- Keep components focused on view logic and delegate CRUD, filtering, and search operations to services.

---

## 5. Data Persistence & Domain Models
- Store all prompt data as **in-memory mock data** for now, abstracted behind a dedicated service (e.g., `PromptService` / `PromptStorageService`) in `core/services/`.
- Structure service methods around clean domain operations so `localStorage`, `IndexedDB`, or an `HttpClient` REST API can be swapped in later without modifying components:
  - `getAll(): Prompt[]`
  - `getById(id: string): Prompt | undefined`
  - `create(prompt: CreatePromptDto): Prompt`
  - `update(id: string, changes: UpdatePromptDto): Prompt | undefined`
  - `delete(id: string): boolean`
  - `search(query: string, tag?: string): Prompt[]`
- Keep seed/mock records in a separate file (e.g., `core/services/mock-prompts.data.ts`) rather than embedding large arrays inside services or components.
- Ensure every model interface is strongly typed (e.g., `id`, `title`, `content`, `description`, `tags`, `createdAt`, `updatedAt`, `isFavorite`).

---

## 6. Styling & Angular Material Theming
- Use **SCSS** alongside **Angular Material custom theming** (Material 3).
- Support both **Light and Dark mode** via a manual toggle managed by a `ThemeService` in `core/services/`:
  - Drive colors using **Material 3 CSS variables** (`--mat-sys-*`) and custom theme tokens defined in `src/styles/_theme.scss`.
  - Apply dark mode by toggling a class/attribute on the root element (e.g., `dark-theme` class on `<body>` or `document.documentElement`).
- **Styling Rules**:
  - Prefer Angular Material components (`mat-card`, `mat-button`, `mat-form-field`, `mat-chip`, `mat-dialog`, `mat-toolbar`, `mat-sidenav`, `mat-snack-bar`, `mat-icon`) over custom-built equivalents.
  - Never hardcode hex colors inside component `.scss` files — always use Material 3 CSS variables or variables from `_variables.scss` so both light and dark modes work seamlessly.
  - Avoid `::ng-deep`; use Material's official theming mixins, CSS custom properties, or `panelClass` for overrides.
  - Scope styles to components and keep selectors shallow.

---

## 7. TypeScript & Code Style Conventions
- **Strict TypeScript**:
  - Never use `any`. Use explicit interfaces, types, generics, or `unknown` with type guards.
  - Always declare **explicit return types** on public methods and exported functions.
  - Use `readonly` for injected services and immutable properties where appropriate.
- **Comments & Documentation**:
  - Write self-documenting code with clear, descriptive names.
  - Add concise **JSDoc** comments **only** for non-obvious business logic, public service APIs, or tricky workarounds.
  - Do not write redundant comments that restate what the code already says (e.g., avoid `// Increment counter`).
- **Naming Conventions**:
  - Files: `kebab-case` (`prompt-card.component.ts`, `prompt-storage.service.ts`, `prompt.model.ts`).
  - Classes/Interfaces: `PascalCase` (no `I` prefix on interfaces: use `Prompt`, not `IPrompt`).
  - Methods/Variables: `camelCase`.
  - Constants: `UPPER_SNAKE_CASE`.
  - Keep imports ordered: Angular/external packages → `@angular/material` → internal `core/` & `shared/` → relative feature imports.

---

## 8. Accessibility & UX Basics
- Every icon-only button (`mat-icon-button`) must include a descriptive `aria-label` (and `matTooltip` where helpful).
- Ensure form fields use proper `<mat-label>`, validation error messages (`<mat-error>`), and keyboard navigation.
- Provide clear visual feedback for actions such as copying a prompt to the clipboard, saving, or deleting (e.g., via `MatSnackBar`).
- Ensure all views remain usable on desktop and mobile widths.

---

## 9. Unit Testing (Always Included)
- **Always generate a `.spec.ts` unit test file** whenever creating a new component or service.
- Follow **Vitest / Jest** testing conventions (`describe`, `it`, `expect`, `vi.fn()` / `jest.fn()`, `beforeEach`).
- For **components**, test:
  - Component creation.
  - Rendering of key elements (e.g., prompt title, tags, empty state).
  - User interactions (e.g., clicking copy, submitting a form, triggering delete/filter).
  - Mocked service calls with assertions on arguments and outcomes.
- For **services**, test:
  - All CRUD methods (`getAll`, `getById`, `create`, `update`, `delete`).
  - Search/filter logic and edge cases (empty query, unknown ID, duplicate tags).
  - Isolation between tests (reset mock state in `beforeEach`).
- Keep tests fast, isolated, and deterministic — no real timers, network requests, or cross-test shared mutable state.

---

## 10. Copilot Response Guidelines
- Match the repository's existing patterns and conventions before introducing new abstractions or libraries.
- Do not install or import new third-party packages unless explicitly requested.
- When generating a new component, provide all four files (`.ts`, `.html`, `.scss`, `.spec.ts`) together.
- When modifying an existing feature, update its corresponding `.spec.ts` tests in the same response.
- Keep diffs focused and minimal — do not refactor unrelated code.