import { Controller, Get, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserService } from './user.service';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: { userId: number; email: string; role: string };
}

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'List all users (admin only)' })
  @ApiResponse({ status: 200, description: 'List of users' })
  async findAll(@Req() req: RequestWithUser) {
    if (req.user.role !== 'ADMIN') {
      throw new Error('Access denied');
    }
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one user' })
  @ApiResponse({ status: 200, description: 'User details' })
  async findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Get(':id/tasks')
  @ApiOperation({ summary: 'Get tasks of a user' })
  @ApiResponse({ status: 200, description: 'User tasks' })
  async findUserTasks(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.userService.findUserTasks(+id, req.user.userId, req.user.role === 'ADMIN');
  }

  @Get(':id/projects')
  @ApiOperation({ summary: 'Get projects created by user' })
  @ApiResponse({ status: 200, description: 'User projects' })
  async findUserProjects(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.userService.findUserProjects(+id, req.user.userId, req.user.role === 'ADMIN');
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get comments by user' })
  @ApiResponse({ status: 200, description: 'User comments' })
  async findUserComments(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.userService.findUserComments(+id, req.user.userId, req.user.role === 'ADMIN');
  }
}