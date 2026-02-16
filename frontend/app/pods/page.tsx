import { api } from '@/lib/api'
import { StatusBadge } from '@/components/status-badge'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 5

interface PodsPageProps {
	searchParams: Promise<{ namespace?: string }>
}

export default async function PodsPage({ searchParams }: PodsPageProps) {
	const params = await searchParams
	const namespace = params.namespace || 'default'
	const pods = await api.getPods(namespace)

	return (
		<div className="min-h-screen bg-background px-32 py-20">
			{/* Header */}
			<div className="mb-16">
				<Link href="/namespaces" className="inline-flex items-center gap-3 text-muted hover:text-foreground transition-colors mb-10">
					<ArrowLeft className="w-5 h-5" />
					<span className="text-sm font-medium">Back to Namespaces</span>
				</Link>
				<h1 className="text-6xl font-bold mb-5">PODS</h1>
				<p className="text-muted text-lg">
					Namespace: <span className="text-neon-orange font-bold">{namespace}</span> · {pods.length} total pods
				</p>
			</div>

			{/* Table */}
			<div className="bg-card border border-border rounded-3xl overflow-hidden">
				<table className="w-full">
					<thead className="border-b border-border bg-card-hover">
						<tr className="text-left">
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">NAME</th>
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">STATUS</th>
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">READY</th>
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">RESTARTS</th>
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">AGE</th>
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">NODE</th>
							<th className="px-10 py-6 text-xs font-bold text-muted uppercase tracking-wider">IP ADDRESS</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-border">
						{pods.length === 0 ? (
							<tr>
								<td colSpan={7} className="px-10 py-24 text-center">
									<p className="text-muted text-lg">No pods in this namespace</p>
									<p className="text-muted text-sm mt-2">Try selecting a different namespace</p>
								</td>
							</tr>
						) : (
							pods.map((pod) => (
								<tr key={pod.name} className="hover:bg-card-hover transition-colors">
									<td className="px-10 py-6 font-bold text-sm">{pod.name}</td>
									<td className="px-10 py-6">
										<StatusBadge status={pod.status} />
									</td>
									<td className="px-10 py-6">
										<span className="px-3 py-2 bg-border rounded-lg text-xs font-mono font-medium">{pod.ready}</span>
									</td>
									<td className="px-10 py-6">
										<span className="px-3 py-2 bg-border rounded-lg text-xs font-mono font-medium">{pod.restarts}</span>
									</td>
									<td className="px-10 py-6 text-muted font-mono text-sm">{pod.age}</td>
									<td className="px-10 py-6 text-muted font-mono text-sm">{pod.node}</td>
									<td className="px-10 py-6 text-muted font-mono text-sm">{pod.ip}</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	)
}
