import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Clipboard } from '@angular/cdk/clipboard';
import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

export interface PromptItem {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly isFavorite: boolean;
}

export interface ChatAgentOption {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly supportsUrlPrefill: boolean;
}

/**
 * Accessible reference implementation for a Prompt Card component.
 * Demonstrates WCAG 2.1/2.2 AA patterns:
 * - Disambiguated accessible names for repeated icon-only actions
 * - LiveAnnouncer status messages (polite for success, assertive for errors)
 * - Safe external agent launch with copy-before-open fallback
 * - Timer cleanup in ngOnDestroy
 */
@Component({
  selector: 'app-prompt-card-a11y-example',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSnackBarModule,
  ],
  templateUrl: './prompt-card-a11y.example.html',
  styleUrl: './prompt-card-a11y.example.scss',
})
export class PromptCardA11yExampleComponent implements OnDestroy {
  @Input({ required: true }) prompt!: PromptItem;
  @Input({ required: true }) agents: readonly ChatAgentOption[] = [];

  @Output() readonly favoriteToggled = new EventEmitter<string>();

  copied = false;
  private resetCopiedTimerId: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly clipboard: Clipboard,
    private readonly liveAnnouncer: LiveAnnouncer,
    private readonly snackBar: MatSnackBar
  ) {}

  ngOnDestroy(): void {
    this.clearResetTimer();
  }

  get copyButtonAriaLabel(): string {
    return this.copied
      ? `Copied prompt: ${this.prompt.title}`
      : `Copy prompt: ${this.prompt.title}`;
  }

  get favoriteButtonAriaLabel(): string {
    return this.prompt.isFavorite
      ? `Remove ${this.prompt.title} from favorites`
      : `Add ${this.prompt.title} to favorites`;
  }

  getAgentAriaLabel(agentName: string): string {
    return `Open prompt ${this.prompt.title} in ${agentName} (opens in new tab)`;
  }

  copyPrompt(): void {
    const success = this.clipboard.copy(this.prompt.content);

    if (!success) {
      const errorMessage = `Failed to copy prompt: ${this.prompt.title}. Copy manually instead.`;
      void this.liveAnnouncer.announce(errorMessage, 'assertive');
      this.snackBar.open(errorMessage, 'Dismiss', { duration: 5000 });
      return;
    }

    this.copied = true;
    this.scheduleCopiedReset();

    const successMessage = `Copied prompt: ${this.prompt.title}`;
    void this.liveAnnouncer.announce(successMessage, 'polite');
    this.snackBar.open(successMessage, 'Dismiss', { duration: 3000 });
  }

  toggleFavorite(): void {
    this.favoriteToggled.emit(this.prompt.id);
    const message = this.prompt.isFavorite
      ? `Removed ${this.prompt.title} from favorites`
      : `Added ${this.prompt.title} to favorites`;
    void this.liveAnnouncer.announce(message, 'polite');
  }

  /**
   * Copies the prompt before opening agents that do not support URL pre-filling,
   * and announces the action so screen-reader users know it is ready to paste.
   */
  prepareAgentLaunch(agent: ChatAgentOption): void {
    if (agent.supportsUrlPrefill) {
      return;
    }

    const copied = this.clipboard.copy(this.prompt.content);
    if (copied) {
      const message = `Copied prompt for ${agent.name}. Opening in a new tab; paste to use.`;
      void this.liveAnnouncer.announce(message, 'polite');
      this.snackBar.open(message, 'Dismiss', { duration: 4000 });
      return;
    }

    const errorMessage = `Could not copy prompt before opening ${agent.name}.`;
    void this.liveAnnouncer.announce(errorMessage, 'assertive');
    this.snackBar.open(errorMessage, 'Dismiss', { duration: 5000 });
  }

  buildAgentUrl(agent: ChatAgentOption): string {
    if (!agent.supportsUrlPrefill) {
      return agent.url;
    }

    const separator = agent.url.includes('?') ? '&' : '?';
    return `${agent.url}${separator}q=${encodeURIComponent(this.prompt.content)}`;
  }

  private scheduleCopiedReset(): void {
    this.clearResetTimer();
    this.resetCopiedTimerId = setTimeout(() => {
      this.copied = false;
      this.resetCopiedTimerId = null;
    }, 2000);
  }

  private clearResetTimer(): void {
    if (this.resetCopiedTimerId !== null) {
      clearTimeout(this.resetCopiedTimerId);
      this.resetCopiedTimerId = null;
    }
  }
}