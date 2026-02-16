const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5501/api'

// Toggle this to use mock data (true) or real API (false)
const USE_MOCK_DATA = true

export interface Namespace {
	name: string
	status: string
	createdAt: string | null
	labels: Record<string, string>
}

export interface Pod {
	name: string
	namespace: string
	status: string
	ready: string
	restarts: number
	age: string
	node: string
	ip: string
}

export interface ClusterInfo {
	connected: boolean
	context: string
	clusterName: string
	server: string
}

// Mock data
const mockClusterInfo: ClusterInfo = {
	connected: true,
	context: 'docker-desktop',
	clusterName: 'docker-desktop',
	server: 'https://kubernetes.docker.internal:6443'
}

const mockNamespaces: Namespace[] = [
	{ name: 'default', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: {} },
	{ name: 'kube-system', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: { 'kubernetes.io/metadata.name': 'kube-system' } },
	{ name: 'kube-public', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: {} },
	{ name: 'kube-node-lease', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: {} },
	{ name: 'production', status: 'Active', createdAt: '2024-02-01T10:00:00Z', labels: { 'env': 'prod', 'team': 'platform' } },
	{ name: 'staging', status: 'Active', createdAt: '2024-02-01T10:00:00Z', labels: { 'env': 'staging' } },
]

const mockPods: Pod[] = [
	{ name: 'nginx-deployment-7d64c9b', namespace: 'default', status: 'Running', ready: '1/1', restarts: 0, age: '2h', node: 'docker-desktop', ip: '10.1.0.45' },
	{ name: 'redis-master-abc123', namespace: 'default', status: 'Running', ready: '1/1', restarts: 0, age: '5h', node: 'docker-desktop', ip: '10.1.0.46' },
	{ name: 'api-server-xyz789', namespace: 'default', status: 'Pending', ready: '0/1', restarts: 1, age: '10m', node: 'docker-desktop', ip: '10.1.0.47' },
	{ name: 'coredns-5d78c9f8d', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.10' },
	{ name: 'etcd-docker-desktop', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.11' },
	{ name: 'kube-apiserver-docker', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.12' },
	{ name: 'kube-proxy-abcd', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.13' },
	{ name: 'web-frontend-12345', namespace: 'production', status: 'Running', ready: '2/2', restarts: 0, age: '1d', node: 'docker-desktop', ip: '10.1.0.50' },
]

export const api = {
	async getClusterInfo(): Promise<ClusterInfo> {
		if (USE_MOCK_DATA) {
			return mockClusterInfo
		}
		const res = await fetch(`${API_BASE_URL}/cluster`)
		if (!res.ok) throw new Error('Failed to fetch cluster info')
		return res.json()
	},

	async getNamespaces(): Promise<Namespace[]> {
		if (USE_MOCK_DATA) {
			return mockNamespaces
		}
		const res = await fetch(`${API_BASE_URL}/namespaces`)
		if (!res.ok) throw new Error('Failed to fetch namespaces')
		const data = await res.json()
		return data.namespaces
	},

	async getPods(namespace: string = 'default'): Promise<Pod[]> {
		if (USE_MOCK_DATA) {
			return mockPods.filter(p => p.namespace === namespace)
		}
		const res = await fetch(`${API_BASE_URL}/pods?namespace=${namespace}`)
		if (!res.ok) throw new Error('Failed to fetch pods')
		const data = await res.json()
		return data.pods
	},
}
