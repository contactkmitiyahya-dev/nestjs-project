import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, UnauthorizedException } from "@nestjs/common";
import { userService } from '../entities/users/users.service';
import { users } from "src/entities/users/users.entity";
import { updateUserDto } from "src/dto/updateUserDto";

@Controller('users')
export class userController{
    constructor(private readonly userService : userService){}

    @Post()
    async create(@Body() userData : {email : string , password}) : Promise < users>{
        return await this.userService.create(userData);
    }

    @Get()
    async findAll():Promise<users[]>{
        return await this.userService.findAll();
    }

    @Get(':id')
    async findOneById(@Param('id') id: string): Promise<users | null> {
        return await this.userService.findOneById(id);
    }

    @Get('email/:email')
    async findOneByEmail(@Param('email') email:string):Promise<users|null>{
        return await this.userService.findOneByEmail(email)
    }

    @Get('status/active')
    async findActive():Promise<users[]>{
        return this.userService.findActive();
    }

    @Patch(':id')
    async update(@Param('id') id:string ,@Body() updateUserDto : updateUserDto):Promise<users|null>{
        return await this.userService.update(id , updateUserDto)
    }

    @Delete(':id')
    async remove(@Param('id')id:string):Promise<void>{
        await this.userService.remove(id)
    }

    @Post('activate')
    activateAccount(@Body() activateData: { email: string; password: string }) {
    return this.userService.activateAccount(activateData.email, activateData.password);
}
}