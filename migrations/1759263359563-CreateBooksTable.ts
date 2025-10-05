import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBooksTable1759263359563 implements MigrationInterface {
  name = 'CreateBooksTable1759263359563';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "books" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "books"
    `);
  }
}
