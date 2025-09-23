import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: { title: string; userId: number }) {
    return this.taskService.createTask(body.title, body.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  getAll() {
    return this.taskService.getAllTasks();
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.taskService.updateTask(+id, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.taskService.deleteTask(+id);
  }
}
