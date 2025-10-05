import { ServiceNames } from './service-names';
import { cmd } from './routing';

export const AuthCmd = {
  VALIDATE_DEVICE: cmd(ServiceNames.AUTH, 'validate_device'),
  REGISTER_DEVICE: cmd(ServiceNames.AUTH, 'register_device'),
} as const;

export type ValidateDeviceReq = { deviceId: string };
export type ValidateDeviceRes = boolean;

export type RegisterDeviceReq = { deviceId: string };
export type RegisterDeviceRes = boolean;
