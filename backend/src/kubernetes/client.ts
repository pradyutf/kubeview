import * as k8s from '@kubernetes/client-node'

class KubernetesClient {
	private kc: k8s.KubeConfig
	private coreV1Api: k8s.CoreV1Api
	private appsV1Api: k8s.AppsV1Api

	constructor() {
		this.kc = new k8s.KubeConfig()
		
		// Load kubeconfig from default location or environment variable
		if (process.env.KUBECONFIG_PATH) {
			this.kc.loadFromFile(process.env.KUBECONFIG_PATH)
		} else {
			this.kc.loadFromDefault()
		}

		this.coreV1Api = this.kc.makeApiClient(k8s.CoreV1Api)
		this.appsV1Api = this.kc.makeApiClient(k8s.AppsV1Api)
	}

	/**
	 * Get cluster information
	 */
	async getClusterInfo() {
		try {
			const currentContext = this.kc.getCurrentContext()
			const cluster = this.kc.getCurrentCluster()
			
			return {
				connected: true,
				context: currentContext,
				clusterName: cluster?.name || 'unknown',
				server: cluster?.server || 'unknown'
			}
		} catch (error) {
			throw new Error(`Failed to get cluster info: ${error}`)
		}
	}

	/**
	 * List all namespaces
	 */
	async listNamespaces() {
		try {
			const response = await this.coreV1Api.listNamespace()
			
			return response.body.items.map(ns => ({
				name: ns.metadata?.name || '',
				status: ns.status?.phase || 'Unknown',
				createdAt: ns.metadata?.creationTimestamp || null,
				labels: ns.metadata?.labels || {}
			}))
		} catch (error) {
			throw new Error(`Failed to list namespaces: ${error}`)
		}
	}

	/**
	 * List pods in a namespace
	 */
	async listPods(namespace: string = 'default') {
		try {
			const response = await this.coreV1Api.listNamespacedPod(namespace)
			
			return response.body.items.map(pod => {
				const containerStatuses = pod.status?.containerStatuses || []
				const readyContainers = containerStatuses.filter(c => c.ready).length
				const totalContainers = containerStatuses.length

				return {
					name: pod.metadata?.name || '',
					namespace: pod.metadata?.namespace || namespace,
					status: pod.status?.phase || 'Unknown',
					ready: `${readyContainers}/${totalContainers}`,
					restarts: containerStatuses.reduce((sum, c) => sum + c.restartCount, 0),
					age: this.calculateAge(pod.metadata?.creationTimestamp),
					node: pod.spec?.nodeName || 'N/A',
					ip: pod.status?.podIP || 'N/A'
				}
			})
		} catch (error) {
			throw new Error(`Failed to list pods in namespace ${namespace}: ${error}`)
		}
	}

	/**
	 * Get detailed pod information
	 */
	async getPodDetails(name: string, namespace: string = 'default') {
		try {
			const response = await this.coreV1Api.readNamespacedPod(name, namespace)
			const pod = response.body

			return {
				name: pod.metadata?.name || '',
				namespace: pod.metadata?.namespace || namespace,
				status: pod.status?.phase || 'Unknown',
				ip: pod.status?.podIP || 'N/A',
				node: pod.spec?.nodeName || 'N/A',
				createdAt: pod.metadata?.creationTimestamp,
				labels: pod.metadata?.labels || {},
				annotations: pod.metadata?.annotations || {},
				containers: pod.spec?.containers.map(c => ({
					name: c.name,
					image: c.image,
					ports: c.ports || [],
					resources: c.resources || {}
				})) || [],
				conditions: pod.status?.conditions || []
			}
		} catch (error) {
			throw new Error(`Failed to get pod details for ${name}: ${error}`)
		}
	}

	/**
	 * List deployments in a namespace
	 */
	async listDeployments(namespace: string = 'default') {
		try {
			const response = await this.appsV1Api.listNamespacedDeployment(namespace)
			
			return response.body.items.map(deploy => ({
				name: deploy.metadata?.name || '',
				namespace: deploy.metadata?.namespace || namespace,
				ready: `${deploy.status?.readyReplicas || 0}/${deploy.spec?.replicas || 0}`,
				upToDate: deploy.status?.updatedReplicas || 0,
				available: deploy.status?.availableReplicas || 0,
				age: this.calculateAge(deploy.metadata?.creationTimestamp)
			}))
		} catch (error) {
			throw new Error(`Failed to list deployments in namespace ${namespace}: ${error}`)
		}
	}

	/**
	 * List services in a namespace
	 */
	async listServices(namespace: string = 'default') {
		try {
			const response = await this.coreV1Api.listNamespacedService(namespace)
			
			return response.body.items.map(svc => ({
				name: svc.metadata?.name || '',
				namespace: svc.metadata?.namespace || namespace,
				type: svc.spec?.type || 'ClusterIP',
				clusterIP: svc.spec?.clusterIP || 'None',
				externalIP: svc.status?.loadBalancer?.ingress?.[0]?.ip || 'N/A',
				ports: svc.spec?.ports?.map(p => `${p.port}/${p.protocol}`) || [],
				age: this.calculateAge(svc.metadata?.creationTimestamp)
			}))
		} catch (error) {
			throw new Error(`Failed to list services in namespace ${namespace}: ${error}`)
		}
	}

	/**
	 * List all nodes in the cluster
	 */
	async listNodes() {
		try {
			const response = await this.coreV1Api.listNode()
			
			return response.body.items.map(node => {
				const readyCondition = node.status?.conditions?.find(c => c.type === 'Ready')
				
				return {
					name: node.metadata?.name || '',
					status: readyCondition?.status === 'True' ? 'Ready' : 'NotReady',
					roles: this.getNodeRoles(node.metadata?.labels || {}),
					age: this.calculateAge(node.metadata?.creationTimestamp),
					version: node.status?.nodeInfo?.kubeletVersion || 'Unknown',
					osImage: node.status?.nodeInfo?.osImage || 'Unknown',
					capacity: {
						cpu: node.status?.capacity?.cpu || '0',
						memory: node.status?.capacity?.memory || '0'
					}
				}
			})
		} catch (error) {
			throw new Error(`Failed to list nodes: ${error}`)
		}
	}

	/**
	 * Helper: Calculate age from timestamp
	 */
	private calculateAge(timestamp: string | Date | undefined): string {
		if (!timestamp) return 'Unknown'

		const created = new Date(timestamp)
		const now = new Date()
		const diffMs = now.getTime() - created.getTime()
		
		const minutes = Math.floor(diffMs / 60000)
		const hours = Math.floor(minutes / 60)
		const days = Math.floor(hours / 24)

		if (days > 0) return `${days}d`
		if (hours > 0) return `${hours}h`
		if (minutes > 0) return `${minutes}m`
		return '<1m'
	}

	/**
	 * Helper: Extract node roles from labels
	 */
	private getNodeRoles(labels: { [key: string]: string }): string {
		const roles: string[] = []
		
		if (labels['node-role.kubernetes.io/control-plane'] || labels['node-role.kubernetes.io/master']) {
			roles.push('control-plane')
		}
		
		Object.keys(labels).forEach(key => {
			if (key.startsWith('node-role.kubernetes.io/') && key !== 'node-role.kubernetes.io/control-plane') {
				const role = key.replace('node-role.kubernetes.io/', '')
				if (role && role !== 'master') roles.push(role)
			}
		})

		return roles.length > 0 ? roles.join(',') : 'worker'
	}
}

// Singleton instance
export const k8sClient = new KubernetesClient()
