import { TestBed } from '@angular/core/testing';
import { SkillsComponent } from './skills.component';

describe('SkillsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SkillsComponent] }).compileComponents();
  });

  it('renders skill groups', () => {
    const fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('article').length).toBe(4);
    expect(element.textContent).toContain('Microsoft Sentinel');
  });
});
