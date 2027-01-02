import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TaskDetailPageComponent } from './task-detail-page.component';

describe('TaskDetailPageComponent', () => {
  it('shows a not-found message when the task does not exist', async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TaskDetailPageComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    const fixture = TestBed.createComponent(TaskDetailPageComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Task not found');
  });
});
