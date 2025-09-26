export class Project {
  id: number;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  userId: number;

  constructor(partial: Partial<Project>) {
    Object.assign(this, partial);
  }
}