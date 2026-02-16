import { Router, Request, Response, NextFunction } from 'express'
import { k8sClient } from '../kubernetes/client'

export const kubernetesRouter = Router()

/**
 * GET /api/cluster
 * Get cluster connection info
 */
kubernetesRouter.get('/cluster', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const clusterInfo = await k8sClient.getClusterInfo()
		res.json(clusterInfo)
	} catch (error) {
		next(error)
	}
})

/**
 * GET /api/namespaces
 * List all namespaces
 */
kubernetesRouter.get('/namespaces', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const namespaces = await k8sClient.listNamespaces()
		res.json({ namespaces, count: namespaces.length })
	} catch (error) {
		next(error)
	}
})

/**
 * GET /api/pods?namespace=default
 * List pods in a namespace
 */
kubernetesRouter.get('/pods', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const namespace = (req.query.namespace as string) || 'default'
		const pods = await k8sClient.listPods(namespace)
		res.json({ pods, count: pods.length, namespace })
	} catch (error) {
		next(error)
	}
})

/**
 * GET /api/pods/:name?namespace=default
 * Get detailed pod information
 */
kubernetesRouter.get('/pods/:name', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { name } = req.params
		const namespace = (req.query.namespace as string) || 'default'
		const pod = await k8sClient.getPodDetails(name, namespace)
		res.json(pod)
	} catch (error) {
		next(error)
	}
})

/**
 * GET /api/deployments?namespace=default
 * List deployments in a namespace
 */
kubernetesRouter.get('/deployments', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const namespace = (req.query.namespace as string) || 'default'
		const deployments = await k8sClient.listDeployments(namespace)
		res.json({ deployments, count: deployments.length, namespace })
	} catch (error) {
		next(error)
	}
})

/**
 * GET /api/services?namespace=default
 * List services in a namespace
 */
kubernetesRouter.get('/services', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const namespace = (req.query.namespace as string) || 'default'
		const services = await k8sClient.listServices(namespace)
		res.json({ services, count: services.length, namespace })
	} catch (error) {
		next(error)
	}
})

/**
 * GET /api/nodes
 * List all nodes
 */
kubernetesRouter.get('/nodes', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const nodes = await k8sClient.listNodes()
		res.json({ nodes, count: nodes.length })
	} catch (error) {
		next(error)
	}
})
