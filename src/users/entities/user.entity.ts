import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    Unique,
} from 'typeorm';

export const USER_EMAIL_UNIQUE_CONSTRAINT = 'uq_users_email';

@Entity('users')
@Unique(USER_EMAIL_UNIQUE_CONSTRAINT, ['email'])
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    name: string;

    @Column({ type: 'text' })
    email: string;

    @Column({ name: 'password_hash', type: 'text', select: false })
    passwordHash: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;
}