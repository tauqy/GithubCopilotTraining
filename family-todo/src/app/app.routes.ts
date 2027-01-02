import type { Routes } from '@angular/router';

import { HomePageComponent } from './features/home/home-page.component';
import { PersonalTasksPageComponent } from './features/personal-tasks/personal-tasks-page.component';
import { TaskDetailPageComponent } from './features/task-detail/task-detail-page.component';
import { TaskFormPageComponent } from './features/task-form/task-form-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Family ToDo | Home' },
  { path: 'personal', component: PersonalTasksPageComponent, title: 'My tasks | Family ToDo' },
  { path: 'tasks/new', component: TaskFormPageComponent, title: 'Add a task | Family ToDo' },
  { path: 'tasks/:id/edit', component: TaskFormPageComponent, title: 'Edit a task | Family ToDo' },
  { path: 'tasks/:id', component: TaskDetailPageComponent, title: 'Task details | Family ToDo' },
  { path: '**', redirectTo: '' }
];
