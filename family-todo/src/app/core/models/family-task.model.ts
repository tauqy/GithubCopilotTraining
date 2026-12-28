export interface FamilyTask {
  readonly id: string;
  readonly ownerId: string;
  readonly taskName: string;
  readonly postedAt: string;
  readonly timeline: string;
  readonly reminderAt: string;
  readonly description: string;
}

export type FamilyTaskDraft = Omit<FamilyTask, 'id' | 'postedAt'>;
