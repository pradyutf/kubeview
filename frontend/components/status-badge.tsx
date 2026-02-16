import { cn } from '@/lib/utils'

interface StatusBadgeProps {
	status: string
	className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
	const getStatusStyle = (status: string) => {
		const normalized = status.toLowerCase()
		if (normalized === 'running' || normalized === 'active') {
			return 'bg-neon-green/20 text-neon-green border-neon-green/30'
		}
		if (normalized === 'pending') {
			return 'bg-neon-orange/20 text-neon-orange border-neon-orange/30'
		}
		if (normalized.includes('fail') || normalized.includes('error')) {
			return 'bg-danger/20 text-danger border-danger/30'
		}
		return 'bg-muted/20 text-muted border-muted/30'
	}

	return (
		<span
			className={cn(
				'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border backdrop-blur-sm',
				getStatusStyle(status),
				className
			)}
		>
			<span className={cn('w-1.5 h-1.5 rounded-full', status.toLowerCase() === 'running' ? 'bg-neon-green' : status.toLowerCase() === 'pending' ? 'bg-neon-orange' : 'bg-muted')} />
			{status.toUpperCase()}
		</span>
	)
}
