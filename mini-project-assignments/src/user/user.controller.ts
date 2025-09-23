import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users (admin only)' })
  async findAll(@Request() req) {
    // Check if user is admin
    const user = await this.userService.findOne(req.user.id);
    if (user.role !== 'ADMIN') {
      throw new Error('Admin access required');
    }
    
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  async findOne(@Param('id') id: string, @Request() req) {
    const userId = parseInt(id);
    
    // Allow if current user or admin
    if (userId !== req.user.id) {
      const currentUser = await this.userService.findOne(req.user.id);
      if (currentUser.role !== 'ADMIN') {
        throw new Error('Access denied');
      }
    }
    
    return this.userService.findOne(userId);
  }

  @Get(':id/tasks')
  @ApiOperation({ summary: 'Get tasks of a user' })
  async findUserTasks(@Param('id') id: string, @Request() req) {
    return this.userService.findUserTasks(parseInt(id), req.user.id);
  }

  @Get(':id/projects')
  @ApiOperation({ summary: 'Get projects of a user' })
  async findUserProjects(@Param('id') id: string, @Request() req) {
    return this.userService.findUserProjects(parseInt(id), req.user.id);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get comments of a user' })
  async findUserComments(@Param('id') id: string, @Request() req) {
    return this.userService.findUserComments(parseInt(id), req.user.id);
  }
}