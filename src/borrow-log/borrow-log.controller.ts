import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
} from '@nestjs/common';
import { BorrowLogService } from './borrow-log.service';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';

@Controller('borrow')
export class BorrowLogController {
    constructor(private readonly borrowLogService: BorrowLogService) {}

    @Post()
    create(@Body() borrowBookDto: BorrowBookDto) {
        return this.borrowLogService.create(borrowBookDto);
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
    update(@Param('id') id: string, @Body() returnBookDto: ReturnBookDto) {
        return this.borrowLogService.update(+id, returnBookDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.borrowLogService.remove(+id);
    }
}
