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

@Entity('projects')
export class Project {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    name: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;

    @ManyToOne(() => Workspace, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'workspace_id' })
    workspace: Relation<Workspace>;
}