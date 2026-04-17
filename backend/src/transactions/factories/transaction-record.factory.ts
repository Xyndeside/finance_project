import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { CreateTransactionDto } from '../dto/create-transaction.dto';

/**
 * Factory: собирает данные для записи транзакции в БД из DTO (единая точка маппинга).
 */
@Injectable()
export class TransactionRecordFactory {
    toUncheckedCreateInput(
        dto: CreateTransactionDto,
    ): Prisma.TransactionUncheckedCreateInput {
        return {
            amount: dto.amount,
            date: new Date(dto.date),
            description: dto.description,
            accountId: dto.accountId,
            categoryId: dto.categoryId,
        };
    }
}
