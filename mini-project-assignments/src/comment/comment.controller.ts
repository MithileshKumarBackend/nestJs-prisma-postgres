import { Controller, Post, Body, Param, Patch, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('comments')
export class CommentController {
  constructor(private commentService: CommentService) {}

  @Post()
  @ApiOperation({ summary: 'Add a comment to a task' })
  async create(@Request() req, @Body() createCommentDto: CreateCommentDto) {
    return this.commentService.create(req.user.id, createCommentDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a comment (author only)' })
  async update(@Param('id') id: string, @Request() req, @Body() updateCommentDto: UpdateCommentDto) {
    return this.commentService.update(parseInt(id), req.user.id, updateCommentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a comment (author or admin)' })
  async remove(@Param('id') id: string, @Request() req) {
    return this.commentService.remove(parseInt(id), req.user.id);
  }
}