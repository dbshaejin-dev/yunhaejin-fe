import { Children, isValidElement, type ReactNode } from "react";

interface SideLayoutProps {
	children: ReactNode;
}

function SideLayoutSidebar({ children }: { children: ReactNode }) {
	return (
		<aside className="w-fit min-h-screen bg-gray-100 border-r border-gray-200 p-4">
			{children}
		</aside>
	);
}

function SideLayoutContent({ children }: { children: ReactNode }) {
	return (
		<main className="flex-1 min-w-0 p-8 overflow-x-hidden">{children}</main>
	);
}

export function SideLayout({ children }: SideLayoutProps) {
	let sidebar: ReactNode = null;
	let content: ReactNode = null;

	Children.forEach(children, (child) => {
		if (isValidElement(child)) {
			if (child.type === SideLayoutSidebar) {
				sidebar = child;
			} else if (child.type === SideLayoutContent) {
				content = child;
			}
		}
	});

	return (
		<div className="flex min-h-screen w-full flex-row overflow-hidden">
			{sidebar}
			{content}
		</div>
	);
}

SideLayout.Sidebar = SideLayoutSidebar;
SideLayout.Content = SideLayoutContent;
