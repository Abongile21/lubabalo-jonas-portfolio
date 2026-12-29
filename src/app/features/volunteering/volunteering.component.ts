import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-volunteering',
  templateUrl: './volunteering.component.html',
  styleUrl: './volunteering.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VolunteeringComponent {
  readonly volunteering = inject(PortfolioDataService).data.volunteering;
}
