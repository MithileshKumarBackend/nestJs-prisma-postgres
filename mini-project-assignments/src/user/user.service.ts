import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true }
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, role: true, createdAt: true }
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findUserTasks(userId: number, currentUserId: number) {
    // Only allow if current user is admin or viewing own tasks
    if (userId !== currentUserId) {
      const currentUser = await this.prisma.user.findUnique({
        where: { id: currentUserId },
        select: { role: true }
      });
      
      if (currentUser.role !== 'ADMIN') {
        throw new ForbiddenException('Access denied');
      }
    }

    return this.prisma.task.findMany({
      where: { userId },
      include: {
        project: { select: { id: true, name: true } },
        comments: { select: { id: true, content: true } }
      }
    });
  }

  async findUserProjects(userId: number, currentUserId: number) {
    if (userId !== currentUserId) {
      const currentUser = await this.prisma.user.findUnique({
        where: { id: currentUserId },
        select: { role: true }
      });
      
      if (currentUser.role !== 'ADMIN') {
        throw new ForbiddenException('Access denied');
      }
    }

    return this.prisma.project.findMany({
      where: { userId },
      include: {
        tasks: { select: { id: true, title: true, status: true } }
      }
    });
  }

  async findUserComments(userId: number, currentUserId: number) {
    if (userId !== currentUserId) {
      const currentUser = await this.prisma.user.findUnique({
        where: { id: currentUserId },
        select: { role: true }
      });
      
      if (currentUser.role !== 'ADMIN') {
        throw new ForbiddenException('Access denied');
      }
    }

    return this.prisma.comment.findMany({
      where: { userId },
      include: {
        task: { select: { id: true, title: true } },
        user: { select: { id: true, name: true } }
      }
    });
  }
}