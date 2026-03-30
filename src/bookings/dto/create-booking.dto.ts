import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateBookingDto {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
    @IsUUID()
    @IsNotEmpty()
    resourceId: string;

    @ApiProperty({ example: '2024-04-01', description: 'Start date (YYYY-MM-DD)' })
    @IsDateString()
    startDate: string;

    @ApiProperty({ example: '2024-04-05', description: 'End date (YYYY-MM-DD)' })
    @IsDateString()
    endDate: string;

    @ApiProperty({ example: 'Team offsite event', required: false })
    @IsOptional()
    @IsString()
    notes?: string;
}
