import 'reflect-metadata';
import { DataSource, type DataSourceOptions } from 'typeorm';
import { Project } from '../projects/entities/project.entity.js';
import { Workspace } from '../workspaces/entities/workspace.entity.js';
import { Task } from '../tasks/entities/task.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Session } from '../auth/entities/session.entity.js';

export const databaseOptions: DataSourceOptions = {
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? '5432'),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [Workspace, Project, Task, User, Session],
    migrations: ['dist/database/migrations/*.js'],
    synchronize: false,
};

export default new DataSource(databaseOptions);