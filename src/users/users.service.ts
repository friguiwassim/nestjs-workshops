import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ObjectId } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>  // ← Ajouter <User>
  ) {}

  // CREATE
  async create(email: string, password: string): Promise<User> {  // ← Ajouter <User>
    try {
      const user = this.userRepository.create({ email, password, active: false });
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      console.error('Error during save operation:', error);
      throw new InternalServerErrorException('Failed to create the user');
    }
  }

  // FIND ALL
  async findAll(): Promise<User[]> {  // ← Ajouter <User[]>
    try {
      const users = await this.userRepository.find();
      if (users.length === 0) {
        throw new NotFoundException('No users found');
      }
      return users;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve users');
    }
  }

  // FIND ONE BY ID
  async findOneById(id: ObjectId): Promise<User> {  // ← Ajouter <User>
    try {
      const user = await this.userRepository.findOneBy({ id });
      if (!user) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      return user;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve the user');
    }
  }

  // FIND ONE BY EMAIL
  async findOneByEmail(email: string): Promise<User> {  // ← Ajouter <User>
    try {
      const user = await this.userRepository.findOneBy({ email });
      if (!user) {
        throw new NotFoundException(`User with email ${email} not found`);
      }
      return user;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve the user');
    }
  }

  // FIND ACTIVE USERS
  async findActive(): Promise<User[]> {  // ← Ajouter <User[]>
    try {
      const users = await this.userRepository.find({ where: { active: true } });
      if (users.length === 0) {
        throw new NotFoundException('No active users found');
      }
      return users;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve active users');
    }
  }

  // UPDATE
  async update(id: ObjectId, attrs: Partial<User>): Promise<User> {  // ← Ajouter <User>
    try {
      const user = await this.findOneById(id);
      Object.assign(user, attrs);
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      console.error('Error during update operation:', error);
      throw new InternalServerErrorException('Failed to update the user');
    }
  }

  // REMOVE
  async remove(id: ObjectId): Promise<void> {  // ← Ajouter <void>
    try {
      const user = await this.findOneById(id);
      if (!user) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      await this.userRepository.delete(id);
    } catch (error) {
      console.error('Error during remove operation:', error);
      throw new InternalServerErrorException('Failed to remove the user');
    }
  }

  // ACTIVATE ACCOUNT
  async activateAccount(email: string, password: string): Promise<User> {  // ← Ajouter <User>
    try {
      const user = await this.findOneByEmail(email);
      if (user && user.password === password) {
        user.active = true;
        await this.userRepository.save(user);
        return user;
      }
      throw new NotFoundException('Invalid credentials');
    } catch (error) {
      console.error('Error during account activation:', error);
      throw new InternalServerErrorException('Failed to activate the account');
    }
  }
}