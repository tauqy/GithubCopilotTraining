import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TaskFormPageComponent } from './task-form-page.component';

describe('TaskFormPageComponent', () => {
  it('shows required task fields for a new task', async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormPageComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    const fixture = TestBed.createComponent(TaskFormPageComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('New task');
    expect(fixture.nativeElement.querySelector('[name="taskName"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[name="timeline"]')).toBeTruthy();
  });
});
