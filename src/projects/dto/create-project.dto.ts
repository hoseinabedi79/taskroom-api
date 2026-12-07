import {IsEnum, IsString, Matches, ValidateIf} from 'class-validator';
import {ProjectStatus} from "../entities/project.entity.js";
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export class CreateProjectDto {
    @ApiProperty({ example: 'Website redesign' })
    @IsString()
    @Matches(/\S/, { message: 'Name cannot be blank' })
    name: string;

    @ApiPropertyOptional({ enum: ProjectStatus, example: ProjectStatus.Active })
    @ValidateIf((_dto, value: unknown) => value !== undefined)
    @IsEnum(ProjectStatus)
    status?: ProjectStatus;
}