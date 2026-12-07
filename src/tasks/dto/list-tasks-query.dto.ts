import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { TaskStatus } from '../entities/task.entity.js';

const MAX_LIMIT = 50;

export class ListTasksQueryDto {
    @IsOptional()
    @IsString()
    q?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(Math.floor(Number.MAX_SAFE_INTEGER / MAX_LIMIT) + 1)
    page = 1;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(MAX_LIMIT)
    limit = 20;
}