import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {FindOptionsWhere, ILike, Repository} from 'typeorm';

import { Workspace } from '../workspaces/entities/workspace.entity.js';
import { Project } from './entities/project.entity.js';
import {ListProjectsQueryDto} from "./dto/list-projects-query.dto.js";
import {UpdateProjectDto} from "./dto/update-project.dto.js";

@Injectable()
export class ProjectsService {
  constructor(
      @InjectRepository(Project)
      private readonly projectsRepository: Repository<Project>,

      @InjectRepository(Workspace)
      private readonly workspacesRepository: Repository<Workspace>,
  ) {}

  async create(
      workspaceId: number,
      input: { name: string; status?: Project['status'] },
  ): Promise<Project> {
    await this.ensureWorkspaceExists(workspaceId);

    const project = this.projectsRepository.create({
      name: input.name,
      status: input.status,
      workspace_id: workspaceId,
    });

    return this.projectsRepository.save(project);
  }

  async findAll(workspaceId: number, query: ListProjectsQueryDto) {
    await this.ensureWorkspaceExists(workspaceId);

    const { q, status, page, limit } = query;
    const search = q?.trim();
    const where: FindOptionsWhere<Project> = { workspace_id: workspaceId };

    if (search) {
      const escapedSearch = search.replace(
          /[\\%_]/g,
          (character) => `\\${character}`,
      );
      where.name = ILike(`%${escapedSearch}%`);
    }

    if (status !== undefined) {
      where.status = status;
    }

    const [items, total] = await this.projectsRepository.findAndCount({
      where,
      order: { created_at: 'DESC', id: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { items, page, limit, total };
  }

  private async ensureWorkspaceExists(workspaceId: number): Promise<void> {
    const exists = await this.workspacesRepository.existsBy({
      id: workspaceId,
    });

    if (!exists) {
      throw new NotFoundException(`Workspace ${workspaceId} not found`);
    }
  }

  async findOne(projectId: number): Promise<Project> {
    const project = await this.projectsRepository.findOneBy({
      id: projectId,
    });

    if (!project) {
      throw new NotFoundException(`Project ${projectId} not found`);
    }

    return project;
  }

  async update(projectId: number, dto: UpdateProjectDto): Promise<void> {
    const changes = {
      name: dto?.name?.trim(),
      status: dto?.status,
    };

    if (changes.name === undefined && changes.status === undefined) {
      throw new BadRequestException('At least one field must be provided');
    }

    const { affected } = await this.projectsRepository.update(
        { id: projectId },
        changes,
    );

    if (affected === 0) {
      throw new NotFoundException(`Project ${projectId} not found`);
    }
  }

  async remove(projectId: number): Promise<void> {
    const result = await this.projectsRepository.delete({ id: projectId });

    if (result.affected === 0) {
      throw new NotFoundException(`Project ${projectId} not found`);
    }
  }
}