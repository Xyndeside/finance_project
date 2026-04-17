import { Injectable } from '@nestjs/common';
import type { Prisma, PrismaClient } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

type TxClient = Pick<PrismaClient, 'transaction'>;

/**
 * Repository: инкапсулирует запросы Prisma к транзакциям (слой доступа к данным).
 */
@Injectable()
export class TransactionsRepository {
    constructor(private readonly prisma: PrismaService) {}

    findForUser(
        userId: string,
        options?: { accountId?: string; limit?: number },
    ) {
        const { accountId, limit } = options ?? {};
        return this.prisma.transaction.findMany({
            where: {
                account: {
                    userId,
                    ...(accountId !== undefined ? { id: accountId } : {}),
                },
            },
            include: { category: true, account: true },
            orderBy: { date: 'desc' },
            ...(limit !== undefined ? { take: limit } : {}),
        });
    }

    findInDateRangeWithCategories(
        userId: string,
        startDate: Date,
        endDate: Date,
    ) {
        return this.prisma.transaction.findMany({
            where: {
                account: { userId },
                date: { gte: startDate, lte: endDate },
            },
            include: { category: true },
        });
    }

    create(
        db: TxClient,
        data: Prisma.TransactionUncheckedCreateInput,
        include?: Prisma.TransactionInclude,
    ) {
        return db.transaction.create({
            data,
            include: include ?? { category: true },
        });
    }

    findByIdWithAccountAndCategory(db: TxClient, id: string) {
        return db.transaction.findUnique({
            where: { id },
            include: { account: true, category: true },
        });
    }

    deleteById(db: TxClient, id: string) {
        return db.transaction.delete({ where: { id } });
    }

    groupAmountByCategory(userId: string, startDate: Date, endDate: Date) {
        return this.prisma.transaction.groupBy({
            by: ['categoryId'],
            where: {
                account: { userId },
                date: { gte: startDate, lte: endDate },
            },
            _sum: { amount: true },
        });
    }
}
