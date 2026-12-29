import { TestBed } from '@angular/core/testing';
import { ExperienceComponent } from './experience.component';

describe('ExperienceComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ExperienceComponent] }).compileComponents();
  });

  it('renders experience', () => {
    const fixture = TestBed.createComponent(ExperienceComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Technical Support Analyst');
    expect(element.textContent).not.toContain('Job simulations');
  });
});
