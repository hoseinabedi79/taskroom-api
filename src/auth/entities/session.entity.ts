import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
    type Relation,
} from 'typeorm';
import { User } from '../../users/entities/user.entity.js';

@Entity('sessions')
@Unique('uq_sessions_token_hash', ['tokenHash'])
export class Session {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'user_id', type: 'integer' })
    userId: number;

    @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: Relation<User>;

    @Column({ name: 'token_hash', type: 'text', select: false })
    tokenHash: string;

    @Column({ name: 'expires_at', type: 'timestamptz' })
    expiresAt: Date;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;
}