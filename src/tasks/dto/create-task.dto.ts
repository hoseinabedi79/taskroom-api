import {
    IsDateString,
    IsEnum,
    IsOptional,
    IsString,
    Matches,
    ValidateIf,
} from 'class-validator';
import { TaskStatus } from '../entities/task.entity.js';

export class CreateTaskDto {
    @IsString()
    @Matches(/\S/, { message: 'Title cannot be blank' })
    title: string;

    @IsOptional()
    @IsString()
    description?: string | null;

    @ValidateIf((_dto, value: unknown) => value !== undefined)
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsOptional()
    @IsDateString({ strict: true })
    @Matches(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/,
        { message: 'due_at must include a time and timezone' },
    )
    due_at?: string | null;
}