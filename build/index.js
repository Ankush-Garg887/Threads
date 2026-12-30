"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const server_1 = require("@apollo/server");
const express5_1 = require("@as-integrations/express5");
const db_1 = require("./lib/db");
async function init() {
    const app = (0, express_1.default)();
    const PORT = Number(process.env.PORT) || 8000;
    app.use(express_1.default.json());
    const gqlServer = new server_1.ApolloServer({
        // Schema
        typeDefs: `
            type Query{
                hello:String
                say(name:String):String
            }
            type Mutation{
                createUser(firstName:String!,lastName:String!,email:String!,password:String! ):Boolean
            }
        `,
        // Actual functions
        resolvers: {
            Query: {
                hello: () => `Hey there, From dev`,
                say: (_, { name }) => `Hey ${name}`
            },
            Mutation: {
                createUser: async (_, { firstName, lastName, email, password }) => {
                    await db_1.prismaClient.user.create({
                        data: {
                            email,
                            firstName,
                            lastName,
                            password,
                            salt: 'randomsalt',
                        }
                    });
                    return true;
                }
            }
        }
    });
    await gqlServer.start();
    app.get('/', (req, resp) => {
        resp.json('Server is Running');
    });
    app.use('/graphql', (0, express5_1.expressMiddleware)(gqlServer));
    app.listen(8000, () => console.log("Server running"));
}
init();
//# sourceMappingURL=index.js.map