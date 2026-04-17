import { Injectable } from '@nestjs/common';
import type { PrismaClient } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';

type AccountClient = Pick<PrismaClient, 'account'>;

/**
 * Repository: операции со счетами и балансом.
 */
@Injectable()
export class AccountsRepository {
    constructor(private readonly prisma: PrismaService) {}

    create(userId: string, data: CreateAccountDto) {
        return this.prisma.account.create({
            data: { ...data, userId },
        });
    }

    findByUser(userId: string) {
        return this.prisma.account.findMany({ where: { userId } });
    }

    incrementBalance(client: AccountClient, accountId: string, delta: number) {
        return client.account.update({
            where: { id: accountId },
            data: { balance: { increment: delta } },
        });
    }
}
