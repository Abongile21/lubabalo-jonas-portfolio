import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavbarComponent, PortfolioTab } from './features/navbar/navbar';
import { HeroComponent } from './features/hero/hero';
import { AboutComponent } from './features/about/about';
import { SkillsComponent } from './features/skills/skills';
import { ExperienceComponent } from './features/experience/experience';
import { CertificationsComponent } from './features/certifications/certifications';
import { VolunteeringComponent } from './features/volunteering/volunteering';
import { BlogTopicsComponent } from './features/blog-topics/blog-topics';
import { ContactComponent } from './features/contact/contact';
import { FooterComponent } from './features/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    CertificationsComponent,
    VolunteeringComponent,
    BlogTopicsComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  readonly activeTab = signal<PortfolioTab>('home');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.restoreTabFromHash();
      window.addEventListener('hashchange', () => this.restoreTabFromHash());
    }
  }

  selectTab(tab: PortfolioTab): void {
    this.activeTab.set(tab);

    if (isPlatformBrowser(this.platformId)) {
      const url = `${window.location.pathname}${window.location.search}#${tab}`;
      window.history.replaceState(null, '', url);
    }
  }

  private restoreTabFromHash(): void {
    const tab = window.location.hash.slice(1);
    const validTabs: PortfolioTab[] = [
      'home',
      'about',
      'skills',
      'experience',
      'certifications',
      'volunteering',
      'blog',
      'contact',
    ];

    if (validTabs.includes(tab as PortfolioTab)) {
      this.activeTab.set(tab as PortfolioTab);
    }
  }
}
