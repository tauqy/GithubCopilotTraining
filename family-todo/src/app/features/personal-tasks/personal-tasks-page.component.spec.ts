import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PersonalTasksPageComponent } from './personal-tasks-page.component';

describe('PersonalTasksPageComponent', () => {
  it('shows an empty state when the current member has no tasks', async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [PersonalTasksPageComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    const fixture = TestBed.createComponent(PersonalTasksPageComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No personal tasks yet');
  });
});
