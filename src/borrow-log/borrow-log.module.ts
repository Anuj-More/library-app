import { Module } from '@nestjs/common';
import { BorrowLogService } from './borrow-log.service';
import { BorrowLogController } from './borrow-log.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Author } from 'src/author/entities/author.entity';
import { Book } from 'src/books/entities/book.entity';
import { Member } from 'src/member/entities/member.entity';
import { BorrowLog } from './entities/borrow-log.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Book, Author, Member, BorrowLog])],
    controllers: [BorrowLogController],
    providers: [BorrowLogService],
})
export class BorrowLogModule {}
