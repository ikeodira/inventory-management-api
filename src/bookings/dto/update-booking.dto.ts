import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { BookingStatus } from '../entities/booking.entity';

export class UpdateBookingDto {
    @ApiProperty({ enum: BookingStatus, required: false })
    @IsOptional()
    @IsEnum(BookingStatus)
    status?: BookingStatus;

    @ApiProperty({ required: false })
    @IsOptional()
    notes?: string;
}
