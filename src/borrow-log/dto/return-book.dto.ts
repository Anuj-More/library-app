import { PartialType } from '@nestjs/mapped-types';
import { BorrowBookDto } from './borrow-book.dto';

export class ReturnBookDto extends PartialType(BorrowBookDto) {}
