import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findUserTasks(userId: number, requestingUserId: number, isAdmin: boolean) {
    if (!isAdmin && userId !== requestingUserId) {
      throw new ForbiddenException('Access denied');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { tasks: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.tasks;
  }

  async findUserProjects(userId: number, requestingUserId: number, isAdmin: boolean) {
    if (!isAdmin && userId !== requestingUserId) {
      throw new ForbiddenException('Access denied');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { projects: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.projects;
  }

  async findUserComments(userId: number, requestingUserId: number, isAdmin: boolean) {
    if (!isAdmin && userId !== requestingUserId) {
      throw new ForbiddenException('Access denied');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { comments: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.comments;
  }
}