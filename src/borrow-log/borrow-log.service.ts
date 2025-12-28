import { Injectable } from '@nestjs/common';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';
import { Repository } from 'typeorm';
import { Book } from 'src/books/entities/book.entity';
import { Member } from 'src/member/entities/member.entity';
import { BorrowLog } from './entities/borrow-log.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class BorrowLogService {
    constructor(
        @InjectRepository(Book)
        private readonly bookRepo: Repository<Book>,

        @InjectRepository(Member)
        private readonly memberRepo: Repository<Member>,

        @InjectRepository(BorrowLog)
        private readonly borrowLogRepo: Repository<BorrowLog>,

    ) {}
    
    create(borrowBookDto: BorrowBookDto) {
        return 'This action adds a new borrowLog';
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
