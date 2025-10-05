// apps/api-gateway/src/auth/device.guard.ts
import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Request } from 'express';
import { ServiceNames } from 'libs/contracts/service-names';
import { firstValueFrom, timeout } from 'rxjs';

import * as serviceAuthCommands from 'libs/contracts/service-auth-commands';
import { IS_PUBLIC_KEY } from './public.guard';
import { Reflector } from '@nestjs/core';

@Injectable()
export class DeviceGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @Inject(ServiceNames.AUTH) private readonly authClient: ClientProxy,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (isPublic) return true;

    const req = ctx.switchToHttp().getRequest<Request>();
    const deviceId = req.header('X-Device-Id');
    if (!deviceId) throw new UnauthorizedException('Missing X-Device-Id');

    const ok: boolean = await firstValueFrom(
      this.authClient
        .send<boolean>(serviceAuthCommands.AuthCmd.VALIDATE_DEVICE, {
          deviceId,
        })
        .pipe(timeout(5000)),
    ).catch(() => false);

    if (!ok) throw new UnauthorizedException('Device not authorized');

    return true;
  }
}
