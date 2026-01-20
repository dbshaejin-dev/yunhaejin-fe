import type { ReactNode } from "react";

interface SidebarProps {
	children?: ReactNode;
}

export function Sidebar({ children }: SidebarProps) {
	return (
		<aside className="w-64 min-h-screen bg-gray-100 border-r border-gray-200 p-4">
			{children}
		</aside>
	);
}
