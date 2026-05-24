import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import { PrismaClient } from '@prisma/client'
import dotenv from 'dotenv'

dotenv.config()

const prisma = new PrismaClient()
const fastify = Fastify({
  logger: true
})

// Start server function
const start = async () => {
  try {
    // Register plugins
    await fastify.register(cors, {
      origin: process.env.CORS_ORIGIN || 'http://localhost:3000'
    })

    await fastify.register(helmet)

    await fastify.register(rateLimit, {
      max: 100,
      timeWindow: '1 minute'
    })

    // Swagger documentation
    await fastify.register(swagger, {
      swagger: {
        info: {
          title: 'Subscription Infrastructure API',
          description: 'API for subscription management',
          version: '1.0.0'
        }
      }
    })

    await fastify.register(swaggerUi, {
      routePrefix: '/docs'
    })

    // Health check route
    fastify.get('/health', async (request, reply) => {
      return { status: 'ok', timestamp: new Date().toISOString() }
    })

    // Subscription routes
    fastify.get('/api/subscriptions', async (request, reply) => {
      try {
        // Try to connect to database, fallback to mock data if unavailable
        const subscriptions = await prisma.subscription.findMany()
        return subscriptions
      } catch (error) {
        // Return mock data if database is not available
        console.log('Database not available, returning mock data')
        return [
          {
            id: 'mock-sub-1',
            userId: 'mock-user-1',
            tenantId: 'mock-tenant-1',
            status: 'ACTIVE',
            planId: 'mock-plan-1',
            planName: 'Basic Plan',
            price: 9.99,
            currency: 'USD',
            interval: 'month',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]
      }
    })

    // Mock user route
    fastify.get('/api/users', async (request, reply) => {
      try {
        const users = await prisma.user.findMany()
        return users
      } catch (error) {
        console.log('Database not available, returning mock users')
        return [
          {
            id: 'mock-user-1',
            email: 'demo@example.com',
            name: 'Demo User',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]
      }
    })

    await fastify.listen({ port: Number(process.env.PORT) || 3001, host: '0.0.0.0' })
    console.log('Server running on port', process.env.PORT || 3001)
    console.log('API Documentation available at http://localhost:3001/docs')
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
