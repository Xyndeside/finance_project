import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import {
    CalendarDayAggregationStrategy,
    DAILY_STATS_AGGREGATION_STRATEGY,
} from './strategies/daily-stats-aggregation.strategy';
import { TransactionsModule } from '../transactions/transactions.module';

@Module({
    imports: [TransactionsModule],
    controllers: [AnalyticsController],
    providers: [
        AnalyticsService,
        CalendarDayAggregationStrategy,
        {
            provide: DAILY_STATS_AGGREGATION_STRATEGY,
            useExisting: CalendarDayAggregationStrategy,
        },
    ],
})
export class AnalyticsModule {}
