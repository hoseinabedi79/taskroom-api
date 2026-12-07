import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    type Relation,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity.js';

export enum TaskStatus {
    Todo = 'todo',
    InProgress = 'in_progress',
    Done = 'done',
    NotDone = 'not_done',
}

@Entity('tasks')
export class Task {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({
        type: 'enum',
        enum: TaskStatus,
        default: TaskStatus.Todo,
    })
    status: TaskStatus;

    @Column({ type: 'timestamptz', nullable: true })
    due_at: Date | null;

    @Column({ type: 'integer' })
    project_id: number;

    @ManyToOne(() => Project, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'project_id' })
    project: Relation<Project>;

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;
}