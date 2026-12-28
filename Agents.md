# AGENTS.md — Personal AI Agent Prompt Saver

## Project Overview
A web application for saving, organizing, searching, copying, and launching reusable prompts directly into specific AI chat agents (e.g., ChatGPT, Claude, Gemini, GitHub Copilot, Perplexity).

- **Tech Stack**: Vite + Angular + Angular Material (Material 3) + TypeScript + SCSS
- **Persistence**: In-memory mock data abstracted behind a service (designed for future swap to `localStorage`, `IndexedDB`, or a REST API)
- **Theme**: Light & Dark mode toggle powered by Material 3 CSS variables (`--mat-sys-*`)

## Detailed Instruction Files
Read and follow the matching instruction files before editing code:
- **Repository Baseline**: `.github/copilot-instructions.md`
- **Angular & TypeScript (`*.ts`, `*.html`)**: `.github/instructions/angular-typescript.instructions.md`
- **Styling & Theming (`*.scss`, `*.css`, `*.html`)**: `.github/instructions/styling.instructions.md`
- **Design & UX**: `.github/instructions/design.instructions.md`

## Repository Structure
```text
src/
├── styles/
│   ├── _theme.scss           # Angular Material 3 light/dark theme & overrides
│   ├── _variables.scss       # App-level spacing, radius, and breakpoint tokens
│   └── _mixins.scss          # Reusable responsive and layout mixins
├── styles.scss               # Global styles entry point
└── app/
    ├── core/                 # Singleton services, theme service, models, mock data
    │   ├── models/           # Domain interfaces (no `I` prefix)
    │   └── services/         # Prompt storage, theme, and agent launcher services
    ├── shared/               # Reusable standalone UI components, pipes, directives
    └── features/             # Feature areas grouped in NgModules
        ├── prompts/          # Prompt list, detail/editor, copy & open-in-agent flows
        └── tags/             # Tag/category management
```

## Key Architectural Rules
- **Mixed Angular Architecture**: Use standalone components (`standalone: true`) for reusable/UI components; use `NgModule`s for feature grouping under `src/app/features/`.
- **Separate Component Files**: Every component must have separate `.component.ts`, `.component.html`, `.component.scss`, and `.component.spec.ts` files. Do not inline templates or styles.
- **State Management**: Keep state simple with component properties + injectable services using plain arrays/objects. Do **not** introduce NgRx, SignalStore, Signals, or complex RxJS stores unless explicitly requested.
- **Template Control Flow**: Match whatever syntax already exists in the file (`@if`/`@for`/`@switch` or `*ngIf`/`*ngFor`/`*ngSwitch`). Always include `track` / `trackBy` on lists.
- **Data Abstraction**: Keep CRUD and search behind service methods returning shallow copies so storage can be replaced later without modifying components.
- **Strict TypeScript**: No `any`. Explicit return types on public methods and exported functions. Concise JSDoc only for non-obvious logic or public service APIs.

## Styling & Design Guardrails
- Use **SCSS** + **Material 3 CSS variables (`--mat-sys-*`)** for all colors so Light and Dark modes stay in sync. Never hardcode hex/RGB colors in component stylesheets.
- Avoid `::ng-deep` and `!important`; use official Material 3 override mixins, CSS custom properties, or `panelClass`.
- **No emojis** anywhere in UI copy, icons, buttons, tags, empty states, snackbars, or mock data. Use `<mat-icon>` or clean monochrome SVG marks.
- **No purple, violet, or indigo gradients** anywhere in the UI. Keep surfaces neutral and crisp with a single restrained accent color.
- Keep **Copy** as a direct 1-click action on every prompt card/row, paired with a clean **Open in Agent** menu/action (auto-copying before opening if the target agent lacks URL pre-fill support).

## Commands
Update these to match your `package.json` scripts:
- Dev server: `npm run dev`
- Production build: `npm run build`
- Unit tests: `npm run test`
- Lint: `npm run lint`

## Testing & Verification
- **Always generate or update `.spec.ts` unit tests** alongside new or modified components and services (Vitest / Jest style).
- Keep tests fast, isolated, and deterministic — reset mock state in `beforeEach`.
- Before finishing any task, run the relevant tests and build checks (or clearly note if a command could not be run).

## Working Boundaries
- Make minimal, focused changes scoped strictly to the requested task. Do not refactor unrelated files.
- Check existing services, models, and `shared/` components before creating new ones.
- Do not install, remove, or upgrade third-party dependencies unless explicitly asked.
- Never hardcode secrets, API keys, or credentials.
- Use `target="_blank" rel="noopener noreferrer"` for all external AI agent links.
