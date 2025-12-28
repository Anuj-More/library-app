import { Injectable } from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Repository } from 'typeorm';
import { Book } from 'src/books/entities/book.entity';
import { Member } from './entities/member.entity';
import { Author } from 'src/author/entities/author.entity';

@Injectable()
export class MemberService {
    constructor(
        private readonly bookRepo: Repository<Book>,
        private readonly authorRepo: Repository<Author>,
        private readonly memberRepo: Repository<Member>,
    ) {}

    create(createMemberDto: CreateMemberDto) {
        return 'This action adds a new member';
    }

    findAll() {
        return `This action returns all member`;
    }

    findOne(id: number) {
        return `This action returns a #${id} member`;
    }

    update(id: number, updateMemberDto: UpdateMemberDto) {
        return `This action updates a #${id} member`;
    }

    remove(id: number) {
        return `This action removes a #${id} member`;
    }
}
