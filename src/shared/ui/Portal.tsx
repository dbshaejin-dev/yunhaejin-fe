import type { ReactNode } from "react";
import { createPortal } from "react-dom";

interface PortalProps {
	children: ReactNode;
	isOpen: boolean;
}

export function Portal({ children, isOpen }: PortalProps) {
	if (!isOpen) {
		return null;
	}

	const portalRoot = document.getElementById("portal") || document.body;

	return createPortal(children, portalRoot);
}
