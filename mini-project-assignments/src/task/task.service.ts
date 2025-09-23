import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, createTaskDto: CreateTaskDto) {
    // Check if project exists and belongs to user
    if (createTaskDto.projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: createTaskDto.projectId },
      });

      if (!project) {
        throw new NotFoundException('Project not found');
      }

      if (project.userId !== userId) {
        throw new ForbiddenException('Access denied to this project');
      }
    }

    return this.prisma.task.create({
      data: {
        ...createTaskDto,
        userId,
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } },
        comments: {
          include: {
            user: { select: { id: true, name: true } },
          },
        },
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.task.findMany({
      where: { userId },
      include: {
        user: { select: { id: true, name: true } },
        project: { select: { id: true, name: true } },
        comments: { select: { id: true, content: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number, userId: number) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } },
        comments: {
          include: {
            user: { select: { id: true, name: true } },
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('Access denied to this task');
    }

    return task;
  }

  async update(id: number, userId: number, updateTaskDto: UpdateTaskDto) {
    // Check ownership first
    await this.findOne(id, userId);

    // Check project ownership if updating projectId
    if (updateTaskDto.projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: updateTaskDto.projectId },
      });

      if (!project) {
        throw new NotFoundException('Project not found');
      }

      if (project.userId !== userId) {
        throw new ForbiddenException('Access denied to this project');
      }
    }

    return this.prisma.task.update({
      where: { id },
      data: updateTaskDto,
      include: {
        user: { select: { id: true, name: true } },
        project: { select: { id: true, name: true } },
        comments: true,
      },
    });
  }

  async remove(id: number, userId: number) {
    // Check ownership first
    await this.findOne(id, userId);

    return this.prisma.task.delete({
      where: { id },
    });
  }

  async findTaskComments(taskId: number, userId: number) {
    // Check task ownership
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('Access denied to this task');
    }

    return this.prisma.comment.findMany({
      where: { taskId },
      include: {
        user: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}