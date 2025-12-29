import {
  Entity,
  ObjectIdColumn,
  ObjectId,
  Column,
  BeforeInsert,
  AfterInsert,
  BeforeUpdate,
  AfterUpdate,
  BeforeRemove,
  AfterRemove,
  AfterLoad,
} from 'typeorm';

import { IsString, IsEmail, IsBoolean } from 'class-validator';

import { Logger } from '@nestjs/common';
@Entity()
export class User {
  @BeforeInsert()
  avantinsert(){
    Logger.log('utilisateur ajouté')
  }
  @AfterInsert()
  apresinsert(){
    Logger.log('ajouté cbn')
  }
  @BeforeUpdate()
  avantupdate(){
    Logger.log('utilisateur modif')
  }
  @AfterUpdate()
  apresupdate(){
    Logger.log('modifié cbn')
  }
  @BeforeRemove()
  avantremove(){
    Logger.log('bch yetfasa5')
  }
  @AfterRemove()
  apresremove(){
    Logger.log('tfasa5')
  }
  @AfterLoad()
  apresload(){
    Logger.log('loaded')
  }
@ObjectIdColumn()
id: ObjectId;



@Column()
@IsEmail()
email: string;
@Column()
@IsString()
password: string;
@Column({ default: false })
@IsBoolean()

active: boolean;

}