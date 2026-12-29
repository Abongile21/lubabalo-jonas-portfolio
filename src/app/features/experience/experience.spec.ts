import { TestBed } from '@angular/core/testing';
import { ExperienceComponent } from './experience';

describe('ExperienceComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ExperienceComponent] }).compileComponents();
  });

  it('renders experience and simulations', () => {
    const fixture = TestBed.createComponent(ExperienceComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Technical Support Analyst');
    expect(element.textContent).toContain('Mastercard Cybersecurity');
  });
});
