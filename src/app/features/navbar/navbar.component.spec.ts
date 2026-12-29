import { TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NavbarComponent] }).compileComponents();
  });

  it('creates and renders navigation tabs', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).querySelector('[role="tab"]')).toBeTruthy();
  });

  it('opens and closes the mobile menu', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    const button = fixture.nativeElement.querySelector('.menu-toggle') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    const aboutTab = fixture.nativeElement.querySelector('#tab-about') as HTMLButtonElement;
    aboutTab.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('emits the selected tab', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    let selected = '';
    fixture.componentInstance.tabChange.subscribe((tab) => (selected = tab));
    (fixture.nativeElement.querySelector('#tab-skills') as HTMLButtonElement).click();
    expect(selected).toBe('skills');
  });
});
