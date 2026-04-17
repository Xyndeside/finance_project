import { Injectable } from '@nestjs/common';
import type { Category, Transaction } from '@prisma/client';

export type DailyAgg = { income: number; expense: number };
export type DailyStatRow = { date: string } & DailyAgg;

type TransactionWithCategory = Transaction & { category: Category | null };

/**
 * Strategy: алгоритм агрегации операций по календарным дням (можно подменить, например, на недельную группировку).
 */
export interface DailyStatsAggregationStrategy {
    aggregate(transactions: TransactionWithCategory[]): DailyStatRow[];
}

export const DAILY_STATS_AGGREGATION_STRATEGY = Symbol(
    'DAILY_STATS_AGGREGATION_STRATEGY',
);

@Injectable()
export class CalendarDayAggregationStrategy implements DailyStatsAggregationStrategy {
    aggregate(transactions: TransactionWithCategory[]): DailyStatRow[] {
        const dailyMap = new Map<string, DailyAgg>();

        for (const t of transactions) {
            const day = t.date.toISOString().split('T')[0];
            const current = dailyMap.get(day) ?? { income: 0, expense: 0 };

            if (t.category && t.category.type === 'INCOME') {
                current.income += Number(t.amount);
            } else {
                current.expense += Number(t.amount);
            }

            dailyMap.set(day, current);
        }

        return Array.from(dailyMap.entries())
            .map(
                ([date, values]): DailyStatRow => ({
                    date,
                    ...values,
                }),
            )
            .sort((a, b) => a.date.localeCompare(b.date));
    }
}
