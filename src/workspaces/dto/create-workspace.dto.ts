import {IsString, Matches, MaxLength} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWorkspaceDto {
    @ApiProperty({ example: 'Engineering', maxLength: 120 })
    @IsString()
    @Matches(/\S/, { message: 'Name cannot be blank' })
    @MaxLength(120)
    name: string;
}