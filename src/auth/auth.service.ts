import { Injectable } from '@nestjs/common';
import { argon2id, hash } from 'argon2';
import { UsersService } from '../users/users.service.js';
import type { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}

    async register(dto: RegisterDto) {
        const passwordHash = await hash(dto.password, {
            type: argon2id,
            memoryCost: 19 * 1024,
            timeCost: 2,
            parallelism: 1,
        });

        return this.usersService.create({
            name: dto.name,
            email: dto.email,
            passwordHash,
        });
    }
}