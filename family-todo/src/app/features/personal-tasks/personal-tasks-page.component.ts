import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { FamilyTaskDataService } from '../../core/services/family-task-data.service';
import type { FamilyTask } from '../../core/models/family-task.model';

@Component({
  selector: 'app-personal-tasks-page',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './personal-tasks-page.component.html',
  styleUrl: './personal-tasks-page.component.scss'
})
export class PersonalTasksPageComponent {
  public tasks: FamilyTask[] = [];

  public constructor(
    private readonly taskData: FamilyTaskDataService,
    private readonly router: Router
  ) {
    this.refreshTasks();
  }

  public editTask(id: string, event: Event): void {
    event.stopPropagation();
    void this.router.navigate(['/tasks', id, 'edit']);
  }

  public deleteTask(id: string, event: Event): void {
    event.stopPropagation();
    if (window.confirm('Delete this task? This cannot be undone.')) {
      this.taskData.delete(id);
      this.refreshTasks();
    }
  }

  private refreshTasks(): void {
    this.tasks = this.taskData.getByOwnerId(this.taskData.getCurrentUserId());
  }
}
