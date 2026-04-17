import { Injectable } from '@nestjs/common';
import { CategoryType } from '@prisma/client';

/**
 * Strategy: взаимозаменяемое правило, как сумма транзакции влияет на баланс счёта.
 */
export interface BalanceAdjustmentStrategy {
    /** Изменение баланса при создании транзакции. */
    deltaForNewTransaction(amount: number, categoryType: CategoryType): number;
    /** Изменение баланса при удалении транзакции (откат). */
    deltaForReversal(amount: number, categoryType: CategoryType): number;
}

export const BALANCE_ADJUSTMENT_STRATEGY = Symbol(
    'BALANCE_ADJUSTMENT_STRATEGY',
);

/** Стандартная логика: доход увеличивает баланс, расход — уменьшает. */
@Injectable()
export class StandardBalanceAdjustmentStrategy implements BalanceAdjustmentStrategy {
    deltaForNewTransaction(amount: number, categoryType: CategoryType): number {
        return categoryType === CategoryType.INCOME ? amount : -amount;
    }

    deltaForReversal(amount: number, categoryType: CategoryType): number {
        return categoryType === CategoryType.INCOME ? -amount : amount;
    }
}
