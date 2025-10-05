import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateHighlightsTable1759263457505 implements MigrationInterface {
  name = 'CreateHighlightsTable1759263457505';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "highlights" (
        "id" SERIAL PRIMARY KEY,
        "book_id" INTEGER NOT NULL,
        "quote" TEXT NOT NULL,
        "color" VARCHAR(32) NOT NULL,
        CONSTRAINT "fk_highlights_book"
          FOREIGN KEY ("book_id") REFERENCES "books"("id")
          ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "idx_highlights_book_id" ON "highlights" ("book_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "idx_highlights_book_id"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "highlights"`);
  }
}
