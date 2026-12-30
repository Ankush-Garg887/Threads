import "dotenv/config";
import express from 'express'
import createApolloGraphqlServer from './graphql'
import { expressMiddleware } from '@as-integrations/express5';

async function init(){
    const app=express()
    const PORT=Number(process.env.PORT) || 8000

    app.use(express.json())
    
    app.get('/',(req,resp)=>{
        resp.json('Server is Running');
    })
    const gqlServer=await createApolloGraphqlServer();
    app.use('/graphql',expressMiddleware(gqlServer))
    app.listen(8000,()=>console.log("Server running"))
}

init()

