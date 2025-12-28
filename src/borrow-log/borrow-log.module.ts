import { Module } from '@nestjs/common';
import { BorrowLogService } from './borrow-log.service';
import { BorrowLogController } from './borrow-log.controller';

@Module({
  controllers: [BorrowLogController],
  providers: [BorrowLogService],
})
export class BorrowLogModule {}
