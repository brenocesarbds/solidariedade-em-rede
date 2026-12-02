import {
    BadRequestException,
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role, User } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterCitizenDto } from './dto/register-citizen.dto.js';
import { RegisterVicentinoDto } from './dto/register-vicentino.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
    ) { }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        if (!user) {
            throw new UnauthorizedException('E-mail ou senha inválidos');
        }

        const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
        if (!passwordMatches) {
            throw new UnauthorizedException('E-mail ou senha inválidos');
        }

        return this.buildAuthResponse(user);
    }


    async registerCitizen(dto: RegisterCitizenDto) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email },
        })

        if (existingUser) {
            throw new ConflictException('E-mail já cadastrado')
        }

        const passwordHash = await bcrypt.hash(dto.password, 10)

        const user = await this.prisma.user.create({ data: { name: dto.name, email: dto.email, phone: dto.phone, passwordHash, role: Role.CITIZEN } })

        return this.buildAuthResponse(user)
    }

    async registerVicentino(dto: RegisterVicentinoDto) {
        const conference = await this.prisma.conference.findUnique({ where: { accessCode: dto.accessCode } })

        if (!conference) {
            throw new BadRequestException('Código da conferência inválido')
        }

        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email },
        })

        if (existingUser) {
            throw new ConflictException('E-mail já cadastrado')
        }

        const passwordHash = await bcrypt.hash(dto.password, 10)

        const user = await this.prisma.user.create({ data: { name: dto.name, email: dto.email, phone: dto.phone, passwordHash, role: Role.VICENTINO, conferenceId: conference.id } })

        return this.buildAuthResponse(user)
    }

    private async buildAuthResponse(user: User) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
            conferenceId: user.conferenceId,
        };

        const accessToken = await this.jwtService.signAsync(payload);

        return {
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                conferenceId: user.conferenceId,
            },
        };
    }

    async me(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, phone: true, role: true, conferenceId: true, conference: true }
        })

        if (!user) {
            throw new UnauthorizedException('Usuário não encontrado');
        }

        return user;
    }
}