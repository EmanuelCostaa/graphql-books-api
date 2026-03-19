import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { bookTypeDefs } from "./schema/bookSchema.js";
import { bookResolvers } from "./resolvers/bookResolvers.js";

const server = new ApolloServer({
  typeDefs: bookTypeDefs,
  resolvers: bookResolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Server running at ${url}`);
