import { Exclude } from 'class-transformer';
import {
  AfterInsert,
  AfterRemove,
  AfterUpdate,
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  email: string;
  @Column()
  password: string;

  @AfterInsert()
  logInsert() {
    console.log(`User ${this.id} added Successfully!`);
  }
  @AfterUpdate()
  logUpdate() {
    console.log(`User ID : ${this.id} updated Successfully!`);
  }
  @AfterRemove()
  logRemove() {
    console.log(`User ID : ${this.id} deleted Successfully!`);
  }
}
