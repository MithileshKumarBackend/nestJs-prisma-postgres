export class Task {
  id: number;
  title: string;
  description: string;
  status: string;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
  projectId: number;

  constructor(partial: Partial<Task>) {
    Object.assign(this, partial);
  }
}