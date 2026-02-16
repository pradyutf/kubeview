'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Box, Container, Boxes, Globe, Heart, Calendar, Diamond, Settings, Plus } from 'lucide-react'

const navItems = [
	{ href: '/', label: 'Dashboard', icon: LayoutDashboard },
	{ href: '/namespaces', label: 'Namespaces', icon: Box },
	{ href: '/pods', label: 'Pods', icon: Container },
	{ href: '/deployments', label: 'Deployments', icon: Boxes },
	{ href: '/services', label: 'Services', icon: Globe },
]

const sidebarIcons = [
	{ icon: Heart, active: true },
	{ icon: Calendar, active: false },
	{ icon: Diamond, active: false },
	{ icon: Settings, active: false },
]

export function Sidebar() {
	const pathname = usePathname()

	return (
		<div className="flex h-screen">
			{/* Icon Sidebar */}
			<div className="w-20 bg-black border-r border-border flex flex-col items-center py-8 gap-6">
				{/* Logo */}
				<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
					<span className="text-black font-bold text-xl">K</span>
				</div>

				{/* Icons */}
				{sidebarIcons.map((item, idx) => {
					const Icon = item.icon
					return (
						<button
							key={idx}
							className={cn(
								'w-12 h-12 rounded-xl flex items-center justify-center transition-colors',
								item.active ? 'bg-card text-foreground' : 'text-muted hover:text-foreground hover:bg-card/50'
							)}
						>
							<Icon className="w-5 h-5" />
						</button>
					)
				})}

				{/* Add button at bottom */}
				<button className="w-12 h-12 rounded-xl flex items-center justify-center text-muted hover:text-foreground hover:bg-card/50 transition-colors mt-auto">
					<Plus className="w-5 h-5" />
				</button>
			</div>

			{/* Main Sidebar */}
			<div className="w-72 bg-card border-r border-border flex flex-col py-10 px-6">
				{/* User Info */}
				<div className="mb-10">
					<div className="flex items-center gap-3 mb-1">
						<div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-green to-neon-blue" />
						<div>
							<p className="font-semibold">Bogdan Nikitin</p>
							<p className="text-sm text-muted">@Nixtio</p>
						</div>
					</div>
				</div>

				{/* Navigation */}
				<nav className="flex-1 space-y-2">
					{navItems.map((item) => {
						const Icon = item.icon
						const isActive = pathname === item.href

						return (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									'flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-medium transition-all',
									isActive
										? 'bg-foreground text-background'
										: 'text-muted hover:text-foreground hover:bg-card-hover'
								)}
							>
								<Icon className="w-5 h-5" strokeWidth={2.5} />
								{item.label}
							</Link>
						)
					})}
				</nav>

				{/* Footer - Connection Status */}
				<div className="pt-6 border-t border-border">
					<div className="flex items-center gap-3 px-5 py-3">
						<div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
						<span className="text-sm text-muted">Cluster Connected</span>
					</div>
				</div>
			</div>
		</div>
	)
}
