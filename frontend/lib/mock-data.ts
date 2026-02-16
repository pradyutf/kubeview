// Mock data for testing UI without backend
export const mockClusterInfo = {
	connected: true,
	context: 'docker-desktop',
	clusterName: 'docker-desktop',
	server: 'https://kubernetes.docker.internal:6443'
}

export const mockNamespaces = [
	{ name: 'default', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: {} },
	{ name: 'kube-system', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: { 'kubernetes.io/metadata.name': 'kube-system' } },
	{ name: 'kube-public', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: {} },
	{ name: 'kube-node-lease', status: 'Active', createdAt: '2024-01-15T10:00:00Z', labels: {} },
	{ name: 'production', status: 'Active', createdAt: '2024-02-01T10:00:00Z', labels: { 'env': 'prod', 'team': 'platform' } },
	{ name: 'staging', status: 'Active', createdAt: '2024-02-01T10:00:00Z', labels: { 'env': 'staging' } },
]

export const mockPods = [
	{ name: 'nginx-deployment-7d64c9b', namespace: 'default', status: 'Running', ready: '1/1', restarts: 0, age: '2h', node: 'docker-desktop', ip: '10.1.0.45' },
	{ name: 'redis-master-abc123', namespace: 'default', status: 'Running', ready: '1/1', restarts: 0, age: '5h', node: 'docker-desktop', ip: '10.1.0.46' },
	{ name: 'api-server-xyz789', namespace: 'default', status: 'Pending', ready: '0/1', restarts: 1, age: '10m', node: 'docker-desktop', ip: '10.1.0.47' },
	{ name: 'coredns-5d78c9f8d', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.10' },
	{ name: 'etcd-docker-desktop', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.11' },
	{ name: 'kube-apiserver-docker', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.12' },
	{ name: 'kube-proxy-abcd', namespace: 'kube-system', status: 'Running', ready: '1/1', restarts: 0, age: '3d', node: 'docker-desktop', ip: '10.1.0.13' },
	{ name: 'web-frontend-12345', namespace: 'production', status: 'Running', ready: '2/2', restarts: 0, age: '1d', node: 'docker-desktop', ip: '10.1.0.50' },
]
