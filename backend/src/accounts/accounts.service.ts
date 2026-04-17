import { Injectable } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { AccountsRepository } from './accounts.repository';

@Injectable()
export class AccountsService {
    constructor(private readonly accountsRepository: AccountsRepository) {}

    create(userId: string, data: CreateAccountDto) {
        return this.accountsRepository.create(userId, data);
    }

    findAll(userId: string) {
        return this.accountsRepository.findByUser(userId);
    }
}
