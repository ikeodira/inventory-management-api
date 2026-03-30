import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from './entities/booking.entity';
import { ResourcesModule } from '../resources/resources.module';

@Module({
    imports: [TypeOrmModule.forFeature([Booking]), ResourcesModule],
    controllers: [BookingsController],
    providers: [BookingsService],
})
export class BookingsModule { }
