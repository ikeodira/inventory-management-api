import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('resources')
export class Resource {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({ example: 'MacBook Pro 16"' })
    @Column()
    name: string;

    @ApiProperty({ example: 'High-performance laptop for developers' })
    @Column({ type: 'text', nullable: true })
    description: string;

    @ApiProperty({ example: 'electronics' })
    @Column()
    category: string;

    @ApiProperty({ example: 5 })
    @Column({ type: 'int', default: 1 })
    quantity: number;

    @ApiProperty({ example: 50.0 })
    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    pricePerDay: number;

    @ApiProperty({ example: true })
    @Column({ default: true })
    isAvailable: boolean;

    @ApiProperty()
    @CreateDateColumn()
    createdAt: Date;

    @ApiProperty()
    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany('Booking', 'resource')
    bookings: any[];
}
