import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionsRepository } from './transactions.repository';
import { TransactionRecordFactory } from './factories/transaction-record.factory';
import { AccountsRepository } from '../accounts/accounts.repository';
import {
    BALANCE_ADJUSTMENT_STRATEGY,
    type BalanceAdjustmentStrategy,
} from './strategies/balance-adjustment.strategy';

@Injectable()
export class TransactionsService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly transactionsRepository: TransactionsRepository,
        private readonly accountsRepository: AccountsRepository,
        private readonly transactionRecordFactory: TransactionRecordFactory,
        @Inject(BALANCE_ADJUSTMENT_STRATEGY)
        private readonly balanceAdjustment: BalanceAdjustmentStrategy,
    ) {}

    findAll(userId: string, accountId?: string, limit?: number) {
        return this.transactionsRepository.findForUser(userId, {
            accountId,
            limit,
        });
    }

    async create(userId: string, dto: CreateTransactionDto) {
        return this.prisma.$transaction(async (tx) => {
            const data =
                this.transactionRecordFactory.toUncheckedCreateInput(dto);
            const transaction = await this.transactionsRepository.create(
                tx,
                data,
                { category: true },
            );

            const delta = this.balanceAdjustment.deltaForNewTransaction(
                dto.amount,
                transaction.category.type,
            );

            await this.accountsRepository.incrementBalance(
                tx,
                dto.accountId,
                delta,
            );

            return transaction;
        });
    }

    async remove(userId: string, transactionId: string) {
        return this.prisma.$transaction(async (tx) => {
            const transaction =
                await this.transactionsRepository.findByIdWithAccountAndCategory(
                    tx,
                    transactionId,
                );

            if (!transaction || transaction.account.userId !== userId) {
                throw new NotFoundException('Transaction not found');
            }

            const delta = this.balanceAdjustment.deltaForReversal(
                transaction.amount,
                transaction.category.type,
            );

            await this.accountsRepository.incrementBalance(
                tx,
                transaction.accountId,
                delta,
            );

            return this.transactionsRepository.deleteById(tx, transactionId);
        });
    }
}
