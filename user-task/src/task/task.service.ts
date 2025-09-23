import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  async createTask(title: string, userId: number) {
    return this.prisma.task.create({ data: { title, userId } });
  }

  async getAllTasks() {
    return this.prisma.task.findMany({ include: { user: true } });
  }

  async updateTask(id: number, data: { title?: string; completed?: boolean }) {
    return this.prisma.task.update({ where: { id }, data });
  }

  async deleteTask(id: number) {
    return this.prisma.task.delete({ where: { id } });
  }
}
