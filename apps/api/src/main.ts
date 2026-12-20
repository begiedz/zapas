import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.APP_ORIGIN ?? 'http://localhost:3000',
  });
  // when container is shutdown process gets system signal - SIGTERM. it uses graceful shutdown
  app.enableShutdownHooks();

  const port = Number(process.env.PORT ?? 3001);

  await app.listen(port, '0.0.0.0');
}
void bootstrap();
