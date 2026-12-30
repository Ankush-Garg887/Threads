import "dotenv/config";
import express from 'express'
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { prismaClient } from './lib/db';

async function init(){
    const app=express()
    const PORT=Number(process.env.PORT) || 8000

    app.use(express.json())
    const gqlServer=new ApolloServer({
        // Schema
        typeDefs:`
            type Query{
                hello:String
                say(name:String):String
            }
            type Mutation{
                createUser(firstName:String!,lastName:String!,email:String!,password:String! ):Boolean
            }
        `,
        // Actual functions
        resolvers:{
            Query:{
                hello:()=>`Hey there, From dev`,
                say:(_,{name}:{name:string})=>`Hey ${name}`
            },
            Mutation:{
                createUser:async (_,{firstName,lastName,email,password}:{firstName: string ;lastName: string;email:string;password:string})=>{
                    await prismaClient.user.create({
                        data:{
                            email,
                            firstName,
                            lastName,
                            password,
                            salt:'randomsalt',
                        }
                    });
                    return true; 
                }
            }
        }
    })
    await gqlServer.start()
    app.get('/',(req,resp)=>{
        resp.json('Server is Running');
    })

    app.use('/graphql',expressMiddleware(gqlServer))
    app.listen(8000,()=>console.log("Server running"))
}

init()

