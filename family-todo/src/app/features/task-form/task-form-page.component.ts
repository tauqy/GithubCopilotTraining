import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { FAMILY_MEMBERS } from '../../core/data/family-members.data';
import type { FamilyTaskDraft } from '../../core/models/family-task.model';
import { FamilyTaskDataService } from '../../core/services/family-task-data.service';

@Component({
  selector: 'app-task-form-page',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './task-form-page.component.html',
  styleUrl: './task-form-page.component.scss'
})
export class TaskFormPageComponent {
  public readonly familyMembers = FAMILY_MEMBERS;
  public readonly taskId: string | null;
  public taskName = '';
  public timeline = '';
  public reminderAt = '';
  public description = '';
  public errorMessage = '';
  public notFound = false;

  public constructor(
    private readonly taskData: FamilyTaskDataService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      const task = this.taskData.getById(this.taskId);
      if (!task || task.ownerId !== this.taskData.getCurrentUserId()) {
        this.notFound = true;
      } else {
        this.taskName = task.taskName;
        this.timeline = task.timeline;
        this.reminderAt = task.reminderAt;
        this.description = task.description;
      }
    }
  }

  public save(): void {
    const taskName = this.taskName.trim();
    const timeline = this.timeline.trim();
    if (!taskName || !timeline) {
      this.errorMessage = 'Enter a task name and timeline to continue.';
      return;
    }

    const draft: FamilyTaskDraft = {
      ownerId: this.taskData.getCurrentUserId(),
      taskName,
      timeline,
      reminderAt: this.reminderAt,
      description: this.description.trim()
    };

    if (this.taskId) {
      const updatedTask = this.taskData.update(this.taskId, draft);
      if (!updatedTask) {
        this.notFound = true;
        return;
      }
      void this.router.navigate(['/tasks', updatedTask.id]);
      return;
    }

    const task = this.taskData.create(draft);
    void this.router.navigate(['/tasks', task.id]);
  }
}
