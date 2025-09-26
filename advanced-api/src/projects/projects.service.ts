import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service'; 
import { Project } from './entities/project.entity';
import { Pagination } from '../common/utils/pagination.util';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: number, page: number = 1, limit: number = 10) {
    const { skip, take } = Pagination.getPaginationOptions(page, limit);
    
    const [projects, total] = await Promise.all([
      this.prisma.project.findMany({
        where: { userId },
        skip,
        take,
        include: {
          tasks: {
            select: {
              id: true,
              title: true,
              status: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({ where: { userId } }),
    ]);

    return Pagination.buildPaginationResult(projects, total, page, take);
  }

  async findOne(id: number, userId: number) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        tasks: {
          select: {
            id: true,
            title: true,
            status: true,
            dueDate: true,
          },
        },
      },
    });
    
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You can only access your own projects');
    }

    return project;
  }

  async create(createProjectDto: any, userId: number) {
    const project = await this.prisma.project.create({
      data: {
        ...createProjectDto,
        userId,
      },
      include: {
        tasks: true,
      },
    });

    return project;
  }

  async update(id: number, updateData: any, userId: number) {
    await this.findOne(id, userId);

    const project = await this.prisma.project.update({
      where: { id },
      data: updateData,
      include: {
        tasks: {
          select: {
            id: true,
            title: true,
            status: true,
          },
        },
      },
    });

    return project;
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);
    
    await this.prisma.project.delete({
      where: { id },
    });

    return { message: 'Project deleted successfully' };
  }
}