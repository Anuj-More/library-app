import { BorrowLog } from 'src/borrow-log/entities/borrow-log.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Member {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @OneToMany(() => BorrowLog, (borrowLog) => borrowLog.member)
    borrowLog: BorrowLog;
}
