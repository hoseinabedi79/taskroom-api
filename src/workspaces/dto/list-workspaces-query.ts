import { IsOptional, IsString } from 'class-validator';

export class ListWorkspacesQueryDto {
    @IsOptional()
    @IsString()
    q?: string;
}