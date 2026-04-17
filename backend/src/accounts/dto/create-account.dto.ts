import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CreateAccountDto {
    @ApiProperty({
        example: 'Тинькофф Платинум',
        description: 'Название счета',
    })
    @IsString()
    name: string;

    @ApiProperty({ example: 50000, description: 'Начальный баланс' })
    @IsNumber()
    balance: number;
}
