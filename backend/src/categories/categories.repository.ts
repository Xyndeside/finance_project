import { Injectable } from '@nestjs/common';
import { CategoryType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Repository: категории доходов/расходов.
 */
@Injectable()
export class CategoriesRepository {
    constructor(private readonly prisma: PrismaService) {}

    create(data: { name: string; type: CategoryType }) {
        return this.prisma.category.create({ data });
    }

    findAll() {
        return this.prisma.category.findMany();
    }

    createMany(defaults: { name: string; type: CategoryType }[]) {
        return this.prisma.category.createMany({ data: defaults });
    }
}
