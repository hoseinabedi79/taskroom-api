import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

import { ProjectStatus } from '../entities/project.entity.js';
import {ApiPropertyOptional} from "@nestjs/swagger";

export class ListProjectsQueryDto {
    @ApiPropertyOptional({ example: 'Website' })
    @IsOptional()
    @IsString()
    q?: string;

    @ApiPropertyOptional({ enum: ProjectStatus })
    @IsOptional()
    @IsEnum(ProjectStatus)
    status?: ProjectStatus;

    @ApiPropertyOptional({
        type: 'integer',
        minimum: 1,
        maximum: Number.MAX_SAFE_INTEGER,
        default: 1,
    })    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(Number.MAX_SAFE_INTEGER)
    page = 1;

    @ApiPropertyOptional({
        type: 'integer',
        minimum: 1,
        maximum: 50,
        default: 20,
    })    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(50)
    limit = 20;
}