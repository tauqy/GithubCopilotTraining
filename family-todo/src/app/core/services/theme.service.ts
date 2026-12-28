import { Injectable } from '@angular/core';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'family-todo.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private mode: ThemeMode;

  public constructor() {
    this.mode = localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    this.applyTheme();
  }

  public isDark(): boolean {
    return this.mode === 'dark';
  }

  public toggle(): boolean {
    this.mode = this.mode === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_STORAGE_KEY, this.mode);
    this.applyTheme();
    return this.isDark();
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark-theme', this.isDark());
  }
}
