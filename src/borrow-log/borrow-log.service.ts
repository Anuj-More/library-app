import { Injectable } from '@nestjs/common';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';

@Injectable()
export class BorrowLogService {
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
