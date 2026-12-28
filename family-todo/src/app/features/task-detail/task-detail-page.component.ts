import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { FAMILY_MEMBERS } from '../../core/data/family-members.data';
import type { FamilyTask } from '../../core/models/family-task.model';
import { FamilyTaskDataService } from '../../core/services/family-task-data.service';

@Component({
  selector: 'app-task-detail-page',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './task-detail-page.component.html',
  styleUrl: './task-detail-page.component.scss'
})
export class TaskDetailPageComponent {
  public readonly task: FamilyTask | undefined;
  public readonly ownerName: string;
  public readonly isOwner: boolean;

  public constructor(
    route: ActivatedRoute,
    private readonly taskData: FamilyTaskDataService,
    private readonly router: Router
  ) {
    const taskId = route.snapshot.paramMap.get('id') ?? '';
    this.task = this.taskData.getById(taskId);
    this.ownerName = FAMILY_MEMBERS.find((member) => member.id === this.task?.ownerId)?.name ?? 'Family member';
    this.isOwner = this.task?.ownerId === this.taskData.getCurrentUserId();
  }

  public deleteTask(): void {
    if (this.task && window.confirm('Delete this task? This cannot be undone.')) {
      this.taskData.delete(this.task.id);
      void this.router.navigateByUrl('/personal');
    }
  }
}
