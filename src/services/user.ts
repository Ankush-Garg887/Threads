import { prismaClient } from "../lib/db"
import { Payload } from '../generated/prisma/internal/prismaNamespace';
import {createHmac,hash,randomBytes} from 'node:crypto'
import { User } from "../graphql/user";
import JWT from 'jsonwebtoken'

const JWT_SECRET='K@meh@meh@'
export interface CreateUserPayload{
    firstName: string,
    lastName ?: string
    email: string
    password: string
}

export interface getUserTokenPayload{
    email:string;
    password:string;
}
class UserService{
    public static createUser(payload:CreateUserPayload){
        const {firstName,lastName,email,password}=payload;


        const salt=randomBytes(32).toString('hex')
        const hashedPassword=createHmac('sha256',salt).update(password).digest('hex');
        return prismaClient.user.create({
            data: {
                firstName,
                ...(lastName !== undefined && { lastName }),
                email,
                salt,
                password:hashedPassword
            },
        });
    }

    private static getUserByEmail(email:string){
        return prismaClient.user.findUnique({where:{email}})
    }
    public static async getUserToken(payload:getUserTokenPayload){
        const {email,password}=payload;
        const user=await UserService.getUserByEmail(email);
        if(!user) throw new Error('Email not found')
        const userSalt=user.salt
        const hashedPass=createHmac('sha256',userSalt).update(password).digest('hex');
        const userPass=user.password;

        if(hashedPass!==userPass){
            throw new Error('Incorrect Password')
        }
    
        const token=JWT.sign({id:user.id,enail:user.email},JWT_SECRET)
        return token;

    }
}

export default UserService