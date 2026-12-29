import { TestBed } from '@angular/core/testing';
import { CertificationsComponent } from './certifications.component';

describe('CertificationsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CertificationsComponent] }).compileComponents();
  });

  it('renders credential names and verify hrefs', () => {
    const fixture = TestBed.createComponent(CertificationsComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Microsoft SC-200');
    expect(element.querySelector('a')?.getAttribute('href')).toContain('https://learn.microsoft.com/');
  });
});
