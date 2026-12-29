import { isPlatformBrowser } from '@angular/common';
import { DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export type PortfolioTab =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'certifications'
  | 'volunteering'
  | 'blog'
  | 'contact';

const portfolioTabs: readonly PortfolioTab[] = [
  'home',
  'about',
  'skills',
  'experience',
  'certifications',
  'volunteering',
  'blog',
  'contact',
];

@Injectable({ providedIn: 'root' })
export class PortfolioNavigationService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly activeTab = signal<PortfolioTab>('home');

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const restore = () => this.restoreFromHash();
    restore();
    window.addEventListener('hashchange', restore);

    this.destroyRef.onDestroy(() => window.removeEventListener('hashchange', restore));
  }

  selectTab(tab: PortfolioTab): void {
    this.activeTab.set(tab);

    if (isPlatformBrowser(this.platformId)) {
      const url = `${window.location.pathname}${window.location.search}#${tab}`;
      window.history.replaceState(null, '', url);
    }
  }

  private restoreFromHash(): void {
    const hash = window.location.hash.slice(1) as PortfolioTab;
    if (portfolioTabs.includes(hash)) {
      this.activeTab.set(hash);
    }
  }
}
