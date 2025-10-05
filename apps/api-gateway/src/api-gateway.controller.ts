import {
  Controller,
  Get,
  Inject,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { Public } from './auth/public.guard';
import { ServiceNames } from 'libs/contracts/service-names';
import { ClientProxy } from '@nestjs/microservices';
import { AuthCmd } from 'libs/contracts/service-auth-commands';
import { firstValueFrom, timeout } from 'rxjs';
import { Headers } from '@nestjs/common';

@Controller()
export class ApiGatewayController {
  constructor(
    @Inject(ServiceNames.AUTH) private readonly authClient: ClientProxy,
  ) {}

  @Get('healthz')
  @Public()
  healthz(): string {
    return 'ok';
  }

  @Public()
  @Post('register-device')
  async registerDevice(
    @Headers('authorization') authHeader: string,
  ): Promise<string> {
    const deviceId = authHeader?.replace(/^Device\s+/i, '');

    if (!deviceId) throw new UnauthorizedException('Missing device id');

    await firstValueFrom(
      this.authClient
        .send<
          boolean,
          { deviceId: string }
        >(AuthCmd.REGISTER_DEVICE, { deviceId })
        .pipe(timeout(5000)),
    );

    return 'ok';
  }
}
