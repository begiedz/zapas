import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { API_PREFIX, APP_NAME, AUTH_BASE_PATH } from '@zapas/shared';
import packageJson from '../package.json' with { type: 'json' };
import { AppModule } from './app.module.js';

async function bootstrap() {
  // Disable Nest's default body parser to let Better Auth handle raw request bodies
  // The integration restores body parsing for non-auth routes
  // https://better-auth.com/docs/integrations/nestjs#1-disable-body-parser
  const app = await NestFactory.create(AppModule, { bodyParser: false });

  app.setGlobalPrefix(API_PREFIX);

  app.enableCors({
    origin: [
      'http://localhost:3000',
      ...(process.env.APP_ORIGIN ? [process.env.APP_ORIGIN] : []),
    ],
  });

  // When container is shutdown process gets system signal - SIGTERM. It uses graceful shutdown
  app.enableShutdownHooks();

  const docsPath = '/docs';
  const apiTitle = `${APP_NAME} API`;

  const jsonDocumentUrl = `${docsPath}/openapi.json`;
  const yamlDocumentUrl = `${docsPath}/openapi.yaml`;

  // Swagger always available: for development and production
  const config = new DocumentBuilder()
    .setTitle(apiTitle)
    .setDescription(`REST API for the ${APP_NAME} application`)
    .setVersion(packageJson.version)
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  // Expose OpenAPI specifications without Swagger UI
  // https://docs.nestjs.com/openapi/introduction#setup-options
  SwaggerModule.setup(docsPath, app, documentFactory, {
    ui: false,
    jsonDocumentUrl,
    yamlDocumentUrl,
  });

  // Display Nest and Better Auth specifications using Scalar
  // https://scalar.com/products/api-references/integrations/nestjs
  // https://better-auth.com/docs/plugins/open-api#using-scalar-with-multiple-sources
  app.use(
    docsPath,
    apiReference({
      sources: [
        {
          title: apiTitle,
          url: jsonDocumentUrl,
        },
        {
          title: 'Better Auth',
          url: `${AUTH_BASE_PATH}/open-api/generate-schema`,
        },
      ],
    }),
  );

  const port = Number(process.env.PORT ?? 3001);

  await app.listen(port, '0.0.0.0');
}
await bootstrap();
