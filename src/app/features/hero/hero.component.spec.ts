import { TestBed } from '@angular/core/testing';
import { HeroComponent } from './hero.component';

describe('HeroComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HeroComponent] }).compileComponents();
  });

  it('renders profile content and LinkedIn link', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Lubabalo Jonas');
    expect(element.querySelector('a.linkedin')?.getAttribute('href')).toBe('https://www.linkedin.com/in/lulo-jonas/');
  });
});
