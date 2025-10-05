import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Book } from './book.entity';

@Entity({ name: 'highlights' })
export class Highlight {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  quote: string;

  @Column({ type: 'varchar', length: 32 })
  color: string;

  @Column()
  book_id: number;

  @ManyToOne(() => Book, (book) => book.highlights, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'book_id' })
  book: Book;
}
