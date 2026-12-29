import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolioData } from '../../data/portfolio.data';

@Component({
  selector: 'app-blog-topics',
  templateUrl: './blog-topics.html',
  styleUrl: './blog-topics.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogTopicsComponent {
  readonly topics = portfolioData.blogTopics;
}
