'use client'

import { ReactNode } from 'react'
import { Sidebar } from './sidebar'

interface DashboardLayoutProps {
	children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
	return (
		<div className="flex min-h-screen bg-background">
			<Sidebar />
			<main className="flex-1 p-16 overflow-auto">{children}</main>
		</div>
	)
}
