import { Injectable } from '@nestjs/common';
import { CategoryType } from '@prisma/client';
import { CategoriesRepository } from './categories.repository';

@Injectable()
export class CategoriesService {
    constructor(private readonly categoriesRepository: CategoriesRepository) {}

    create(data: { name: string; type: CategoryType }) {
        return this.categoriesRepository.create(data);
    }

    findAll() {
        return this.categoriesRepository.findAll();
    }

    seedDefaults() {
        const defaults: { name: string; type: CategoryType }[] = [
            { name: 'Salary', type: CategoryType.INCOME },
            { name: 'Food', type: CategoryType.EXPENSE },
            { name: 'Transport', type: CategoryType.EXPENSE },
        ];

        return this.categoriesRepository.createMany(defaults);
    }
}
