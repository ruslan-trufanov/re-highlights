import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthServiceService } from './auth-service.service';
import * as serviceAuthCommands from 'libs/contracts/service-auth-commands';

@Controller()
export class AuthServiceController {
  constructor(private readonly authService: AuthServiceService) {}

  @MessagePattern(serviceAuthCommands.AuthCmd.VALIDATE_DEVICE)
  validateDevice(
    @Payload() data: serviceAuthCommands.ValidateDeviceReq,
  ): Promise<serviceAuthCommands.ValidateDeviceRes> {
    return this.authService.validateDevice(data.deviceId);
  }

  @MessagePattern('AUTH.register_device')
  async registerDevice(
    @Payload() data: serviceAuthCommands.RegisterDeviceReq,
  ): Promise<serviceAuthCommands.RegisterDeviceRes> {
    console.log('Registering device', data.deviceId);

    return this.authService.registerDevice(data.deviceId);
  }
}
