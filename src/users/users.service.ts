import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  getPgErrorDetails,
  PG_UNIQUE_VIOLATION,
} from '../common/database-errors.js';
import { USER_EMAIL_UNIQUE_CONSTRAINT, User } from './entities/user.entity.js';

type CreateUserInput = Pick<User, 'name' | 'email' | 'passwordHash'>;

@Injectable()
export class UsersService {
  constructor(
      @InjectRepository(User)
      private readonly userRepository: Repository<User>,
  ) {}

  async create(input: CreateUserInput) {
    const user = this.userRepository.create({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      passwordHash: input.passwordHash,
    });

    try {
      const savedUser = await this.userRepository.save(user);

      return {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        createdAt: savedUser.createdAt,
      };
    } catch (error) {
      const pgError = getPgErrorDetails(error);

      if (
          pgError?.code === PG_UNIQUE_VIOLATION &&
          pgError.constraint === USER_EMAIL_UNIQUE_CONSTRAINT
      ) {
        throw new ConflictException('Email is already registered');
      }

      throw error;
    }
  }

  findForLoginByEmail(email: string): Promise<User | null> {
    const normalizedEmail = email.trim().toLowerCase();

    return this.userRepository
        .createQueryBuilder('user')
        .addSelect('user.passwordHash')
        .where('user.email = :email', { email: normalizedEmail })
        .getOne();
  }
}