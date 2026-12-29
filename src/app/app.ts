import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NavbarComponent } from './features/navbar/navbar';
import { HeroComponent } from './features/hero/hero';
import { AboutComponent } from './features/about/about';
import { SkillsComponent } from './features/skills/skills';
import { ExperienceComponent } from './features/experience/experience';
import { CertificationsComponent } from './features/certifications/certifications';
import { VolunteeringComponent } from './features/volunteering/volunteering';
import { BlogTopicsComponent } from './features/blog-topics/blog-topics';
import { ContactComponent } from './features/contact/contact';
import { FooterComponent } from './features/footer/footer';
import { PortfolioNavigationService, PortfolioTab } from './core/services/portfolio-navigation.service';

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
  private readonly navigation = inject(PortfolioNavigationService);
  readonly activeTab = this.navigation.activeTab;

  selectTab(tab: PortfolioTab): void {
    this.navigation.selectTab(tab);
  }
}
