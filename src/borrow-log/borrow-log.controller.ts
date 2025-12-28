import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BorrowLogService } from './borrow-log.service';
import { CreateBorrowLogDto } from './dto/create-borrow-log.dto';
import { UpdateBorrowLogDto } from './dto/update-borrow-log.dto';

@Controller('borrow-log')
export class BorrowLogController {
  constructor(private readonly borrowLogService: BorrowLogService) {}

  @Post()
  create(@Body() createBorrowLogDto: CreateBorrowLogDto) {
    return this.borrowLogService.create(createBorrowLogDto);
  }

  @Get()
  findAll() {
    return this.borrowLogService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.borrowLogService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBorrowLogDto: UpdateBorrowLogDto) {
    return this.borrowLogService.update(+id, updateBorrowLogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.borrowLogService.remove(+id);
  }
}
