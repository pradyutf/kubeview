import { api } from '@/lib/api'
import { StatusBadge } from '@/components/status-badge'
import { ArrowLeft, Box } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 5

export default async function NamespacesPage() {
	const namespaces = await api.getNamespaces()

	return (
		<div className="min-h-screen bg-background px-32 py-20">
			{/* Header */}
			<div className="mb-16">
				<Link href="/" className="inline-flex items-center gap-3 text-muted hover:text-foreground transition-colors mb-10">
					<ArrowLeft className="w-5 h-5" />
					<span className="text-sm font-medium">Back to Dashboard</span>
				</Link>
				<h1 className="text-6xl font-bold mb-5">NAMESPACES</h1>
				<p className="text-muted text-lg">
					Total: <span className="text-neon-green font-bold">{namespaces.length}</span> namespaces in cluster
				</p>
			</div>

			{/* Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				{namespaces.map((ns) => (
					<Link key={ns.name} href={`/pods?namespace=${ns.name}`}>
						<div className="bg-card border border-border hover:border-neon-green/50 rounded-3xl p-10 h-full transition-all group">
							<div className="flex items-start justify-between mb-8">
								<div className="w-14 h-14 bg-neon-green/10 rounded-2xl flex items-center justify-center group-hover:bg-neon-green/20 transition-colors">
									<Box className="w-7 h-7 text-neon-green" strokeWidth={2} />
								</div>
								<StatusBadge status={ns.status} />
							</div>
							
							<h3 className="text-2xl font-bold mb-6 group-hover:text-neon-green transition-colors">{ns.name}</h3>
							
							{Object.keys(ns.labels).length > 0 && (
								<div className="pt-6 border-t border-border">
									<p className="text-xs text-muted uppercase tracking-wider mb-4">Labels</p>
									<div className="flex flex-wrap gap-2">
										{Object.entries(ns.labels).slice(0, 2).map(([key]) => (
											<span key={key} className="text-xs px-3 py-2 bg-border rounded-lg text-muted font-medium">
												{key}
											</span>
										))}
										{Object.keys(ns.labels).length > 2 && (
											<span className="text-xs px-3 py-2 text-muted">
												+{Object.keys(ns.labels).length - 2}
											</span>
										)}
									</div>
								</div>
							)}
						</div>
					</Link>
				))}
			</div>
		</div>
	)
}
