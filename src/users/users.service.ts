import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository, ObjectId } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: MongoRepository<User>  // ← Changer en MongoRepository
  ) {}

  // CREATE
  async create(email: string, password: string, role: string = 'client'): Promise<User> {
    try {
      const user = this.userRepository.create({ 
        email, 
        password, 
        role,
        active: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      console.error('Error during save operation:', error);
      throw new InternalServerErrorException('Failed to create the user');
    }
  }

  // FIND ALL
  async findAll(): Promise<User[]> {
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
  async findOneById(id: ObjectId): Promise<User> {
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
  async findOneByEmail(email: string): Promise<User> {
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
  async findActive(): Promise<User[]> {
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
  async update(id: ObjectId, attrs: Partial<User>): Promise<User> {
    try {
      const user = await this.findOneById(id);
      Object.assign(user, { ...attrs, updatedAt: new Date() });
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      console.error('Error during update operation:', error);
      throw new InternalServerErrorException('Failed to update the user');
    }
  }

  // REMOVE
  async remove(id: ObjectId): Promise<void> {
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
  async activateAccount(email: string, password: string): Promise<User> {
    try {
      const user = await this.findOneByEmail(email);
      if (user && user.password === password) {
        user.active = true;
        user.updatedAt = new Date();
        await this.userRepository.save(user);
        return user;
      }
      throw new NotFoundException('Invalid credentials');
    } catch (error) {
      console.error('Error during account activation:', error);
      throw new InternalServerErrorException('Failed to activate the account');
    }
  }

  // ==================== REQUÊTES AVANCÉES ====================

  async findUsersByRole(role: string): Promise<User[]> {  // ← User[] pas User
    const selectFields = role === 'admin' 
      ? ['id', 'email', 'role', 'createdAt', 'updatedAt'] 
      : ['id', 'email'];
    
    return await this.userRepository.find({
      select: selectFields as any,
    });
  }

  async findInactiveUsers(): Promise<User[]> {  // ← User[] pas User
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    return await this.userRepository.find({
      where: { updatedAt: { $lt: sixMonthsAgo } as any }
    });
  }

  async findUsersByDomain(domain: string): Promise<User[]> {  // ← User[] pas User
    return await this.userRepository.find({ 
      where: { email: { $regex: `@${domain}$` } as any } 
    });
  }

  async findRecentUsers(): Promise<User[]> {  // ← User[] pas User
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    return await this.userRepository.find({ 
      where: { createdAt: { $gte: sevenDaysAgo } as any } 
    });
  }

  // ==================== STATISTIQUES ====================

  async countUsersByRole(): Promise<any[]> {
    return await this.userRepository.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } }
    ]).toArray();
  }

  async findUsersByDateRange(startDate: Date, endDate: Date): Promise<User[]> {  // ← User[] pas User
    return await this.userRepository.find({ 
      where: { 
        createdAt: { $gte: startDate, $lte: endDate } as any 
      } 
    });
  }

  async findRecentUsersLimit(limit: number): Promise<User[]> {
    return await this.userRepository.find({
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async calculateAverageTimeBetweenCreateAndUpdate(): Promise<number> {
    const result = await this.userRepository.aggregate([
      {
        $project: {
          timeDiffInDays: {
            $divide: [
              { $subtract: ['$updatedAt', '$createdAt'] },
              1000 * 60 * 60 * 24,
            ],
          },
        },
      },
      { $group: { _id: null, averageDays: { $avg: '$timeDiffInDays' } } },
    ]).toArray();

    return result[0]?.['averageDays'] || 0;
  }

  // ==================== PAGINATION & TRI ====================

  async findPaginatedUsers(page: number, limit: number): Promise<User[]> {
    return await this.userRepository.find({
      skip: (page - 1) * limit,
      take: limit
    });
  }

  async findSortedUsers(): Promise<User[]> {
    return await this.userRepository.find({ 
      order: { createdAt: 'DESC' } 
    });
  }

  async findUsersWithMultipleSorting(): Promise<User[]> {
    return await this.userRepository.find({
      order: { role: 'ASC', createdAt: 'DESC' },
    });
  }

  // ==================== MANIPULATION DES DONNÉES ====================

  async createUser(userDto: CreateUserDto): Promise<User> {  // ← User pas User[]
    const existingUser = await this.userRepository.findOne({ 
      where: { email: userDto.email } 
    });
    
    if (existingUser) {
      throw new Error('Un utilisateur avec cet email existe déjà.');
    }
    
    const user = this.userRepository.create({
      ...userDto,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return await this.userRepository.save(user);
  }

  async updateUser(idUser: string, updateData: UpdateUserDto): Promise<User> {
  const existingUser = await this.userRepository.findOne({ 
    where: { id: idUser as any } 
  });
  
  if (!existingUser) {
    throw new Error('Utilisateur non trouvé');
  }
  
  // Mettre à jour les propriétés directement sur l'entité
  Object.assign(existingUser, updateData, { updatedAt: new Date() });
  
  // Sauvegarder et retourner l'entité mise à jour
  const savedUser = await this.userRepository.save(existingUser);
  console.log(`Utilisateur ${idUser} mis à jour :`, updateData);
  
  return savedUser;
}

  async deactivateOldAccounts(): Promise<void> {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    await this.userRepository.updateMany(
      { updatedAt: { $lte: oneYearAgo } as any },
      { $set: { active: false } } as any
    );
  }

  async updateUsersRoleByDomain(domain: string, newRole: string): Promise<any> {
    return await this.userRepository.updateMany(
      { email: { $regex: `@${domain}$` } as any },
      { $set: { role: newRole } } as any
    );
  }
}