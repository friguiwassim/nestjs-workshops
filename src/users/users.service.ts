import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { MongoRepository } from "typeorm";
import { ObjectId } from "mongodb";
import { promises } from "dns";

@Injectable()
export class UsersService{
    constructor(@InjectRepository(User) private userRepository: MongoRepository<User>)
    
    async create(email: string, password: string, active: boolean): Promise<User> {
        try {
            const user = this.userRepository.create({email, password, active})
            await this.userRepository.save(user);
            return user;
        }catch (error) {
            console.error("erreur lors de la creeation :",error);
            throw new InternalServerErrorException("erreur");
        };
    }

    async findOneById(id: ObjectId): Promise<User> {
        try {
            const user = await this.userRepository.findOneBy(id);
            if (!user) {
                throw new NotFoundException('utilisateur introuvable');
            }return user
        }
        catch (error) {
            console.error("erreur lors de la recherche :",error);
            throw new InternalServerErrorException("erreur");
        }
    }


    async findByEmail(email: string): Promise<User> {
        try {
            cont user = await this.userRepository.findOneBy({email});
            if (!user){
               throw new NotFoundException("user not found"); 
            }return user;
        }
         catch (error) {
            console.error("erreur lors de la mise a :",error);
            throw new InternalServerErrorException("erreur");
        }
    }

    async update (id:ObjectId, attrs:Partial<User>):Promise<User>{
        try {
        const user = await this.findOneById(id)
        Object.assign(user,attrs)
        await this.userRepository.save(user)
        return user;
        }
            catch (error) {
            console.error("erreur lors de la mise a :",error);
            throw new InternalServerErrorException("erreur");
        }
    }

    async delete (id:ObjectId) :Promise<void>{
        try {
        const user = await this.findOneById(id)
        await this.userRepository.delete(id)
    }
       catch (error) {
            console.error("erreur lors de la mise a :",error);
            throw new InternalServerErrorException("erreur");
        }  
    }    
}
