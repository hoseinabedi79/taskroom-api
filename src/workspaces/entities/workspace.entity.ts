import {Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Unique} from 'typeorm';

export const WORKSPACE_NAME_UNIQUE_CONSTRAINT = 'uq_workspaces_name';
@Entity('workspaces')
@Unique(WORKSPACE_NAME_UNIQUE_CONSTRAINT, ['name'])
export class Workspace {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    name: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;
}