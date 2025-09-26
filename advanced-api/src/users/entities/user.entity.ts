import { Exclude } from 'class-transformer';

export class User {
  id: number;
  email: string;
  name: string;
  
  @Exclude()
  password: string;
  
  role: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}