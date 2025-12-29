import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';
import { DataSource, Repository } from 'typeorm';
import { Book } from 'src/books/entities/book.entity';
import { Member } from 'src/member/entities/member.entity';
import { BorrowLog } from './entities/borrow-log.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Status } from 'src/books/type/book-status.enum';

@Injectable()
export class BorrowLogService {
    constructor(
        @InjectRepository(Book)
        private readonly bookRepo: Repository<Book>,

        @InjectRepository(Member)
        private readonly memberRepo: Repository<Member>,

        @InjectRepository(BorrowLog)
        private readonly borrowLogRepo: Repository<BorrowLog>,

        private readonly dataSource: DataSource,
    ) {}

    async create(borrowBookDto: BorrowBookDto) {
        return await this.dataSource.transaction(async (manager) => {
            const book = await manager.findOneBy(Book, {
                id: borrowBookDto.bookId,
            });
            if (!book) {
                throw new NotFoundException(
                    `the book with id: ${borrowBookDto.bookId}, does not exist`,
                );
            } else if (book.status != Status.AVAILABLE) {
                throw new ConflictException(
                    'the book you requested is not available to borrow',
                );
            }

            const member = await manager.findOneBy(Member, {
                id: borrowBookDto.memberId,
            });
            if (!member) {
                throw new NotFoundException(
                    `there is no such member with id: ${borrowBookDto.memberId}`,
                );
            }

            await manager.update(Book, { id: book.id }, {status: Status.LOANED});
            const borrowLog = manager.create(BorrowLog, {
                book,
                member,
            });
            return await manager.save(borrowLog);
        });
    }

    findAll() {
        return `This action returns all borrowLog`;
    }

    findOne(id: number) {
        return `This action returns a #${id} borrowLog`;
    }

    update(id: number, returnBookDto: ReturnBookDto) {
        return `This action updates a #${id} borrowLog`;
    }

    remove(id: number) {
        return `This action removes a #${id} borrowLog`;
    }
}
