import {IsString, Matches, MaxLength} from 'class-validator';

export class CreateWorkspaceDto {
    @IsString()
    @Matches(/\S/, { message: 'Name cannot be blank' })
    @MaxLength(120)
    name: string;
}