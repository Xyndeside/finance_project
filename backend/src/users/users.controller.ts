import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiExcludeEndpoint } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @ApiExcludeEndpoint()
    @Post()
    async create(@Body() userData: CreateUserDto) {
        return this.usersService.create(userData);
    }
}
