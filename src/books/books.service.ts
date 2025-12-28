import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';
import { Author } from 'src/author/entities/author.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,

    @InjectRepository(Author)
    private readonly authorRepo: Repository<Author>,
  ) {}

  async create(createBookDto: CreateBookDto) {
    const author = await this.authorRepo.findOneBy({
      id: createBookDto.authorId,
    });

    if (!author) {
      throw new NotFoundException(
        `Author with Id ${createBookDto.authorId}, Not Found`,
      );
    }

    const newBook = this.bookRepo.create({
      ...createBookDto,
      author: author,
    });

    return await this.bookRepo.save(newBook);
  }

  findAll() {
    return `This action returns all books`;
  }

  findOne(id: number) {
    return `This action returns a #${id} book`;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}
