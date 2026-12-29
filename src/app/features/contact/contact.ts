import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolioData } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  readonly profile = portfolioData.profile;
  readonly projects = portfolioData.projects;
  readonly education = portfolioData.education;
  readonly emailDraft =
    `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent('Cybersecurity opportunity')}` +
    `&body=${encodeURIComponent(
      'Hi Lubabalo,\n\nI would like to discuss a cybersecurity opportunity with you.\n\nBest regards,'
    )}`;
}
