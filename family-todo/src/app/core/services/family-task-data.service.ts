import { Injectable } from '@angular/core';

import { FAMILY_MEMBERS } from '../data/family-members.data';
import type { FamilyTask, FamilyTaskDraft } from '../models/family-task.model';

const TASKS_STORAGE_KEY = 'family-todo.tasks';
const CURRENT_USER_STORAGE_KEY = 'family-todo.current-user';

function isFamilyTask(value: unknown): value is FamilyTask {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const task = value as Record<string, unknown>;
  return typeof task['id'] === 'string'
    && typeof task['ownerId'] === 'string'
    && typeof task['taskName'] === 'string'
    && typeof task['postedAt'] === 'string'
    && typeof task['timeline'] === 'string'
    && typeof task['reminderAt'] === 'string'
    && typeof task['description'] === 'string';
}

@Injectable({ providedIn: 'root' })
export class FamilyTaskDataService {
  /** Returns a copy of every saved task, newest first. */
  public getAll(): FamilyTask[] {
    return this.readTasks().sort((first, second) =>
      second.postedAt.localeCompare(first.postedAt)
    );
  }

  /** Returns a copy of a task when it exists. */
  public getById(id: string): FamilyTask | undefined {
    const task = this.readTasks().find((item) => item.id === id);
    return task ? { ...task } : undefined;
  }

  /** Returns the current family's tasks for a chosen member. */
  public getByOwnerId(ownerId: string): FamilyTask[] {
    return this.getAll().filter((task) => task.ownerId === ownerId);
  }

  /** Saves a new task and assigns its creation date. */
  public create(draft: FamilyTaskDraft): FamilyTask {
    const task: FamilyTask = {
      ...draft,
      id: this.createId(),
      postedAt: new Date().toISOString()
    };
    this.writeTasks([...this.readTasks(), task]);
    return { ...task };
  }

  /** Updates an existing task without changing its original posted date. */
  public update(id: string, changes: FamilyTaskDraft): FamilyTask | undefined {
    const tasks = this.readTasks();
    const taskIndex = tasks.findIndex((task) => task.id === id);
    if (taskIndex === -1) {
      return undefined;
    }

    const updatedTask: FamilyTask = { ...tasks[taskIndex], ...changes };
    tasks[taskIndex] = updatedTask;
    this.writeTasks(tasks);
    return { ...updatedTask };
  }

  /** Deletes one task and reports whether it existed. */
  public delete(id: string): boolean {
    const tasks = this.readTasks();
    const remainingTasks = tasks.filter((task) => task.id !== id);
    if (remainingTasks.length === tasks.length) {
      return false;
    }

    this.writeTasks(remainingTasks);
    return true;
  }

  public getCurrentUserId(): string {
    const savedId = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    return FAMILY_MEMBERS.find((member) => member.id === savedId)?.id ?? FAMILY_MEMBERS[0].id;
  }

  public setCurrentUserId(userId: string): void {
    if (!FAMILY_MEMBERS.some((member) => member.id === userId)) {
      throw new Error(`Unknown family member: ${userId}`);
    }
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, userId);
  }

  private readTasks(): FamilyTask[] {
    const storedTasks = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!storedTasks) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedTasks);
    if (!Array.isArray(parsed) || !parsed.every(isFamilyTask)) {
      throw new Error('Saved family tasks have an invalid format.');
    }
    return parsed.filter(isFamilyTask).map((task) => ({ ...task }));
  }

  private writeTasks(tasks: readonly FamilyTask[]): void {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }

  private createId(): string {
    return globalThis.crypto.randomUUID();
  }
}
