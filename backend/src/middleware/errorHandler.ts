import { Request, Response, NextFunction } from 'express'

export function errorHandler(
	error: Error,
	req: Request,
	res: Response,
	next: NextFunction
) {
	console.error('Error:', error.message)
	
	// Kubernetes API errors
	if (error.message.includes('Failed to')) {
		return res.status(500).json({
			error: 'Kubernetes API Error',
			message: error.message,
			details: 'Unable to communicate with Kubernetes cluster'
		})
	}

	// Generic error
	res.status(500).json({
		error: 'Internal Server Error',
		message: error.message
	})
}
