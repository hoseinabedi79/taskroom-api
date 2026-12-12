import {Injectable, UnauthorizedException} from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import type { RegisterDto } from './dto/register.dto.js';
import { argon2id, hash, verify } from 'argon2';
import {MoreThan, Repository} from "typeorm";
import { Session } from './entities/session.entity.js';
import {InjectRepository} from "@nestjs/typeorm";
import {createHash, randomBytes} from "node:crypto";


const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        @InjectRepository(Session)
        private readonly sessionRepository: Repository<Session>,
    ) {}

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

    async verifyCredentials(email: string, password: string) {
        const user = await this.usersService.findForLoginByEmail(email);

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const passwordMatches = await verify(user.passwordHash, password);

        if (!passwordMatches) {
            throw new UnauthorizedException('Invalid email or password');
        }

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        };
    }

    async login(email: string, password: string) {
        const user = await this.verifyCredentials(email, password);

        const sessionToken = randomBytes(32).toString('base64url');
        const tokenHash = createHash('sha256').update(sessionToken).digest('hex');
        const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

        const session = this.sessionRepository.create({
            userId: user.id,
            tokenHash,
            expiresAt,
        });

        await this.sessionRepository.save(session);

        return { user, sessionToken, expiresAt };
    }

    async getCurrentUser(sessionToken?: string) {
        if (!sessionToken) {
            throw new UnauthorizedException('Invalid or expired session');
        }

        const session = await this.sessionRepository.findOne({
            where: {
                tokenHash: this.hashSessionToken(sessionToken),
                expiresAt: MoreThan(new Date()),
            },
            relations: { user: true },
        });

        if (!session) {
            throw new UnauthorizedException('Invalid or expired session');
        }

        const { id, name, email, createdAt } = session.user;

        return { id, name, email, createdAt };
    }

    private hashSessionToken(token: string): string {
        return createHash('sha256').update(token).digest('hex');
    }

    async logout(sessionToken: string): Promise<void> {
        await this.sessionRepository.delete({
            tokenHash: this.hashSessionToken(sessionToken),
        });
    }
}