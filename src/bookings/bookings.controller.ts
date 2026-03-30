import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Param,
    Body,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiBearerAuth,
    ApiResponse,
    ApiQuery,
} from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { QueryBookingDto } from './dto/query-booking.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('Bookings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a booking (authenticated users)' })
    @ApiResponse({ status: 201, description: 'Booking created successfully' })
    @ApiResponse({ status: 400, description: 'Resource unavailable or invalid dates' })
    create(@Body() createBookingDto: CreateBookingDto, @Request() req: any) {
        return this.bookingsService.create(createBookingDto, req.user.id);
    }

    @Get()
    @ApiOperation({ summary: 'List bookings (user sees own; admin sees all)' })
    @ApiQuery({ name: 'status', required: false, enum: ['pending', 'confirmed', 'cancelled'] })
    @ApiQuery({ name: 'startDate', required: false, type: String })
    @ApiQuery({ name: 'endDate', required: false, type: String })
    @ApiQuery({ name: 'userId', required: false, type: String, description: 'Admin filter by user ID' })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    @ApiResponse({ status: 200, description: 'Paginated list of bookings' })
    findAll(@Query() queryDto: QueryBookingDto, @Request() req: any) {
        return this.bookingsService.findAll(queryDto, req.user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a single booking (own or admin)' })
    @ApiResponse({ status: 200, description: 'Booking found' })
    @ApiResponse({ status: 403, description: 'Forbidden – not your booking' })
    @ApiResponse({ status: 404, description: 'Booking not found' })
    findOne(@Param('id') id: string, @Request() req: any) {
        return this.bookingsService.findOne(id, req.user);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update booking status or notes (own or admin)' })
    @ApiResponse({ status: 200, description: 'Booking updated' })
    @ApiResponse({ status: 400, description: 'Cannot update cancelled booking' })
    update(
        @Param('id') id: string,
        @Body() updateBookingDto: UpdateBookingDto,
        @Request() req: any,
    ) {
        return this.bookingsService.update(id, updateBookingDto, req.user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Cancel a booking (own user or admin)' })
    @ApiResponse({ status: 200, description: 'Booking cancelled' })
    @ApiResponse({ status: 403, description: 'Forbidden – not your booking' })
    remove(@Param('id') id: string, @Request() req: any) {
        return this.bookingsService.remove(id, req.user);
    }
}
