import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

// Muat apps/api/.env saat API berjalan (Nest tidak melakukannya otomatis).
// Dilewati kalau file tidak ada atau Node terlalu lama.
try {
  process.loadEnvFile();
} catch {
  // tidak ada .env: pakai variabel environment yang sudah ada
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const corsOrigin = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
    : ['http://localhost:3000'];

  app.enableCors({
    origin: corsOrigin,
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`🚀 NestJS API is running on http://localhost:${port}`);
}
bootstrap();
