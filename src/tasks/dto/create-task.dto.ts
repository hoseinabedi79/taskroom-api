import {
    IsDateString,
    IsEnum,
    IsOptional,
    IsString,
    Matches,
    ValidateIf,
} from 'class-validator';
import { TaskStatus } from '../entities/task.entity.js';
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export class CreateTaskDto {
    @ApiProperty({ example: 'Design the login page' })
    @IsString()
    @Matches(/\S/, { message: 'Title cannot be blank' })
    title: string;

    @ApiPropertyOptional({ type: String, nullable: true, example: 'Include the mobile layout' })
    @IsOptional()
    @IsString()
    description?: string | null;

    @ApiPropertyOptional({ enum: TaskStatus, example: TaskStatus.Todo })
    @ValidateIf((_dto, value: unknown) => value !== undefined)
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true, example: '2027-01-15T10:00:00Z' })
    @IsOptional()
    @IsDateString({ strict: true })
    @Matches(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/,
        { message: 'due_at must include a time and timezone' },
    )
    due_at?: string | null;
}