import { TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FooterComponent] }).compileComponents();
  });

  it('renders identity and LinkedIn', () => {
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Lubabalo Jonas');
    expect(element.querySelector('a')?.getAttribute('href')).toBe('https://www.linkedin.com/in/lulo-jonas/');
  });
});
