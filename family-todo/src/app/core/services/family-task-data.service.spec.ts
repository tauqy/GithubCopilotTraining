import { TestBed } from '@angular/core/testing';

import { FamilyTaskDataService } from './family-task-data.service';

describe('FamilyTaskDataService', () => {
  let service: FamilyTaskDataService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(FamilyTaskDataService);
  });

  it('creates, updates, and deletes tasks in localStorage', () => {
    const created = service.create({
      ownerId: 'alex',
      taskName: 'Water the plants',
      timeline: 'Tomorrow morning',
      reminderAt: '',
      description: ''
    });

    expect(service.getById(created.id)?.taskName).toBe('Water the plants');
    expect(service.update(created.id, {
      ownerId: 'alex',
      taskName: 'Water the garden',
      timeline: 'Saturday',
      reminderAt: '',
      description: 'Use the watering can'
    })?.taskName).toBe('Water the garden');
    expect(service.getByOwnerId('alex')).toHaveLength(1);
    expect(service.delete(created.id)).toBe(true);
    expect(service.getAll()).toHaveLength(0);
    expect(service.delete(created.id)).toBe(false);
  });

  it('preserves the original posted date when a task is edited', () => {
    const created = service.create({
      ownerId: 'jordan',
      taskName: 'Pick up groceries',
      timeline: 'Today',
      reminderAt: '',
      description: ''
    });

    const updated = service.update(created.id, {
      ownerId: 'jordan',
      taskName: 'Pick up groceries',
      timeline: 'After work',
      reminderAt: '',
      description: ''
    });

    expect(updated?.postedAt).toBe(created.postedAt);
  });

  it('rejects unknown family members as the current user', () => {
    expect(() => service.setCurrentUserId('unknown')).toThrow('Unknown family member');
  });

  it('reports malformed saved task data', () => {
    localStorage.setItem('family-todo.tasks', JSON.stringify([{ id: 'incomplete' }]));

    expect(() => service.getAll()).toThrow('Saved family tasks have an invalid format');
  });
});
