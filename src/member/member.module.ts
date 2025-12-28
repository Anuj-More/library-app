import { Module } from '@nestjs/common';
import { MemberService } from './member.service';
import { MemberController } from './member.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from 'src/books/entities/book.entity';
import { Author } from 'src/author/entities/author.entity';
import { Member } from './entities/member.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Book, Author, Member])],
    controllers: [MemberController],
    providers: [MemberService],
})
export class MemberModule {}
