import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

import { ProjectStatus } from '../entities/project.entity.js';

export class ListProjectsQueryDto {
    @IsOptional()
    @IsString()
    q?: string;

    @IsOptional()
    @IsEnum(ProjectStatus)
    status?: ProjectStatus;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(Number.MAX_SAFE_INTEGER)
    page = 1;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(50)
    limit = 20;
}