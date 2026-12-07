import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { TaskStatus } from '../entities/task.entity.js';
import {ApiPropertyOptional} from "@nestjs/swagger";

const MAX_LIMIT = 50;
const MAX_PAGE = Math.floor(Number.MAX_SAFE_INTEGER / MAX_LIMIT) + 1;

export class ListTasksQueryDto {
    @ApiPropertyOptional({ example: 'login' })
    @IsOptional()
    @IsString()
    q?: string;

    @ApiPropertyOptional({ enum: TaskStatus })
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @ApiPropertyOptional({
        type: 'integer',
        minimum: 1,
        maximum: MAX_PAGE,
        default: 1,
    })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(MAX_PAGE)
    page = 1;

    @ApiPropertyOptional({
        type: 'integer',
        minimum: 1,
        maximum: MAX_LIMIT,
        default: 20,
    })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(MAX_LIMIT)
    limit = 20;
}