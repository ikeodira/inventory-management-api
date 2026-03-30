import {
    Injectable,
    NotFoundException,
    ForbiddenException,
    BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { QueryBookingDto } from './dto/query-booking.dto';
import { ResourcesService } from '../resources/resources.service';
import { UserRole } from '../auth/entities/user.entity';

@Injectable()
export class BookingsService {
    constructor(
        @InjectRepository(Booking)
        private readonly bookingsRepository: Repository<Booking>,
        private readonly resourcesService: ResourcesService,
    ) { }

    async create(createBookingDto: CreateBookingDto, userId: string): Promise<Booking> {
        const resource = await this.resourcesService.findOne(createBookingDto.resourceId);

        if (!resource.isAvailable) {
            throw new BadRequestException('This resource is currently not available for booking');
        }

        if (new Date(createBookingDto.endDate) <= new Date(createBookingDto.startDate)) {
            throw new BadRequestException('End date must be after start date');
        }

        // Calculate total cost
        const start = new Date(createBookingDto.startDate);
        const end = new Date(createBookingDto.endDate);
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        const totalCost = days * Number(resource.pricePerDay);

        const booking = this.bookingsRepository.create({
            ...createBookingDto,
            userId,
            totalCost,
            status: BookingStatus.PENDING,
        });

        return this.bookingsRepository.save(booking);
    }

    async findAll(queryDto: QueryBookingDto, requestingUser: { id: string; role: string }) {
        const { page = 1, limit = 10, status, startDate, endDate, userId } = queryDto;
        const skip = (page - 1) * limit;

        const qb = this.bookingsRepository
            .createQueryBuilder('booking')
            .leftJoinAndSelect('booking.user', 'user')
            .leftJoinAndSelect('booking.resource', 'resource');

        // Regular users can only see their own bookings
        if (requestingUser.role !== UserRole.ADMIN) {
            qb.andWhere('booking.userId = :userId', { userId: requestingUser.id });
        } else if (userId) {
            qb.andWhere('booking.userId = :userId', { userId });
        }

        if (status) {
            qb.andWhere('booking.status = :status', { status });
        }

        if (startDate) {
            qb.andWhere('booking.startDate >= :startDate', { startDate });
        }

        if (endDate) {
            qb.andWhere('booking.endDate <= :endDate', { endDate });
        }

        qb.orderBy('booking.createdAt', 'DESC').skip(skip).take(limit);

        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit };
    }

    async findOne(id: string, requestingUser: { id: string; role: string }): Promise<Booking> {
        const booking = await this.bookingsRepository.findOne({
            where: { id },
            relations: ['user', 'resource'],
        });

        if (!booking) {
            throw new NotFoundException(`Booking with ID "${id}" not found`);
        }

        if (requestingUser.role !== UserRole.ADMIN && booking.userId !== requestingUser.id) {
            throw new ForbiddenException('You can only view your own bookings');
        }

        return booking;
    }

    async update(
        id: string,
        updateBookingDto: UpdateBookingDto,
        requestingUser: { id: string; role: string },
    ): Promise<Booking> {
        const booking = await this.findOne(id, requestingUser);

        if (booking.status === BookingStatus.CANCELLED) {
            throw new BadRequestException('Cannot update a cancelled booking');
        }

        Object.assign(booking, updateBookingDto);
        return this.bookingsRepository.save(booking);
    }

    async remove(id: string, requestingUser: { id: string; role: string }): Promise<{ message: string }> {
        const booking = await this.findOne(id, requestingUser);

        if (requestingUser.role !== UserRole.ADMIN && booking.userId !== requestingUser.id) {
            throw new ForbiddenException('You can only cancel your own bookings');
        }

        booking.status = BookingStatus.CANCELLED;
        await this.bookingsRepository.save(booking);

        return { message: `Booking with ID "${id}" has been cancelled` };
    }
}
