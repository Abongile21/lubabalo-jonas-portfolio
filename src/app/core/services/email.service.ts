import { Injectable } from '@angular/core';

export interface EmailDraft {
  to: string;
  subject: string;
  body: string;
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  createGmailComposeUrl(draft: EmailDraft): string {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: draft.to,
      su: draft.subject,
      body: draft.body,
    });

    return `https://mail.google.com/mail/?${params.toString()}`;
  }
}
