import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { GetUser } from '../../common/decorators/get-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Accounts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('accounts')
export class AccountsController {
    constructor(private readonly accountsService: AccountsService) {}

    @ApiOperation({ summary: 'Создать новый счет' })
    @Post()
    async create(
        @GetUser('userId') userId: string,
        @Body() dto: CreateAccountDto,
    ) {
        return this.accountsService.create(userId, dto);
    }

    @ApiOperation({ summary: 'Получить все счета пользователя' })
    @Get()
    async findAll(@GetUser('userId') userId: string) {
        return this.accountsService.findAll(userId);
    }
}
