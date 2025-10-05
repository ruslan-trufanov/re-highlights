import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthorizedDevice } from './entities/authorized_device';

@Injectable()
export class AuthServiceService {
  constructor(
    @InjectRepository(AuthorizedDevice)
    private readonly devicesRepo: Repository<AuthorizedDevice>,
  ) {}

  async validateDevice(deviceId: string): Promise<boolean> {
    const exists = await this.devicesRepo.exists({
      where: { device_id: deviceId },
    });
    return exists;
  }

  async registerDevice(deviceId: string): Promise<boolean> {
    const device = this.devicesRepo.create({ device_id: deviceId });
    await this.devicesRepo.save(device);
    return true;
  }
}
