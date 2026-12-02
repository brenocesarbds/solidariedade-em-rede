import { Body, Controller, HttpCode, HttpStatus, UseGuards, Post, Get } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterCitizenDto } from './dto/register-citizen.dto.js';
import { RegisterVicentinoDto } from './dto/register-vicentino.dto.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import type { AuthUser } from './strategies/jwt.strategy.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Autenticar usuário (Cidadão ou Vicentino)' })
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }
    @Post('register/citizen')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Registrar Cidadão' })
    registerCitizen(@Body() dto: RegisterCitizenDto) {
        return this.authService.registerCitizen(dto)
    }

    @Post('register/vicentino')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Registrar Vicentino' })
    registerVicentino(@Body() dto: RegisterVicentinoDto) {
        return this.authService.registerVicentino(dto)
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Retorna o usuário autenticado' })
    me(@CurrentUser() user: AuthUser) {
        return this.authService.me(user.userId);
    }
}