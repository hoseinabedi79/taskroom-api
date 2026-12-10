import { ApiProperty } from '@nestjs/swagger';
import {
    IsEmail,
    IsString,
    Length,
    Matches,
    MaxLength,
} from 'class-validator';

export class RegisterDto {
    @ApiProperty({ example: 'Ali', maxLength: 120 })
    @IsString()
    @Matches(/\S/, { message: 'Name must not be blank' })
    @MaxLength(120)
    name: string;

    @ApiProperty({ example: 'ali@example.com', format: 'email' })
    @IsEmail()
    email: string;

    @ApiProperty({
        format: 'password',
        minLength: 15,
        maxLength: 128,
        writeOnly: true,
    })
    @IsString()
    @Length(15, 128)
    password: string;
}