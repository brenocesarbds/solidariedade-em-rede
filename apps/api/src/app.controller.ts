import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService
  ) { }

  @Get('health')
  async getHealth() {
    await this.prisma.$queryRaw`SELECT 1`

    return {
      status: 'ok',
      database: 'up',
      service: 'solidariedade-em-rede-api',
      timestamp: new Date().toISOString(),
    };
  }
}
