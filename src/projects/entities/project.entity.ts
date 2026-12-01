import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    type Relation,
} from 'typeorm';
import { Workspace } from '../../workspaces/entities/workspace.entity.js';

export enum ProjectStatus {
    Active = 'active',
    Completed = 'completed',
    Archived = 'archived',
}

@Entity('projects')
export class Project {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    name: string;

    @Column({
        type: 'enum',
        enum: ProjectStatus,
        enumName: 'projects_status_enum',
        default: ProjectStatus.Active,
    })
    status: ProjectStatus;

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @Column({ type: 'integer' })
    workspace_id: number;

    @ManyToOne(() => Workspace, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'workspace_id' })
    workspace: Relation<Workspace>;
}