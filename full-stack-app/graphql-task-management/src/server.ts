import { ApolloServer } from '@apollo/server'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import { expressMiddleware } from '@as-integrations/express5'

import express from 'express'
import cors from 'cors'
import { createServer } from 'node:http'

import { typeDefs } from './graphql/typeDefs.js'
import { resolvers } from './graphql/resolver.js'
import { createTaskLoaders } from './loaders/task.loader.js'

async function startServer(): Promise<void> {
  const app = express()
  const httpServer = createServer(app) //* why this parameter

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  })

  await server.start()

  app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async () => {
        const loaders = createTaskLoaders()
        return {
          loaders,
        }
      },
    }),
  )

  const PORT = Number(process.env.PORT) || 4000

  await new Promise<void>((resolve, reject) => {
    httpServer.once('error', reject)
    httpServer.listen(PORT, resolve)
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`)
  })
}

startServer().catch((error: unknown) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})


