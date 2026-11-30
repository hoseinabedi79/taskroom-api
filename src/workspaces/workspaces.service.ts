import {ConflictException, Injectable} from '@nestjs/common';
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

  findOne(id: number) {
    return `This action returns a #${id} workspace`;
  }

  update(id: number, _updateWorkspaceDto: UpdateWorkspaceDto) {
    return `This action updates a #${id} workspace`;
  }

  remove(id: number) {
    return `This action removes a #${id} workspace`;
  }
}