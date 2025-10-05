import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './auth-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ServiceQueues } from 'libs/contracts/service-queues';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthServiceModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RMQ_URL!],
        queue: ServiceQueues.AUTH,
        queueOptions: { durable: true },
      },
    },
  );

  await app.listen();
  console.log('🚀 Auth service is listening on RabbitMQ !');
}

void bootstrap();
