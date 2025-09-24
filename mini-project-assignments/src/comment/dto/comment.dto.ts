import { PartialType } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty()
  @IsString()
  content: string;

  @ApiProperty()
  @IsNumber()
  taskId: number;
}

export class UpdateCommentDto extends PartialType(CreateCommentDto) {}