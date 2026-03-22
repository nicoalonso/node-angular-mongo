// istanbul ignore file
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { RmqStatus, Transport } from '@nestjs/microservices';
import { AppModule } from '@/app.module';
import { Configuration, TransportConfig } from '../config/configuration';

async function bootstrap() {
  const logger = new Logger('worker');
  const appContext = await NestFactory.createApplicationContext(AppModule);

  const configService = appContext.get(ConfigService<Configuration>);
  const config = configService.get<TransportConfig>('transport')!;

  const options = {
    transport: Transport.RMQ,
    options: {
      urls: [config.dsn],
      wildcards: true,
      exchange: config.exchange,
      queue: config.queue,
      queueOptions: {
        durable: true,
      },
    },
  };

  const app = await NestFactory.createMicroservice(AppModule, options);
  app.status.subscribe((status: RmqStatus) => {
    logger.log(`RMQ status: ${status}`);
  });

  await app.listen();
  logger.log(`Publisher ready in: ${config.dsn}`);
  await appContext.close();
}

bootstrap().catch((error: unknown) => {
  console.error('Error iniciando la aplicacion', error);
  process.exit(1);
});
