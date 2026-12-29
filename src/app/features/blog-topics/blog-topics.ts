import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-blog-topics',
  templateUrl: './blog-topics.html',
  styleUrl: './blog-topics.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogTopicsComponent {
  readonly topics = inject(PortfolioDataService).data.blogTopics;
}
