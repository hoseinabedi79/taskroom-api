import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {FindOptionsWhere, ILike, Repository} from 'typeorm';
import { Project } from '../projects/entities/project.entity.js';
import type { CreateTaskDto } from './dto/create-task.dto.js';
import { Task } from './entities/task.entity.js';
import {ListTasksQueryDto} from "./dto/list-tasks-query.dto.js";
import {UpdateTaskDto} from "./dto/update-task.dto.js";

@Injectable()
export class TasksService {
  constructor(
      @InjectRepository(Task)
      private readonly tasksRepository: Repository<Task>,

      @InjectRepository(Project)
      private readonly projectsRepository: Repository<Project>,
  ) {}

  async create(projectId: number, dto: CreateTaskDto) {

    await this.ensureProjectExists(projectId);

    const task = this.tasksRepository.create({
      title: dto.title.trim(),
      description: dto.description ?? null,
      status: dto.status,
      due_at: dto.due_at ? new Date(dto.due_at) : null,
      project_id: projectId,
    });

    const savedTask = await this.tasksRepository.save(task);

    return this.toResponse(savedTask);
  }

  async findAll(projectId: number, query: ListTasksQueryDto) {
    await this.ensureProjectExists(projectId);

    const { q, status, page, limit } = query;
    const where: FindOptionsWhere<Task> = { project_id: projectId };
    const search = q?.trim();

    if (search) {
      const escapedSearch = search.replace(
          /[\\%_]/g,
          (character) => `\\${character}`,
      );
      where.title = ILike(`%${escapedSearch}%`);
    }

    if (status !== undefined) {
      where.status = status;
    }

    const [tasks, total] = await this.tasksRepository.findAndCount({
      where,
      order: { created_at: 'DESC', id: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      items: tasks.map((task) => this.toResponse(task)),
      page,
      limit,
      total,
    };
  }

  private async ensureProjectExists(projectId: number): Promise<void> {
    const exists = await this.projectsRepository.existsBy({ id: projectId });

    if (!exists) {
      throw new NotFoundException(`Project ${projectId} not found`);
    }
  }

  private toResponse(task: Task) {
    return {
      ...task,
      due_at: task.due_at ?? 'no_deadline',
    };
  }

  async findOne(taskId: number) {
    const task = await this.tasksRepository.findOneBy({ id: taskId });

    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }

    return this.toResponse(task);
  }

  async update(taskId: number, dto: UpdateTaskDto): Promise<void> {
    const dueAt = dto?.due_at;

    const changes = {
      title: dto?.title?.trim(),
      description: dto?.description,
      status: dto?.status,
      due_at: typeof dueAt === 'string' ? new Date(dueAt) : dueAt,
    };

    if (Object.values(changes).every((value) => value === undefined)) {
      throw new BadRequestException('At least one field must be provided');
    }

    const { affected } = await this.tasksRepository.update(
        { id: taskId },
        changes,
    );

    if (affected === 0) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
  }

  async remove(taskId: number): Promise<void> {
    const { affected } = await this.tasksRepository.delete({ id: taskId });

    if (affected === 0) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
  }
}