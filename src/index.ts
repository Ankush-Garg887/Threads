import express from 'express'
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';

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
        `,
        // Actual functions
        resolvers:{
            Query:{
                hello:()=>`Hey there, From dev`,
                say:(_,{name}:{name:string})=>`Hey ${name}`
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

