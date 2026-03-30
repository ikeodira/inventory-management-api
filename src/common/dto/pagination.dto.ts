import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumberString } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationDto {
    @ApiProperty({ required: false, default: 1, description: 'Page number' })
    @IsOptional()
    @Type(() => Number)
    page?: number = 1;

    @ApiProperty({ required: false, default: 10, description: 'Items per page' })
    @IsOptional()
    @Type(() => Number)
    limit?: number = 10;
}
