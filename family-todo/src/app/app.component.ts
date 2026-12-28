import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { FAMILY_MEMBERS } from './core/data/family-members.data';
import { FamilyTaskDataService } from './core/services/family-task-data.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  public readonly familyMembers = FAMILY_MEMBERS;
  public currentUserId: string;
  public darkTheme: boolean;

  public constructor(
    private readonly taskData: FamilyTaskDataService,
    private readonly themeService: ThemeService,
    private readonly router: Router
  ) {
    this.currentUserId = this.taskData.getCurrentUserId();
    this.darkTheme = this.themeService.isDark();
  }

  public changeUser(userId: string): void {
    this.taskData.setCurrentUserId(userId);
    void this.router.navigateByUrl('/');
  }

  public toggleTheme(): void {
    this.darkTheme = this.themeService.toggle();
  }
}
