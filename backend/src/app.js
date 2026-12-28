import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { getRootStatus } from './controllers/healthController.js'
import apiRoutes from './routes/index.js'
import { notFoundMiddleware } from './middleware/notFoundMiddleware.js'
import { errorMiddleware } from './middleware/errorMiddleware.js'

const app = express()

// Apply HTTP security headers (disables X-Powered-By, adds nosniff, etc.)
app.use(helmet())

// Allow only explicitly configured frontend origins
const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser clients (e.g., curl, server-to-server) with no Origin header
    if (!origin) {
      return callback(null, true)
    }

    if (env.allowedOrigins.includes(origin)) {
      return callback(null, true)
    }

    // Do not grant Access-Control-Allow-Origin to unauthorized origins
    return callback(null, false)
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}

app.use(cors(corsOptions))

// Body parsing with conservative size limits
app.use(express.json({ limit: '100kb' }))
app.use(express.urlencoded({ extended: true, limit: '100kb' }))

// HTTP request logging (omitted during automated tests for clean output)
if (env.nodeEnv === 'development') {
  app.use(morgan('dev'))
} else if (env.nodeEnv === 'production') {
  app.use(morgan('combined'))
}

// Root status endpoint
app.get('/', getRootStatus)

// Versioned API routes
app.use('/api/v1', apiRoutes)

// Fallback 404 handler and centralized error handler
app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app
