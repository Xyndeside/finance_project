import { Inject, Injectable } from '@nestjs/common';
import { TransactionsRepository } from '../transactions/transactions.repository';
import {
    DAILY_STATS_AGGREGATION_STRATEGY,
    type DailyStatsAggregationStrategy,
} from './strategies/daily-stats-aggregation.strategy';

@Injectable()
export class AnalyticsService {
    constructor(
        private readonly transactionsRepository: TransactionsRepository,
        @Inject(DAILY_STATS_AGGREGATION_STRATEGY)
        private readonly dailyAggregation: DailyStatsAggregationStrategy,
    ) {}

    async getDailyStats(userId: string, startDate: Date, endDate: Date) {
        try {
            const transactions =
                await this.transactionsRepository.findInDateRangeWithCategories(
                    userId,
                    startDate,
                    endDate,
                );
            return this.dailyAggregation.aggregate(transactions);
        } catch (error) {
            console.error('Analytics Service Error:', error);
            return [];
        }
    }

    getCategoryDistribution(userId: string, startDate: Date, endDate: Date) {
        return this.transactionsRepository.groupAmountByCategory(
            userId,
            startDate,
            endDate,
        );
    }

    seedTestData(userId: string) {
        return {
            message: 'Seed functionality called',
            userId,
        };
    }
}
