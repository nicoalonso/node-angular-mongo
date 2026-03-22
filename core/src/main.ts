// istanbul ignore file
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import fs from 'fs';
import { parse } from 'yaml';
import { OpenAPIObject } from '@nestjs/swagger/dist/interfaces';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access
  (app as any).set('trust proxy', 1);

  app.enableCors({
    origin: /.*(portafolio)\.loc$/,
    credentials: true,
    methods: ['OPTIONS', 'POST', 'PUT', 'GET', 'DELETE', 'PATCH'],
    maxAge: 3600,
  });

  const v1Content = fs.readFileSync(
    'src/Infrastructure/Swagger/V1/core.yaml',
    'utf8',
  );

  const v1Document = parse(v1Content) as OpenAPIObject;
  SwaggerModule.setup('v1/doc', app, v1Document);

  app.setGlobalPrefix('library/v1');

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((error: unknown) => {
  console.error('Error iniciando la aplicacion', error);
  process.exit(1);
});
