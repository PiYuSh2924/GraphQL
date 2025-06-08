import dotenv from "dotenv"
import { connectDB } from "./database/db.js"
import {ApolloServer} from "@apollo/server"
import {startStandaloneServer} from "@apollo/server/standalone"
import { typeDefs } from "./graphql/schema.js"
import { resolvers } from "./graphql/resolver.js"

dotenv.config()

async function startServer() {
    await connectDB()
    const server = new ApolloServer({
        typeDefs,
        resolvers
    })

    const {url} = await startStandaloneServer(server, {
        listen: { port: 4000 }
    });     
    
    console.log(`🚀 Server ready at ${url}`);
}

startServer();