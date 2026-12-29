import { TestBed } from '@angular/core/testing';
import { BlogTopicsComponent } from './blog-topics.component';

describe('BlogTopicsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [BlogTopicsComponent] }).compileComponents();
  });

  it('renders blog topics', () => {
    const fixture = TestBed.createComponent(BlogTopicsComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Vulnerability scanning with Nessus');
  });
});
