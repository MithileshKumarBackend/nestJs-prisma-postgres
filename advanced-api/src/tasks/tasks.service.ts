import { Injectable, NotFoundException, ForbiddenException, Inject } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Task } from 'src/users/entities/task.entity'; 
import { Pagination } from '../common/utils/pagination.util';
import { FilterBuilder } from '../common/utils/filter.util';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: number, page: number = 1, limit: number = 10, filters: any = {}) {
    const { skip, take } = Pagination.getPaginationOptions(page, limit);
    const taskFilters = FilterBuilder.buildTaskFilters(filters);
    const where = FilterBuilder.buildPrismaWhereClause(taskFilters);
    
    where.userId = userId;

    const [tasks, total] = await Promise.all([
      this.prisma.task.findMany({
        where,
        skip,
        take,
        include: {
          project: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.task.count({ where }),
    ]);

    return Pagination.buildPaginationResult(tasks, total, page, take);
  }

  async findOne(id: number, userId: number) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        project: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('You can only access your own tasks');
    }

    return task;
  }

  async create(createTaskDto: any, userId: number) {
    if (createTaskDto.projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: createTaskDto.projectId },
      });
      
      if (!project || project.userId !== userId) {
        throw new ForbiddenException('Project not found or access denied');
      }
    }

    const task = await this.prisma.task.create({
      data: {
        ...createTaskDto,
        userId,
      },
      include: {
        project: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return task;
  }

  async update(id: number, updateData: any, userId: number) {
    await this.findOne(id, userId);

    if (updateData.projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: updateData.projectId },
      });
      
      if (!project || project.userId !== userId) {
        throw new ForbiddenException('Project not found or access denied');
      }
    }

    const task = await this.prisma.task.update({
      where: { id },
      data: updateData,
      include: {
        project: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return task;
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);
    
    await this.prisma.task.delete({
      where: { id },
    });

    return { message: 'Task deleted successfully' };
  }
}