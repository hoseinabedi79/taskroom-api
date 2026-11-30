import { IsString, Matches } from 'class-validator';

export class CreateProjectDto {
    @IsString()
    @Matches(/\S/, { message: 'Name cannot be blank' })
    name: string;
}