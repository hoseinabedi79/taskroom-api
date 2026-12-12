import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class LoginDto {
    @ApiProperty({ example: 'ali@example.com', format: 'email' })
    @IsEmail()
    email: string;

    @ApiProperty({ format: 'password', writeOnly: true, maxLength: 128 })
    @IsString()
    @Length(1, 128)
    password: string;
}