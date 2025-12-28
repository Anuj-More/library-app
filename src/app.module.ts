import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BooksModule } from './books/books.module';
import { AuthorModule } from './author/author.module';
import { MemberModule } from './member/member.module';
import { BorrowLogModule } from './borrow-log/borrow-log.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        autoLoadEntities: true, // 🔍 Finds our @Entity files automatically
        synchronize: true, // ⚠️ Only for development!
      }),
    }),
    BooksModule,
    AuthorModule,
    MemberModule,
    BorrowLogModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
