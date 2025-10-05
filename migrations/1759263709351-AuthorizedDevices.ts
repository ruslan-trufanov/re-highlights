import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAuthorizedDevicesTable1759264567890
  implements MigrationInterface
{
  name = 'CreateAuthorizedDevicesTable1759264567890';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "authorized_devices" (
        "id" SERIAL PRIMARY KEY,
        "device_id" VARCHAR(255) NOT NULL UNIQUE,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "authorized_devices"`);
  }
}
