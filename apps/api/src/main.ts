import { createRequire } from 'node:module';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  // Disable Nest's default body parser to let Better Auth handle raw request bodies
  // The integration restores body parsing for non-auth routes
  // https://better-auth.com/docs/integrations/nestjs#1-disable-body-parser
  const app = await NestFactory.create(AppModule, { bodyParser: false });

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: [
      'http://localhost:3000',
      ...(process.env.APP_ORIGIN ? [process.env.APP_ORIGIN] : []),
    ],
  });

  // When container is shutdown process gets system signal - SIGTERM. It uses graceful shutdown
  app.enableShutdownHooks();

  // Avoid a direct JSON import because package.json is outside the configured TypeScript rootDir, which can cause a compilation error
  const requireJson = createRequire(__filename);
  const { version } = requireJson('../package.json');

  // Swagger always available: for development and production
  const config = new DocumentBuilder()
    .setTitle('Zapas API')
    .setDescription('REST API for the Zapas application')
    .setVersion(version)
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, documentFactory, {
    jsonDocumentUrl: 'docs/openapi.json',
    yamlDocumentUrl: 'docs/openapi.yaml',

    // Display Nest and Better Auth specifications in Swagger UI
    // https://docs.nestjs.com/openapi/other-features#dropdown-in-the-explorer-bar
    explorer: true,
    swaggerOptions: {
      urls: [
        {
          name: 'Zapas API',
          url: '/docs/openapi.json',
        },
        {
          name: 'Better Auth',
          url: '/api/auth/open-api/generate-schema',
        },
      ],
    },
  });

  const port = Number(process.env.PORT ?? 3001);

  await app.listen(port, '0.0.0.0');
}
void bootstrap();
