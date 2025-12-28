import { Injectable } from '@nestjs/common';
import { CreateBorrowLogDto } from './dto/create-borrow-log.dto';
import { UpdateBorrowLogDto } from './dto/update-borrow-log.dto';

@Injectable()
export class BorrowLogService {
  create(createBorrowLogDto: CreateBorrowLogDto) {
    return 'This action adds a new borrowLog';
  }

  findAll() {
    return `This action returns all borrowLog`;
  }

  findOne(id: number) {
    return `This action returns a #${id} borrowLog`;
  }

  update(id: number, updateBorrowLogDto: UpdateBorrowLogDto) {
    return `This action updates a #${id} borrowLog`;
  }

  remove(id: number) {
    return `This action removes a #${id} borrowLog`;
  }
}
