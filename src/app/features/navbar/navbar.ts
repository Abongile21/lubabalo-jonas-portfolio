import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

export type PortfolioTab =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'certifications'
  | 'volunteering'
  | 'blog'
  | 'contact';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);
  readonly menuOpen = signal(false);
  readonly activeTab = input<PortfolioTab>('home');
  readonly tabChange = output<PortfolioTab>();

  readonly tabs: { id: PortfolioTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Credentials' },
    { id: 'volunteering', label: 'Community' },
    { id: 'blog', label: 'Writing' },
    { id: 'contact', label: 'Contact' },
  ];

  selectTab(tab: PortfolioTab): void {
    this.tabChange.emit(tab);
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
