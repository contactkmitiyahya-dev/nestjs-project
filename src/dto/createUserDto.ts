import { IsStrongPasswordOptions } from './../../node_modules/class-validator/types/decorator/string/IsStrongPassword.d';
import { IsBoolean, IsEmail, IsNotEmpty } from "class-validator";


export class createUserDto{
    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsNotEmpty()
    password : string;

    @IsBoolean()
    active:boolean;
}