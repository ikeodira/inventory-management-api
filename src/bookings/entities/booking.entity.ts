import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../auth/entities/user.entity';
import { Resource } from '../../resources/entities/resource.entity';

export enum BookingStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    CANCELLED = 'cancelled',
}

@Entity('bookings')
export class Booking {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({ type: () => User })
    @ManyToOne(() => User, (user) => user.bookings, { onDelete: 'CASCADE', eager: false })
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column()
    userId: string;

    @ApiProperty({ type: () => Resource })
    @ManyToOne(() => Resource, (resource) => resource.bookings, { onDelete: 'CASCADE', eager: false })
    @JoinColumn({ name: 'resourceId' })
    resource: Resource;

    @Column()
    resourceId: string;

    @ApiProperty({ example: '2024-04-01' })
    @Column({ type: 'date' })
    startDate: string;

    @ApiProperty({ example: '2024-04-05' })
    @Column({ type: 'date' })
    endDate: string;

    @ApiProperty({ enum: BookingStatus, example: BookingStatus.PENDING })
    @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.PENDING })
    status: BookingStatus;

    @ApiProperty({ example: 250.0 })
    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    totalCost: number;

    @ApiProperty({ example: 'Team offsite event' })
    @Column({ type: 'text', nullable: true })
    notes: string;

    @ApiProperty()
    @CreateDateColumn()
    createdAt: Date;

    @ApiProperty()
    @UpdateDateColumn()
    updatedAt: Date;
}
