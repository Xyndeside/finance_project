import {
    Controller,
    Get,
    Post,
    Body,
    UseGuards,
    Delete,
    Param,
    Query,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { GetUser } from '../../common/decorators/get-user.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
    constructor(private readonly transactionsService: TransactionsService) {}

    @ApiOperation({
        summary: 'Создать транзакцию (автоматически обновляет баланс счета)',
    })
    @Post()
    async create(
        @GetUser('userId') userId: string,
        @Body() dto: CreateTransactionDto,
    ) {
        return this.transactionsService.create(userId, dto);
    }

    @ApiOperation({
        summary: 'История транзакций (можно фильтровать по accountId)',
    })
    @Get()
    async findAll(
        @GetUser('userId') userId: string,
        @Query('accountId') accountId?: string,
        @Query('limit') limit?: string,
    ) {
        const take =
            limit !== undefined ? Number.parseInt(limit, 10) : undefined;
        return this.transactionsService.findAll(
            userId,
            accountId,
            Number.isFinite(take) ? take : undefined,
        );
    }

    @ApiOperation({ summary: 'Удалить транзакцию (баланс счета откатится)' })
    @Delete(':id')
    async remove(@GetUser('userId') userId: string, @Param('id') id: string) {
        return this.transactionsService.remove(userId, id);
    }
}
