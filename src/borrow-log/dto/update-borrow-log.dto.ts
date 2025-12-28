import { PartialType } from '@nestjs/mapped-types';
import { CreateBorrowLogDto } from './create-borrow-log.dto';

export class UpdateBorrowLogDto extends PartialType(CreateBorrowLogDto) {}
