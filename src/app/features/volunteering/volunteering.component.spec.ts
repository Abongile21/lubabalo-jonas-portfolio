import { TestBed } from '@angular/core/testing';
import { VolunteeringComponent } from './volunteering.component';

describe('VolunteeringComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [VolunteeringComponent] }).compileComponents();
  });

  it('renders volunteer entries', () => {
    const fixture = TestBed.createComponent(VolunteeringComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('ISC2 Cape Town Chapter');
  });
});
