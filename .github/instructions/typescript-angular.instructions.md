---
applyTo: "**/*.{ts,html}"
---

# Angular & TypeScript Instructions

## 1. TypeScript Rules
- **Strict Typing**:
  - Never use `any`. Use explicit interfaces, type aliases, generics, or `unknown` with type guards.
  - Enable and respect strict mode assumptions (`strictNullChecks`, `noImplicitOverride`, `noImplicitReturns`).
  - Always declare explicit return types on public methods, exported functions, and service APIs.
  - Prefer `type` for unions/intersections and `interface` for object shapes and domain models (do not prefix interfaces with `I`).
- **Immutability & Safety**:
  - Use `readonly` on injected dependencies, inputs, and properties that should not be reassigned.
  - Prefer `const` over `let`; never use `var`.
  - Use optional chaining (`?.`) and nullish coalescing (`??`) instead of manual nested null checks or unsafe non-null assertions (`!`).
- **Imports**:
  - Order imports consistently: Angular/external packages → `@angular/material` → `core/` & `shared/` → relative feature imports.
  - Use `import type` for type-only imports where supported.
- **Comments**:
  - Keep code self-documenting. Add concise JSDoc only for public service methods or non-obvious logic/workarounds.

## 2. Angular Component Rules
- **Architecture**:
  - Follow the project's existing pattern: standalone components for reusable/new UI components, and `NgModule`s when grouping features where established.
  - Keep components focused on presentation and user interaction; delegate business logic, state mutations, and data access to injectable services.
- **File Separation**:
  - Use separate files for each component: `.component.ts`, `.component.html`, `.component.scss`, and `.component.spec.ts`.
  - Do not inline `template` or `styles` in `.component.ts`.
- **Naming & Selectors**:
  - File names in `kebab-case` (e.g., `prompt-editor.component.ts`).
  - Class names in `PascalCase` with appropriate suffixes (`Component`, `Service`, `Pipe`, `Directive`, `Module`).
  - Selectors in `kebab-case` with the project prefix (e.g., `app-prompt-editor`).
- **Inputs, Outputs & Lifecycle**:
  - Explicitly type all `@Input()` and `@Output()` properties (e.g., `@Output() saved = new EventEmitter<Prompt>()`).
  - Avoid heavy logic in constructors; use `ngOnInit` for initialization.
  - Use `override` when overriding lifecycle hooks if required by `tsconfig.json`.
  - Always clean up manual subscriptions, event listeners, or timers in `ngOnDestroy` (or use `takeUntilDestroyed()` when RxJS is used).

## 3. Templates (`.html`)
- **Control Flow**:
  - Match the control flow syntax already used in the file you are editing (`@if` / `@for` / `@switch` vs. `*ngIf` / `*ngFor` / `*ngSwitch`).
  - Always include a `track` expression (for `@for`) or `trackBy` function (for `*ngFor`) on rendered lists.
- **Template Cleanliness**:
  - Keep expressions simple; move complex filtering, sorting, or formatting logic into component methods, getters, or pure pipes.
  - Avoid calling expensive functions repeatedly inside templates.
  - Avoid `any` casts (`$any(...)`) unless strictly required by a third-party typing limitation.
- **Accessibility**:
  - Add descriptive `aria-label` attributes to icon-only buttons.
  - Always pair form inputs with `<mat-label>` (or `<label>`) and clear validation messages (`<mat-error>`).
  - Use semantic HTML elements (`<button>`, `<nav>`, `<main>`, `<header>`) instead of clickable `<div>` or `<span>` elements.

## 4. Services & Dependency Injection
- Mark app-wide services with `@Injectable({ providedIn: 'root' })`.
- Keep service methods small, typed, and single-purpose.
- Return shallow copies or immutable snapshots when exposing internal arrays/objects so callers cannot mutate service state accidentally.
- Keep data access abstracted behind service interfaces/methods so mock data can be swapped for `localStorage`, `IndexedDB`, or `HttpClient` later without changing components.
- Use `inject()` or constructor injection consistently with the rest of the file.

## 5. Angular Material Usage
- Import only the specific Material modules needed by a standalone component or feature `NgModule`.
- Prefer standard Material components (`mat-button`, `mat-card`, `mat-form-field`, `mat-dialog`, `mat-snack-bar`, `mat-chip`, etc.) over custom reimplementations.
- Handle dialogs (`MatDialog`) with strongly typed input/result interfaces.

## 6. Forms
- Prefer **Reactive Forms** (`FormBuilder` / `FormGroup` / `FormControl`) with explicit types and validators for non-trivial forms.
- Disable submit actions or show clear `<mat-error>` messages when a form is invalid.
- Never silently swallow validation or submission errors.

## 7. Unit Tests (`.spec.ts`)
- Always create or update a `.spec.ts` file alongside new or modified components and services.
- Use `TestBed.configureTestingModule(...)` properly (adding standalone components to `imports` and non-standalone components to `declarations`).
- Mock injected services cleanly (`vi.fn()` / `jest.fn()`) and reset state in `beforeEach`.
- Test rendering, key user interactions, edge cases, and service error/empty paths rather than internal implementation details.
