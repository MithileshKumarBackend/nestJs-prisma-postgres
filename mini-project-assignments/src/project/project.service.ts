import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, createProjectDto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        ...createProjectDto,
        userId,
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        tasks: true,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.project.findMany({
      where: { userId },
      include: {
        user: { select: { id: true, name: true } },
        tasks: { select: { id: true, title: true, status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number, userId: number) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        tasks: {
          include: {
            comments: { select: { id: true, content: true } },
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    // Check ownership
    if (project.userId !== userId) {
      throw new ForbiddenException('Access denied to this project');
    }

    return project;
  }

  async update(id: number, userId: number, updateProjectDto: UpdateProjectDto) {
    // Check ownership first
    await this.findOne(id, userId);

    return this.prisma.project.update({
      where: { id },
      data: updateProjectDto,
      include: {
        user: { select: { id: true, name: true } },
        tasks: true,
      },
    });
  }

  async remove(id: number, userId: number) {
    // Check ownership first
    await this.findOne(id, userId);

    return this.prisma.project.delete({
      where: { id },
    });
  }
}