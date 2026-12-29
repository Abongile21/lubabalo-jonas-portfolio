import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly portfolioData = inject(PortfolioDataService);
  readonly profile = this.portfolioData.data.profile;
  readonly tabChange = output<'contact'>();
}
