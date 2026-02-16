import { api } from '@/lib/api'
import { ArrowRight, Box, Container, Boxes, Globe, Activity } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 5

async function getStats() {
	try {
		const [clusterInfo, namespaces] = await Promise.all([
			api.getClusterInfo(),
			api.getNamespaces(),
		])
		const pods = await api.getPods('default')

		return {
			clusterInfo,
			namespaceCount: namespaces.length,
			podCount: pods.length,
		}
	} catch (error) {
		return null
	}
}

export default async function HomePage() {
	const stats = await getStats()

	if (!stats) {
		return (
			<div className="min-h-screen bg-background flex items-center justify-center p-8">
				<div className="max-w-md text-center">
					<h2 className="text-2xl font-bold mb-4">Connection Error</h2>
					<p className="text-muted">Unable to connect to Kubernetes cluster</p>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-background px-32 py-20">
			{/* Header */}
			<div className="flex items-center justify-between mb-20">
				<div>
					<h1 className="text-6xl font-bold tracking-tight mb-4">CHECK BOX</h1>
					<p className="text-muted text-lg">
						Connected to <span className="text-neon-green">{stats.clusterInfo.clusterName}</span>
					</p>
				</div>

				<div className="flex items-center gap-4">
					<div className="w-2.5 h-2.5 rounded-full bg-neon-green animate-pulse" />
					<span className="text-sm text-muted">Live</span>
				</div>
			</div>

			{/* Bento Grid */}
			<div className="grid grid-cols-12 gap-8">
				{/* Namespaces */}
				<Link href="/namespaces" className="col-span-12 md:col-span-6 lg:col-span-5 group">
					<div className="bg-card border border-border hover:border-neon-green/50 rounded-3xl p-12 h-full transition-all relative overflow-hidden">
						<div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl" />
						<div className="relative">
							<div className="flex items-start justify-between mb-12">
								<div>
									<p className="text-xs text-muted uppercase tracking-wider font-bold mb-6">NAMESPACES</p>
									<div className="text-8xl font-bold mb-6">{stats.namespaceCount}</div>
									<p className="text-base text-muted">Active namespaces in cluster</p>
								</div>
								<Box className="w-12 h-12 text-neon-green" strokeWidth={2} />
							</div>
							
							<div className="flex items-center gap-3 text-neon-green group-hover:gap-4 transition-all">
								<span className="text-sm font-bold">View All</span>
								<ArrowRight className="w-5 h-5" />
							</div>
						</div>
					</div>
				</Link>

				{/* Pods */}
				<Link href="/pods" className="col-span-12 md:col-span-6 lg:col-span-4 group">
					<div className="bg-card border border-border hover:border-neon-orange/50 rounded-3xl p-12 h-full transition-all relative overflow-hidden">
						<div className="absolute top-0 right-0 w-48 h-48 bg-neon-orange/5 rounded-full blur-3xl" />
						<div className="relative">
							<div className="flex items-start justify-between mb-12">
								<div>
									<p className="text-xs text-muted uppercase tracking-wider font-bold mb-6">PODS</p>
									<div className="text-7xl font-bold mb-6">{stats.podCount}</div>
									<p className="text-base text-muted">Running pods</p>
								</div>
								<Container className="w-12 h-12 text-neon-orange" strokeWidth={2} />
							</div>
							
							<div className="flex items-center gap-3 text-neon-orange group-hover:gap-4 transition-all">
								<span className="text-sm font-bold">Monitor</span>
								<ArrowRight className="w-5 h-5" />
							</div>
						</div>
					</div>
				</Link>

				{/* Cluster Status */}
				<div className="col-span-12 md:col-span-6 lg:col-span-3">
					<div className="bg-card border border-border rounded-3xl p-10 h-full">
						<div className="flex items-center gap-3 mb-8">
							<Activity className="w-6 h-6 text-neon-blue" />
							<p className="text-xs text-muted uppercase tracking-wider font-bold">STATUS</p>
						</div>
						<div className="space-y-6">
							<div>
								<div className="flex justify-between mb-3">
									<span className="text-xs text-muted">CPU</span>
									<span className="text-xs font-bold">34%</span>
								</div>
								<div className="h-2.5 bg-border rounded-full overflow-hidden">
									<div className="h-full bg-neon-green rounded-full" style={{ width: '34%' }} />
								</div>
							</div>
							<div>
								<div className="flex justify-between mb-3">
									<span className="text-xs text-muted">Memory</span>
									<span className="text-xs font-bold">56%</span>
								</div>
								<div className="h-2.5 bg-border rounded-full overflow-hidden">
									<div className="h-full bg-neon-orange rounded-full" style={{ width: '56%' }} />
								</div>
							</div>
							<div>
								<div className="flex justify-between mb-3">
									<span className="text-xs text-muted">Storage</span>
									<span className="text-xs font-bold">78%</span>
								</div>
								<div className="h-2.5 bg-border rounded-full overflow-hidden">
									<div className="h-full bg-neon-blue rounded-full" style={{ width: '78%' }} />
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Coming Soon - Deployments */}
				<div className="col-span-12 md:col-span-6 lg:col-span-4">
					<div className="bg-card border border-border rounded-3xl p-10 h-full opacity-40">
						<div className="flex items-start justify-between">
							<div>
								<p className="text-xs text-muted uppercase tracking-wider font-bold mb-6">DEPLOYMENTS</p>
								<div className="text-6xl font-bold mb-4">—</div>
								<p className="text-xs text-muted">Phase 3</p>
							</div>
							<Boxes className="w-10 h-10 text-muted" strokeWidth={2} />
						</div>
					</div>
				</div>

				{/* Coming Soon - Services */}
				<div className="col-span-12 md:col-span-6 lg:col-span-4">
					<div className="bg-card border border-border rounded-3xl p-10 h-full opacity-40">
						<div className="flex items-start justify-between">
							<div>
								<p className="text-xs text-muted uppercase tracking-wider font-bold mb-6">SERVICES</p>
								<div className="text-6xl font-bold mb-4">—</div>
								<p className="text-xs text-muted">Phase 3</p>
							</div>
							<Globe className="w-10 h-10 text-muted" strokeWidth={2} />
						</div>
					</div>
				</div>

				{/* Info Card */}
				<div className="col-span-12 md:col-span-6 lg:col-span-4">
					<div className="bg-card border border-border rounded-3xl p-10 h-full">
						<p className="text-xs text-muted uppercase tracking-wider font-bold mb-8">CLUSTER INFO</p>
						<div className="space-y-6">
							<div>
								<p className="text-xs text-muted mb-2">Context</p>
								<p className="text-base font-mono font-bold">{stats.clusterInfo.context}</p>
							</div>
							<div>
								<p className="text-xs text-muted mb-2">Server</p>
								<p className="text-xs font-mono break-all text-muted">{stats.clusterInfo.server}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
