import { ConflictException, Injectable } from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Repository } from 'typeorm';
import { Book } from 'src/books/entities/book.entity';
import { Member } from './entities/member.entity';
import { Author } from 'src/author/entities/author.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class MemberService {
    constructor(
        @InjectRepository(Book)
        private readonly bookRepo: Repository<Book>,

        @InjectRepository(Author)
        private readonly authorRepo: Repository<Author>,

        @InjectRepository(Member)
        private readonly memberRepo: Repository<Member>,
    ) {}

    async create(createMemberDto: CreateMemberDto) {
        const existing = await this.memberRepo.findOneBy({
            email: createMemberDto.email,
        });

        if (existing) {
            throw new ConflictException('Email is already taken');
        }

        const member = this.memberRepo.create({
            ...createMemberDto,
        });
        return await this.memberRepo.save(member);
    }

    async findAll() {
        return await this.memberRepo.find();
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
