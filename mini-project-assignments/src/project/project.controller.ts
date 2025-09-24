import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProjectService } from './project.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: { userId: number; email: string; role: string };
}

@ApiTags('projects')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post()
  @ApiOperation({ summary: 'Create a project' })
  @ApiResponse({ status: 201, description: 'Project created successfully' })
  async create(@Body() createProjectDto: CreateProjectDto, @Req() req: RequestWithUser) {
    return this.projectService.create(req.user.userId, createProjectDto);
  }

  @Get()
  @ApiOperation({ summary: 'List all projects for logged-in user' })
  @ApiResponse({ status: 200, description: 'List of projects' })
  async findAll(@Req() req: RequestWithUser) {
    return this.projectService.findAll(req.user.userId, req.user.role === 'ADMIN');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get project details' })
  @ApiResponse({ status: 200, description: 'Project details' })
  async findOne(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.projectService.findOne(+id, req.user.userId, req.user.role === 'ADMIN');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update project' })
  @ApiResponse({ status: 200, description: 'Project updated successfully' })
  async update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto, @Req() req: RequestWithUser) {
    return this.projectService.update(+id, req.user.userId, updateProjectDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete project' })
  @ApiResponse({ status: 200, description: 'Project deleted successfully' })
  async remove(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.projectService.remove(+id, req.user.userId);
  }
}