import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private messageRepository: MongoRepository<Message>,
  ) {}

  async create(content: string, status: string = 'sent'): Promise<Message> {
    const message = this.messageRepository.create({
      content,
      status,
      date: new Date(),
    });
    return await this.messageRepository.save(message);
  }

  async findAll(): Promise<Message[]> {
    return await this.messageRepository.find({
      order: { date: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Message> {
    try {
      const message = await this.messageRepository.findOneBy({ id });
    if (!message) {
            throw new NotFoundException(`Message with id ${id} not found`);
          }
          return message;
        } catch (error) {
          console.error('Error during find operation:', error);
          throw new InternalServerErrorException('Failed to retrieve the message');
        }
      }

  async updateStatus(id: string, status: string): Promise<Message> {
    const message = await this.findOne(id);
    if (message) {
      message.status = status;
      return await this.messageRepository.save(message);
    }
    return message;
  }

  async remove(id: string): Promise<void> {
    await this.messageRepository.delete(id);
  }
}