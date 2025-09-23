import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  async create(@Request() req, @Body() createTaskDto: CreateTaskDto) {
    return this.taskService.create(req.user.id, createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks for logged-in user' })
  async findAll(@Request() req) {
    return this.taskService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get task by ID' })
  async findOne(@Param('id') id: string, @Request() req) {
    return this.taskService.findOne(parseInt(id), req.user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update task' })
  async update(@Param('id') id: string, @Request() req, @Body() updateTaskDto: UpdateTaskDto) {
    return this.taskService.update(parseInt(id), req.user.id, updateTaskDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete task' })
  async remove(@Param('id') id: string, @Request() req) {
    return this.taskService.remove(parseInt(id), req.user.id);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get all comments for a task' })
  async findTaskComments(@Param('id') id: string, @Request() req) {
    return this.taskService.findTaskComments(parseInt(id), req.user.id);
  }
}