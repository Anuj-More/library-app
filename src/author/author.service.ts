import { Injectable } from '@nestjs/common';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { Repository } from 'typeorm';
import { Book } from 'src/books/entities/book.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Author } from './entities/author.entity';

@Injectable()
export class AuthorService {
    constructor(
        @InjectRepository(Book)
        private readonly bookRepo: Repository<Book>,

        @InjectRepository(Author)
        private readonly authorRepo: Repository<Author>,
    ) {}

    async create(createAuthorDto: CreateAuthorDto) {
        const author = this.authorRepo.create({
            ...createAuthorDto,
        });

        return await this.authorRepo.save(author);
    }

    async findAll() {
        return await this.authorRepo.find();
    }

    findOne(id: number) {
        return `This action returns a #${id} author`;
    }

    update(id: number, updateAuthorDto: UpdateAuthorDto) {
        return `This action updates a #${id} author`;
    }

    async remove(id: number) {
        const author = await this.authorRepo.delete({
            id: id
        })
        return author;
    }
}
