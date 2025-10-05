import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Highlight } from './highlight.entity';

@Entity({ name: 'books' })
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @OneToMany(() => Highlight, (highlight) => highlight.book)
  highlights: Highlight[];
}
