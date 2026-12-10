import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  getPgErrorDetails,
  PG_UNIQUE_VIOLATION,
} from '../common/database-errors.js';
import type { UpdateUserDto } from './dto/update-user.dto.js';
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

  findAll() {
    return 'This action returns all users';
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, _updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}