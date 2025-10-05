import { NestFactory } from '@nestjs/core';

import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ServiceQueues } from 'libs/contracts/service-queues';
import { VocabularyServiceModule } from './vocabulary-service.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    VocabularyServiceModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RMQ_URL!],
        queue: ServiceQueues.VOCABULARY,
        queueOptions: { durable: true },
      },
    },
  );

  await app.listen();
  console.log('🚀 Vocabulary service is listening on RabbitMQ');
}

void bootstrap();
