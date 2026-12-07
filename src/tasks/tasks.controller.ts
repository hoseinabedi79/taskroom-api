import {Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { TasksService } from './tasks.service.js';
import {ListTasksQueryDto} from "./dto/list-tasks-query.dto.js";
import {UpdateTaskDto} from "./dto/update-task.dto.js";

@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('projects/:projectId/tasks')
  create(
      @Param('projectId', ParseIntPipe) projectId: number,
      @Body() dto: CreateTaskDto,
  ) {
    return this.tasksService.create(projectId, dto);
  }

  @Get('projects/:projectId/tasks')
  findAll(
      @Param('projectId', ParseIntPipe) projectId: number,
      @Query() query: ListTasksQueryDto,
  ) {
    return this.tasksService.findAll(projectId, query);
  }

  @Get('tasks/:taskId')
  findOne(@Param('taskId', ParseIntPipe) taskId: number) {
    return this.tasksService.findOne(taskId);
  }

  @Patch('tasks/:taskId')
  @HttpCode(204)
  update(
      @Param('taskId', ParseIntPipe) taskId: number,
      @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.update(taskId, dto);
  }

  @Delete('tasks/:taskId')
  @HttpCode(204)
  remove(@Param('taskId', ParseIntPipe) taskId: number) {
    return this.tasksService.remove(taskId);
  }
}