import { Controller, Get, Query, UseGuards, Post } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { GetUser } from '../../common/decorators/get-user.decorator';

@ApiTags('Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) {}

    @Get('daily')
    async getDailyStats(
        @GetUser('userId') userId: string,
        @Query('start') start: string,
        @Query('end') end: string,
    ) {
        return this.analyticsService.getDailyStats(
            userId,
            new Date(start),
            new Date(end),
        );
    }

    @Get('categories')
    async getCategoryStats(
        @GetUser('userId') userId: string,
        @Query('start') start: string,
        @Query('end') end: string,
    ) {
        return this.analyticsService.getCategoryDistribution(
            userId,
            new Date(start),
            new Date(end),
        );
    }

    @Post('seed-data')
    seedData(@GetUser('userId') userId: string) {
        return this.analyticsService.seedTestData(userId);
    }
}
