import { NestFactory } from '@nestjs/core';

import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ServiceQueues } from 'libs/contracts/service-queues';
import { HighlightsServiceModule } from './highlights-service.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    HighlightsServiceModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RMQ_URL!],
        queue: ServiceQueues.HIGHLIGHTS,
        queueOptions: { durable: true },
      },
    },
  );

  await app.listen();
  console.log('🚀 Highlights service is listening on RabbitMQ');
}

void bootstrap();
