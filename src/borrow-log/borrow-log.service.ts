import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';
import { DataSource, IsNull, Repository } from 'typeorm';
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
                    'the book you requested is already borrowed',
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

            await manager.update(
                Book,
                { id: book.id },
                { status: Status.LOANED },
            );
            const borrowLog = manager.create(BorrowLog, {
                book,
                member,
            });
            return await manager.save(borrowLog);
        });
    }

    async findAll() {
        return await this.borrowLogRepo.find({
            select: {
                borrowedAt: true,
                returnedAt: true,
                book: {
                    id: true,
                },
                member: {
                    id: true,
                },
            },
            relations: {
                book: true,
                member: true,
            },
        });
    }

    findOne(id: number) {
        return `This action returns a #${id} borrowLog`;
    }

    async update(returnBookDto: ReturnBookDto) {
        return await this.dataSource.transaction(async (manager) => {
            const book = await manager.findOneBy(Book, {
                id: returnBookDto.bookId,
            }); // get book from the book id
            if (!book) {
                throw new NotFoundException(
                    `no such book with id: ${returnBookDto.bookId}`,
                );
            }

            const member = await manager.findOneBy(Member, {
                id: returnBookDto.memberId,
            }); // get member from the member id
            if (!member) {
                throw new NotFoundException(
                    `no such member with id: ${returnBookDto.memberId}`,
                );
            }

            const borrowLog = await manager.findOne(BorrowLog, {
                where: {
                    book: { id: returnBookDto.bookId },
                    member: { id: returnBookDto.memberId },
                    returnedAt: IsNull(),
                },
                relations: ['book'],
            }); // get borrow log for the book id and member id
            if (!borrowLog) {
                throw new NotFoundException(
                    `No active borrowing record found for the specified book`,
                );
            }

            borrowLog.returnedAt = new Date(); // save new return date for the book borrow
            await manager.save(borrowLog);

            book.status = Status.AVAILABLE; // update the books status
            await manager.save(book);

            return {
                message: 'book returned successfully',
                logId: borrowLog.id,
            };
        });
    }

    remove(id: number) {
        return `This action removes a #${id} borrowLog`;
    }
}
