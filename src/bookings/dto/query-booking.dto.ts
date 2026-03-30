import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { BookingStatus } from '../entities/booking.entity';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryBookingDto extends PaginationDto {
    @ApiProperty({ required: false, enum: BookingStatus })
    @IsOptional()
    @IsEnum(BookingStatus)
    status?: BookingStatus;

    @ApiProperty({ required: false, example: '2024-04-01' })
    @IsOptional()
    @IsDateString()
    startDate?: string;

    @ApiProperty({ required: false, example: '2024-04-30' })
    @IsOptional()
    @IsDateString()
    endDate?: string;

    @ApiProperty({ required: false, description: 'Filter by user ID (admin only)' })
    @IsOptional()
    @IsUUID()
    userId?: string;
}
