import {BadRequestException, ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {ILike, Repository} from 'typeorm';
import type { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import type { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';
import {Workspace, WORKSPACE_NAME_UNIQUE_CONSTRAINT} from './entities/workspace.entity.js';
import {getPgErrorDetails, PG_UNIQUE_VIOLATION} from "../common/database-errors.js";

@Injectable()
export class WorkspacesService {
  constructor(
      @InjectRepository(Workspace)
      private readonly workspaces: Repository<Workspace>,
  ) {}

  async create(dto: CreateWorkspaceDto): Promise<Workspace> {
    const workspace = this.workspaces.create({
      name: dto.name.trim(),
    });

    try {
      return await this.workspaces.save(workspace);
    } catch (error) {
      const pgError = getPgErrorDetails(error);

      if (
          pgError?.code === PG_UNIQUE_VIOLATION &&
          pgError.constraint === WORKSPACE_NAME_UNIQUE_CONSTRAINT
      ) {
        throw new ConflictException('Workspace name already exists');
      }
      throw error;
    }
  }

  findAll(q?: string): Promise<Workspace[]> {
    const search = q?.trim();
    const where = search
        ? { name: ILike(`%${search.replace(/[\\%_]/g, (character) => `\\${character}`)}%`) }
        : {};

    return this.workspaces.find({
      where,
      order: { id: 'ASC' },
      take: 20,
    });
  }

  async findOne(id: number): Promise<Workspace> {
    const workspace = await this.workspaces.findOneBy({ id });

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }
    return workspace;
  }


  async update(id: number, dto: UpdateWorkspaceDto): Promise<void> {
    const changes = {
      ...dto,
      name: dto?.name?.trim(),
    };

    if (Object.values(changes).every((value) => value === undefined)) {
      throw new BadRequestException('At least one field must be provided');
    }

    try {
      const { affected } = await this.workspaces.update({ id }, changes);

      if (affected === 0) {
        throw new NotFoundException('Workspace not found');
      }
    } catch (error) {
      const pgError = getPgErrorDetails(error);

      if (
          pgError?.code === PG_UNIQUE_VIOLATION &&
          pgError.constraint === WORKSPACE_NAME_UNIQUE_CONSTRAINT
      ) {
        throw new ConflictException('Workspace name already exists');
      }

      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    const workspace = await this.findOne(id);
    await this.workspaces.remove(workspace);
  }
}