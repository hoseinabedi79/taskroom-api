import {IsEnum, IsString, Matches, ValidateIf} from 'class-validator';
import {ProjectStatus} from "../entities/project.entity.js";

export class CreateProjectDto {
    @IsString()
    @Matches(/\S/, { message: 'Name cannot be blank' })
    name: string;

    @ValidateIf((_dto, value: unknown) => value !== undefined)
    @IsEnum(ProjectStatus)
    status?: ProjectStatus;
}