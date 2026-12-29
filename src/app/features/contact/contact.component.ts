import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EmailService } from '../../core/services/email.service';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly emailService = inject(EmailService);
  private readonly portfolioData = inject(PortfolioDataService).data;
  readonly profile = this.portfolioData.profile;
  readonly projects = this.portfolioData.projects;
  readonly education = this.portfolioData.education;
  readonly gmailDraft = this.emailService.createGmailComposeUrl({
    to: this.portfolioData.profile.email ?? '',
    subject: 'Cybersecurity opportunity',
    body: 'Hi Lubabalo,\n\nI would like to discuss a cybersecurity opportunity with you.\n\nBest regards,',
  });
}
