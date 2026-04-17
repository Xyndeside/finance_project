import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
    @ApiProperty({
        example: 'user@example.com',
        description: 'Электронная почта пользователя',
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        example: 'password123',
        description: 'Пароль (минимум 6 символов)',
        minLength: 6,
    })
    @IsString()
    @MinLength(6)
    password: string;
}
