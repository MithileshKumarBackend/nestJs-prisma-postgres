import { Controller, Post, Body, Param, Delete, Patch, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CommentService } from './comment.service';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: { userId: number; email: string; role: string };
}

@ApiTags('comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  @ApiOperation({ summary: 'Add a comment to a task' })
  @ApiResponse({ status: 201, description: 'Comment created successfully' })
  async create(@Body() createCommentDto: CreateCommentDto, @Req() req: RequestWithUser) {
    return this.commentService.create(req.user.userId, createCommentDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a comment (author only)' })
  @ApiResponse({ status: 200, description: 'Comment updated successfully' })
  async update(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto, @Req() req: RequestWithUser) {
    return this.commentService.update(+id, req.user.userId, updateCommentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a comment (author or admin)' })
  @ApiResponse({ status: 200, description: 'Comment deleted successfully' })
  async remove(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.commentService.remove(+id, req.user.userId, req.user.role === 'ADMIN');
  }
}