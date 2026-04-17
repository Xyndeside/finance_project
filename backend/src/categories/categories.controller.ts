import { Body, Controller, Get, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) {}

    @Post()
    @ApiOperation({ summary: 'Создать категорию вручную' })
    async create(@Body() body: { name: string; type: 'INCOME' | 'EXPENSE' }) {
        return this.categoriesService.create(body);
    }

    @ApiOperation({ summary: 'Получить список всех доступных категорий' })
    @Get()
    async findAll() {
        return this.categoriesService.findAll();
    }

    @ApiOperation({
        summary: 'Первичное наполнение базы категориями (Food, Salary, etc.)',
    })
    @Post('seed')
    async seed() {
        return this.categoriesService.seedDefaults();
    }
}
