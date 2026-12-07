import { IsOptional, IsString } from 'class-validator';
import {ApiPropertyOptional} from "@nestjs/swagger";

export class ListWorkspacesQueryDto {
    @ApiPropertyOptional({ example: 'Engineering' })
    @IsOptional()
    @IsString()
    q?: string;
}