import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions } from 'typeorm';
import { Resource } from './entities/resource.entity';
import { CreateResourceDto } from './dto/create-resource.dto';
import { UpdateResourceDto } from './dto/update-resource.dto';
import { QueryResourceDto } from './dto/query-resource.dto';

@Injectable()
export class ResourcesService {
    constructor(
        @InjectRepository(Resource)
        private readonly resourcesRepository: Repository<Resource>,
    ) { }

    async create(createResourceDto: CreateResourceDto): Promise<Resource> {
        const resource = this.resourcesRepository.create(createResourceDto);
        return this.resourcesRepository.save(resource);
    }

    async findAll(queryDto: QueryResourceDto) {
        const { page = 1, limit = 10, category, isAvailable, minPrice, maxPrice } = queryDto;
        const skip = (page - 1) * limit;

        const qb = this.resourcesRepository.createQueryBuilder('resource');

        if (category) {
            qb.andWhere('resource.category ILIKE :category', { category: `%${category}%` });
        }

        if (isAvailable !== undefined) {
            qb.andWhere('resource.isAvailable = :isAvailable', { isAvailable });
        }

        if (minPrice !== undefined) {
            qb.andWhere('resource.pricePerDay >= :minPrice', { minPrice });
        }

        if (maxPrice !== undefined) {
            qb.andWhere('resource.pricePerDay <= :maxPrice', { maxPrice });
        }

        qb.orderBy('resource.createdAt', 'DESC').skip(skip).take(limit);

        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit };
    }

    async findOne(id: string): Promise<Resource> {
        const resource = await this.resourcesRepository.findOne({ where: { id } });
        if (!resource) {
            throw new NotFoundException(`Resource with ID "${id}" not found`);
        }
        return resource;
    }

    async update(id: string, updateResourceDto: UpdateResourceDto): Promise<Resource> {
        const resource = await this.findOne(id);
        Object.assign(resource, updateResourceDto);
        return this.resourcesRepository.save(resource);
    }

    async remove(id: string): Promise<{ message: string }> {
        const resource = await this.findOne(id);
        await this.resourcesRepository.remove(resource);
        return { message: `Resource with ID "${id}" has been deleted` };
    }
}
