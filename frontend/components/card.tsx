import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface CardProps {
	children: ReactNode
	className?: string
	hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
	return (
		<div
			className={cn(
				'bg-card border border-border rounded-2xl p-8',
				hover && 'transition-all hover:border-neon-green/30 cursor-pointer',
				className
			)}
		>
			{children}
		</div>
	)
}

interface CardHeaderProps {
	children: ReactNode
	className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
	return <div className={cn('mb-6', className)}>{children}</div>
}

interface CardTitleProps {
	children: ReactNode
	className?: string
}

export function CardTitle({ children, className }: CardTitleProps) {
	return (
		<h3 className={cn('text-xs font-bold uppercase tracking-wider text-foreground', className)}>
			{children}
		</h3>
	)
}

interface CardContentProps {
	children: ReactNode
	className?: string
}

export function CardContent({ children, className }: CardContentProps) {
	return <div className={cn(className)}>{children}</div>
}
