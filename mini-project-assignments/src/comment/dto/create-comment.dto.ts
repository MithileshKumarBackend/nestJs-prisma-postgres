import { IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: 'This task needs more details' })
  @IsString()
  content: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  taskId: number;
}