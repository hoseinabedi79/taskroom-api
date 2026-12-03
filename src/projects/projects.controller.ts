import {Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query} from '@nestjs/common';

import { CreateProjectDto } from './dto/create-project.dto.js';
import { ProjectsService } from './projects.service.js';
import { ListProjectsQueryDto } from './dto/list-projects-query.dto.js';
import {UpdateProjectDto} from "./dto/update-project.dto.js";


@Controller()
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post('workspaces/:workspaceId/projects')
  create(
      @Param('workspaceId', ParseIntPipe) workspaceId: number,
      @Body() dto: CreateProjectDto,
  ) {
    return this.projectsService.create(workspaceId, dto);
  }

  @Get('workspaces/:workspaceId/projects')
  findAll(
      @Param('workspaceId', ParseIntPipe) workspaceId: number,
      @Query() query: ListProjectsQueryDto,
  ) {
    return this.projectsService.findAll(workspaceId, query);
  }

  @Get('projects/:projectId')
  findOne(@Param('projectId', ParseIntPipe) projectId: number) {
    return this.projectsService.findOne(projectId);
  }

  @Patch('projects/:projectId')
  @HttpCode(204)
  update(
      @Param('projectId', ParseIntPipe) projectId: number,
      @Body() dto: UpdateProjectDto,
  ) {
    return this.projectsService.update(projectId, dto);
  }

  @Delete('projects/:projectId')
  @HttpCode(204)
  remove(@Param('projectId', ParseIntPipe) projectId: number) {
    return this.projectsService.remove(projectId);
  }
}