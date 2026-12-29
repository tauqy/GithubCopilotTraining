# Accessibility Snippets — Quick Reference

## 1. Icon-Only Button with Disambiguated Label
```html
<button
  mat-icon-button
  type="button"
  [attr.aria-label]="copied ? 'Copied prompt: ' + prompt.title : 'Copy prompt: ' + prompt.title"
  (click)="copyPrompt()"
>
  <mat-icon aria-hidden="true">{{ copied ? 'check' : 'content_copy' }}</mat-icon>
</button>
```

## 2. Stateful Toggle Button (`aria-pressed`)
```html
<button
  mat-icon-button
  type="button"
  [attr.aria-pressed]="prompt.isFavorite"
  [attr.aria-label]="prompt.isFavorite ? 'Remove ' + prompt.title + ' from favorites' : 'Add ' + prompt.title + ' to favorites'"
  (click)="toggleFavorite()"
>
  <mat-icon aria-hidden="true">{{ prompt.isFavorite ? 'star' : 'star_border' }}</mat-icon>
</button>
```

## 3. External AI Agent Link (`mat-menu-item`)
```html
<a
  mat-menu-item
  [href]="buildAgentUrl(agent)"
  target="_blank"
  rel="noopener noreferrer"
  [attr.aria-label]="'Open prompt ' + prompt.title + ' in ' + agent.name + ' (opens in new tab)'"
  (click)="prepareAgentLaunch(agent)"
>
  <mat-icon aria-hidden="true">open_in_new</mat-icon>
  <span>{{ agent.name }}</span>
</a>
```

## 4. Screen-Reader Live Announcement (`LiveAnnouncer`)
```ts
// Polite: copy, save, update, delete, filter count
void this.liveAnnouncer.announce(`Copied prompt: ${this.prompt.title}`, 'polite');

// Assertive: clipboard errors, failed saves
void this.liveAnnouncer.announce('Failed to copy prompt. Copy manually instead.', 'assertive');
```

## 5. Accessible Result Count / Empty State
```html
<p class="results-status" role="status" aria-live="polite">
  @if (filteredPrompts.length === 0) {
    No prompts match your current search.
  } @else {
    Showing {{ filteredPrompts.length }} prompts.
  }
</p>
```

## 6. Material Form Field with Label, Hint, and Error
```html
<mat-form-field appearance="outline">
  <mat-label>Prompt title</mat-label>
  <input matInput formControlName="title" required autocomplete="off" />
  <mat-hint>Short, searchable name</mat-hint>
  @if (form.controls.title.hasError('required')) {
    <mat-error>Prompt title is required.</mat-error>
  }
</mat-form-field>
```

## 7. Skip-to-Main-Content Link & Landmarks
```html
<a class="skip-link" href="#main-content">Skip to main content</a>

<header role="banner">
  <mat-toolbar>...</mat-toolbar>
</header>

<nav aria-label="Prompt categories">...</nav>

<main id="main-content" tabindex="-1">
  <h1>Prompt Library</h1>
  <!-- content -->
</main>
```

```scss
.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 1000;
  padding: 0.75rem 1rem;
  background-color: var(--mat-sys-primary);
  color: var(--mat-sys-on-primary);

  &:focus-visible {
    left: 0.5rem;
    top: 0.5rem;
  }
}
```

## 8. Screen-Reader-Only Utility Class (`.sr-only`)
```scss
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

## 9. Keyboard Shortcut Guard (Ignore Typing Targets)
```ts
private isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName.toLowerCase();
  return tagName === 'input' || tagName === 'textarea' || target.isContentEditable;
}
```

## 10. Variable Highlight (Not Color-Only)
```scss
.prompt-variable {
  font-family: var(--app-font-mono);
  color: var(--mat-sys-on-secondary-container);
  background-color: var(--mat-sys-secondary-container);
  border: 1px solid var(--mat-sys-outline-variant);
  border-radius: 4px;
  padding: 0 0.25rem;
}
```

## 11. Focus Indicator & Reduced Motion (SCSS)
```scss
:focus-visible {
  outline: 2px solid var(--mat-sys-primary);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## 12. Unit Test Accessibility Assertions (`.spec.ts`)
