import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { TransactionsRepository } from './transactions.repository';
import { TransactionRecordFactory } from './factories/transaction-record.factory';
import {
    BALANCE_ADJUSTMENT_STRATEGY,
    StandardBalanceAdjustmentStrategy,
} from './strategies/balance-adjustment.strategy';
import { AccountsModule } from '../accounts/accounts.module';

@Module({
    imports: [AccountsModule],
    controllers: [TransactionsController],
    providers: [
        TransactionsService,
        TransactionsRepository,
        TransactionRecordFactory,
        StandardBalanceAdjustmentStrategy,
        {
            provide: BALANCE_ADJUSTMENT_STRATEGY,
            useExisting: StandardBalanceAdjustmentStrategy,
        },
    ],
    exports: [TransactionsService, TransactionsRepository],
})
export class TransactionsModule {}
