import { ApiProperty } from '@nestjs/swagger';
import {
    IsBoolean,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString,
    Min,
} from 'class-validator';

export class CreateResourceDto {
    @ApiProperty({ example: 'MacBook Pro 16"' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'High-performance laptop for developers', required: false })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ example: 'electronics' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ example: 5, default: 1 })
    @IsOptional()
    @IsNumber()
    @Min(1)
    quantity?: number;

    @ApiProperty({ example: 50.0 })
    @IsNumber()
    @IsPositive({ message: 'Price per day must be a positive number' })
    pricePerDay: number;

    @ApiProperty({ example: true, required: false, default: true })
    @IsOptional()
    @IsBoolean()
    isAvailable?: boolean;
}
