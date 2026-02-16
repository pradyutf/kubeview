import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { errorHandler } from './middleware/errorHandler'
import { kubernetesRouter } from './routes/kubernetes'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5501

// Middleware
app.use(cors({
	origin: process.env.FRONTEND_URL || 'http://localhost:3000',
	credentials: true
}))
app.use(express.json())

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
	res.json({ status: 'ok', message: 'KubeView Backend API is running' })
})

// API routes
app.use('/api', kubernetesRouter)

// 404 handler
app.use((req: Request, res: Response) => {
	res.status(404).json({ error: 'Route not found' })
})

// Error handling middleware
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
	console.log(`🚀 KubeView Backend running on port ${PORT}`)
	console.log(`📡 Health check: http://localhost:${PORT}/health`)
	console.log(`🔗 API base: http://localhost:${PORT}/api`)
})
