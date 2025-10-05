import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { DeviceGuard } from './auth/device.guard';
import { APP_GUARD } from '@nestjs/core';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ServiceNames } from 'libs/contracts/service-names';
import { ServiceQueues } from 'libs/contracts/service-queues';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    ClientsModule.register([
      {
        name: ServiceNames.HIGHLIGHTS,
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RMQ_URL!],
          queue: ServiceQueues.HIGHLIGHTS,
          queueOptions: { durable: true },
        },
      },
      {
        name: ServiceNames.VOCABULARY,
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RMQ_URL!],
          queue: ServiceQueues.VOCABULARY,
          queueOptions: { durable: true },
        },
      },
      {
        name: ServiceNames.AUTH,
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RMQ_URL!],
          queue: ServiceQueues.AUTH,
          queueOptions: { durable: true },
        },
      },
    ]),
  ],
  controllers: [ApiGatewayController],
  providers: [{ provide: APP_GUARD, useClass: DeviceGuard }],
})
export class ApiGatewayModule {}
