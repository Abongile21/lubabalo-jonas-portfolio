import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-blog-topics',
  templateUrl: './blog-topics.component.html',
  styleUrl: './blog-topics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogTopicsComponent {
  readonly topics = inject(PortfolioDataService).data.blogTopics;
}
