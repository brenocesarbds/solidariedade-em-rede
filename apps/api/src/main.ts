import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  // 1. Cria o app com Fastify (mantendo o ObserveInstrument que o CLI gerou)
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { instrument: ObserveInstrument },
  );

  // 2. Configura CORS e Validação Global (sempre ANTES do app.listen)
  app.enableCors({ origin: true, credentials: true })
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))

  // 3. Configura o Swagger em /docs
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Solidariedade em Rede API')
    .setDescription('API do centro de doações Solidariedade em Rede (SSVP)')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  // 4. Por último, sobe o servidor (porta 3333 + host 0.0.0.0 para Fastify)
  const port = Number(process.env.API_PORT ?? 3333);
  await app.listen(port, '0.0.0.0');
}
await bootstrap();
