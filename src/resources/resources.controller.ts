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
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiBearerAuth,
    ApiResponse,
    ApiQuery,
} from '@nestjs/swagger';
import { ResourcesService } from './resources.service';
import { CreateResourceDto } from './dto/create-resource.dto';
import { UpdateResourceDto } from './dto/update-resource.dto';
import { QueryResourceDto } from './dto/query-resource.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles, Role } from '../common/decorators/roles.decorator';

@ApiTags('Resources')
@Controller('resources')
export class ResourcesController {
    constructor(private readonly resourcesService: ResourcesService) { }

    @Post()
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Create a new resource (admin only)' })
    @ApiResponse({ status: 201, description: 'Resource created successfully' })
    @ApiResponse({ status: 403, description: 'Forbidden – admin only' })
    create(@Body() createResourceDto: CreateResourceDto) {
        return this.resourcesService.create(createResourceDto);
    }

    @Get()
    @ApiOperation({ summary: 'List all resources with optional filtering and pagination' })
    @ApiQuery({ name: 'category', required: false, type: String })
    @ApiQuery({ name: 'isAvailable', required: false, type: Boolean })
    @ApiQuery({ name: 'minPrice', required: false, type: Number })
    @ApiQuery({ name: 'maxPrice', required: false, type: Number })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    @ApiResponse({ status: 200, description: 'Paginated list of resources' })
    findAll(@Query() queryDto: QueryResourceDto) {
        return this.resourcesService.findAll(queryDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a single resource by ID' })
    @ApiResponse({ status: 200, description: 'Resource found' })
    @ApiResponse({ status: 404, description: 'Resource not found' })
    findOne(@Param('id') id: string) {
        return this.resourcesService.findOne(id);
    }

    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Update a resource (admin only)' })
    @ApiResponse({ status: 200, description: 'Resource updated' })
    @ApiResponse({ status: 403, description: 'Forbidden – admin only' })
    @ApiResponse({ status: 404, description: 'Resource not found' })
    update(@Param('id') id: string, @Body() updateResourceDto: UpdateResourceDto) {
        return this.resourcesService.update(id, updateResourceDto);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Delete a resource (admin only)' })
    @ApiResponse({ status: 200, description: 'Resource deleted' })
    @ApiResponse({ status: 403, description: 'Forbidden – admin only' })
    @ApiResponse({ status: 404, description: 'Resource not found' })
    remove(@Param('id') id: string) {
        return this.resourcesService.remove(id);
    }
}
