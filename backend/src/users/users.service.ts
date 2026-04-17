import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private readonly prismaService: PrismaService) {}

    async findAll() {
        const users = await this.prismaService.user.findMany();
        if (!users || !users.length) {
            throw new NotFoundException('No users found');
        }

        return users;
    }

    async findOne(id: string) {
        const user = await this.prismaService.user.findUnique({
            where: { id },
        });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async findByEmail(email: string) {
        const user = await this.prismaService.user.findUnique({
            where: { email },
        });

        if (!user) return null;

        return user;
    }

    async changePassword(userId: string, password: string) {
        const user = await this.prismaService.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const passwordHash = await bcrypt.hash(password, 10);

        return this.prismaService.user.update({
            where: { id: userId },
            data: { password: passwordHash },
        });
    }

    async update(userId: string, data: Partial<CreateUserDto>) {
        const user = await this.prismaService.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }

        return this.prismaService.user.update({
            where: { id: userId },
            data,
        });
    }

    async comparePassword(password: string, userPassword: string) {
        return bcrypt.compare(password, userPassword);
    }

    async create(data: CreateUserDto) {
        const existingUser = await this.prismaService.user.findUnique({
            where: { email: data.email },
        });
        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        const passwordHash = await bcrypt.hash(data.password, 10);

        return this.prismaService.user.create({
            data: {
                email: data.email,
                password: passwordHash,
            },
        });
    }
}
