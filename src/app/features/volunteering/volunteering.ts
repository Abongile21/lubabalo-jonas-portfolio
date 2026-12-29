import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolioData } from '../../data/portfolio.data';

@Component({
  selector: 'app-volunteering',
  templateUrl: './volunteering.html',
  styleUrl: './volunteering.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VolunteeringComponent {
  readonly volunteering = portfolioData.volunteering;
}
