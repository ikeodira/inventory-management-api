import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class InitSchema1711800000000 implements MigrationInterface {
    name = 'InitSchema1711800000000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create users table
        await queryRunner.createTable(
            new Table({
                name: 'users',
                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'uuid_generate_v4()',
                    },
                    { name: 'name', type: 'varchar', isNullable: false },
                    { name: 'email', type: 'varchar', isUnique: true, isNullable: false },
                    { name: 'password', type: 'varchar', isNullable: false },
                    {
                        name: 'role',
                        type: 'enum',
                        enum: ['admin', 'user'],
                        default: "'user'",
                    },
                    { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                    { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                ],
            }),
            true,
        );

        // Create resources table
        await queryRunner.createTable(
            new Table({
                name: 'resources',
                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'uuid_generate_v4()',
                    },
                    { name: 'name', type: 'varchar', isNullable: false },
                    { name: 'description', type: 'text', isNullable: true },
                    { name: 'category', type: 'varchar', isNullable: false },
                    { name: 'quantity', type: 'int', default: 1 },
                    { name: 'pricePerDay', type: 'decimal', precision: 10, scale: 2, default: 0 },
                    { name: 'isAvailable', type: 'boolean', default: true },
                    { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                    { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                ],
            }),
            true,
        );

        // Create bookings table
        await queryRunner.createTable(
            new Table({
                name: 'bookings',
                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'uuid_generate_v4()',
                    },
                    { name: 'userId', type: 'uuid', isNullable: false },
                    { name: 'resourceId', type: 'uuid', isNullable: false },
                    { name: 'startDate', type: 'date', isNullable: false },
                    { name: 'endDate', type: 'date', isNullable: false },
                    {
                        name: 'status',
                        type: 'enum',
                        enum: ['pending', 'confirmed', 'cancelled'],
                        default: "'pending'",
                    },
                    { name: 'totalCost', type: 'decimal', precision: 10, scale: 2, default: 0 },
                    { name: 'notes', type: 'text', isNullable: true },
                    { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                    { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                ],
            }),
            true,
        );

        // Foreign keys
        await queryRunner.createForeignKey(
            'bookings',
            new TableForeignKey({
                columnNames: ['userId'],
                referencedTableName: 'users',
                referencedColumnNames: ['id'],
                onDelete: 'CASCADE',
            }),
        );

        await queryRunner.createForeignKey(
            'bookings',
            new TableForeignKey({
                columnNames: ['resourceId'],
                referencedTableName: 'resources',
                referencedColumnNames: ['id'],
                onDelete: 'CASCADE',
            }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('bookings', true);
        await queryRunner.dropTable('resources', true);
        await queryRunner.dropTable('users', true);
    }
}
