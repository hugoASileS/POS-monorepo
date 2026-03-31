import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global de la API
  app.setGlobalPrefix('api');

  // Pipes globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  // CORS
  app.enableCors({
    origin: process.env['CORS_ORIGINS']?.split(',') ?? '*',
    credentials: true,
  });

  // Swagger / OpenAPI
  if (process.env['NODE_ENV'] !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('POS Monorepo API')
      .setDescription('API REST para el sistema POS multivertical')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
    console.log(`Swagger disponible en: http://localhost:${process.env['PORT'] ?? 3000}/api/docs`);
  }

  const port = process.env['PORT'] ?? 3000;
  await app.listen(port);
  console.log(`API corriendo en: http://localhost:${port}/api`);
}

bootstrap();
