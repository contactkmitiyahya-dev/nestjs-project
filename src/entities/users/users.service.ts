import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { users } from "./users.entity";
import { Repository } from 'typeorm';
import { updateUserDto } from '../../dto/updateUserDto';

@Injectable()
export class userService{

    constructor(@InjectRepository(users)private usersRepository:Repository<users>){}
    private readonly logger = new Logger(userService.name);
    
    async create(userData : {email : string ; password : string}) : Promise<users>{
        const user = this.usersRepository.create({
            email : userData.email,
            password : userData.password,
            active : true,
        });
        return await this.usersRepository.save(user);
    }

    async findAll():Promise<users[]>{
        return await this.usersRepository.find();
    }

    async findOneById(id: string):Promise<users | null> {
        const users = await this.usersRepository.find();
        return users.find(u => u.id.toString() === id) || null;
    }

    async findOneByEmail(email : string):Promise<users|null>{
        return await this.usersRepository.findOne({where : {email : email}} as any)
    }

    async findActive():Promise<users[]>{
        return await this.usersRepository.find({where:{active : true}});
    }

    async update(id : string , updateUserDto:updateUserDto):Promise<users | null>{
        const user = await this.findOneById(id);
        if(!user){
            return null;
        }

        Object.assign(user , updateUserDto);
        return await this.usersRepository.save(user)
    }

    async remove(id : string):Promise<void>{
        await this.usersRepository.delete(id);
    }

    async activateAccount(email: string, password: string): Promise<users | null> {
    const user = await this.findOneByEmail(email);
        if (user && user.password === password){
            user.active = true;
            const savedUser = await this.usersRepository.save(user);
            return savedUser;
        }
    return null;
    }

    async findOneByIdWithLog(id: string): Promise<users | null> {
    const user = await this.findOneById(id);
    
    if (user) {
        this.logger.log(`User retrieved - ID: ${user.id}, Email: ${user.email}`);
    } else {
        this.logger.warn(`User not found - ID: ${id}`);
    }
    
    return user;
}
}