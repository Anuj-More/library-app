import { Book } from 'src/books/entities/book.entity';
import { Member } from 'src/member/entities/member.entity';
import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class BorrowLog {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Book, (book) => book.borrowLog)
    book: Book;

    @ManyToOne(() => Member, (member) => member.borrowLog)
    member: Member;

    @CreateDateColumn()
    borrowedAt: Date;

    @Column({ nullable: true })
    returnedAt: Date;
}
