import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NavbarComponent } from './features/navbar/navbar.component';
import { HeroComponent } from './features/hero/hero.component';
import { AboutComponent } from './features/about/about.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { CertificationsComponent } from './features/certifications/certifications.component';
import { VolunteeringComponent } from './features/volunteering/volunteering.component';
import { BlogTopicsComponent } from './features/blog-topics/blog-topics.component';
import { ContactComponent } from './features/contact/contact.component';
import { FooterComponent } from './features/footer/footer.component';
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
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly navigation = inject(PortfolioNavigationService);
  readonly activeTab = this.navigation.activeTab;

  selectTab(tab: PortfolioTab): void {
    this.navigation.selectTab(tab);
  }
}
