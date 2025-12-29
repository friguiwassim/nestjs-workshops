import { Entity, ObjectIdColumn, ObjectId, Column } from 'typeorm';
import { IsString, IsDate } from 'class-validator';

@Entity()
export class Message {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  @IsString()
  content: string;

  @Column()
  @IsString()
  status: string; // 'sent', 'delivered', 'read'

  @Column()
  @IsDate()
  date: Date;
}