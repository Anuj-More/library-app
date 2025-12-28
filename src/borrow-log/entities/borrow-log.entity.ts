import { Book } from "src/books/entities/book.entity";
import { Member } from "src/member/entities/member.entity";
import { CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class BorrowLog {
    @PrimaryGeneratedColumn()
    id: number;
    
    @ManyToOne(() => Book, (book) => book.borrowLog)
    book: Book

    @ManyToOne(() => Member, (member) => member.borrowLog)
    member: Member

    @CreateDateColumn()
    borrowedAt: Date;
}
