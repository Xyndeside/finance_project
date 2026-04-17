import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsISO8601,
    IsNumber,
    IsOptional,
    IsString,
    IsUUID,
} from 'class-validator';

export class CreateTransactionDto {
    @ApiProperty({ example: 1500.5, description: 'Сумма операции' })
    @IsNumber()
    amount: number;

    @ApiProperty({
        example: '2026-03-11',
        description: 'Дата совершения операции',
    })
    @IsISO8601()
    date: string;

    @ApiPropertyOptional({
        example: 'Ужин в ресторане',
        description: 'Комментарий',
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ description: 'ID счета (UUID)' })
    @IsUUID()
    accountId: string;

    @ApiProperty({ description: 'ID категории (UUID)' })
    @IsUUID()
    categoryId: string;
}
