import { createRequire } from 'node:module';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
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

  // Expose OpenAPI specifications without Swagger UI
  // https://docs.nestjs.com/openapi/introduction#setup-options
  SwaggerModule.setup('docs', app, documentFactory, {
    ui: false,
    jsonDocumentUrl: 'docs/openapi.json',
    yamlDocumentUrl: 'docs/openapi.yaml',
  });

  // Display Nest and Better Auth specifications using Scalar
  // https://scalar.com/products/api-references/integrations/nestjs
  // https://better-auth.com/docs/plugins/open-api#using-scalar-with-multiple-sources
  app.use(
    '/docs',
    apiReference({
      sources: [
        {
          title: 'Zapas API',
          url: '/docs/openapi.json',
        },
        {
          title: 'Better Auth',
          url: '/api/auth/open-api/generate-schema',
        },
      ],
    }),
  );

  const port = Number(process.env.PORT ?? 3001);

  await app.listen(port, '0.0.0.0');
}
void bootstrap();
