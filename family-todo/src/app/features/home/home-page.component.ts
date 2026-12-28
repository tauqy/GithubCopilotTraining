import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { FAMILY_MEMBERS } from '../../core/data/family-members.data';
import type { FamilyTask } from '../../core/models/family-task.model';
import { FamilyTaskDataService } from '../../core/services/family-task-data.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  public readonly familyMembers = FAMILY_MEMBERS;
  public tasks: FamilyTask[] = [];

  public constructor(private readonly taskData: FamilyTaskDataService) {
    this.refreshTasks();
  }

  public getMemberName(ownerId: string): string {
    return this.familyMembers.find((member) => member.id === ownerId)?.name ?? 'Family member';
  }

  public refreshTasks(): void {
    this.tasks = this.taskData.getAll();
  }
}
