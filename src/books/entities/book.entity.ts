import { Author } from 'src/author/entities/author.entity';
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Status } from '../type/book-status.enum';
import { BorrowLog } from 'src/borrow-log/entities/borrow-log.entity';

@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ unique: true })
    isbn: string;

    @Column({
        type: 'enum',
        enum: Status,
        default: Status.AVAILABLE,
    })
    status: Status;

    @ManyToOne(() => Author, (author) => author.books)
    author: Author;

    @OneToMany(() => BorrowLog, (borrowLog) => borrowLog.book)
    borrowLog: BorrowLog;
}
