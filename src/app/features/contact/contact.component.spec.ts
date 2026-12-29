import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ContactComponent] }).compileComponents();
  });

  it('renders LinkedIn and TODO placeholders', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a[href="https://www.linkedin.com/in/lulo-jonas/"]')).toBeTruthy();
    expect(element.textContent).toContain('TODO');
  });
});
