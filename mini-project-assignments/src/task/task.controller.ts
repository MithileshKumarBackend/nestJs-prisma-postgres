import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TaskService } from './task.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: { userId: number; email: string; role: string };
}

@ApiTags('tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @ApiOperation({ summary: 'Create a task for logged-in user' })
  @ApiResponse({ status: 201, description: 'Task created successfully' })
  async create(@Body() createTaskDto: CreateTaskDto, @Req() req: RequestWithUser) {
    return this.taskService.create(req.user.userId, createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'List all tasks for logged-in user' })
  @ApiResponse({ status: 200, description: 'List of tasks' })
  async findAll(@Req() req: RequestWithUser) {
    return this.taskService.findAll(req.user.userId, req.user.role === 'ADMIN');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a task by ID' })
  @ApiResponse({ status: 200, description: 'Task details' })
  async findOne(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.taskService.findOne(+id, req.user.userId, req.user.role === 'ADMIN');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update task' })
  @ApiResponse({ status: 200, description: 'Task updated successfully' })
  async update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto, @Req() req: RequestWithUser) {
    return this.taskService.update(+id, req.user.userId, updateTaskDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete task' })
  @ApiResponse({ status: 200, description: 'Task deleted successfully' })
  async remove(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.taskService.remove(+id, req.user.userId);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'List all comments for a task' })
  @ApiResponse({ status: 200, description: 'List of comments' })
  async findTaskComments(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.taskService.findTaskComments(+id, req.user.userId, req.user.role === 'ADMIN');
  }
}