import { DOCUMENT, inject, Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.loadInitialTheme());

  constructor() {
    this.applyTheme(this.theme());
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.applyTheme(next);
  }

  private loadInitialTheme(): Theme {
    if (typeof localStorage === 'undefined') {
      return 'dark';
    }
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  }

  private applyTheme(theme: Theme): void {
    const root = this.document.documentElement;
    if (root?.dataset) {
      root.dataset['theme'] = theme;
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('portfolio-theme', theme);
    }
  }
}
