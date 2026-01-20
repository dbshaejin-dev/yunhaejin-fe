import type { ReactNode } from "react";
import { useEscapeKeyDown } from "../lib/hooks/useEscapeKeyDown";
import { useScrollLock } from "../lib/hooks/useScrollLock";
import { Portal } from "./Portal";

interface ModalProps {
	isOpen: boolean;
	close: () => void;
	children: ReactNode;
}

export function Modal({ isOpen, close, children }: ModalProps) {
	useEscapeKeyDown(close);
	useScrollLock(isOpen);

	return (
		<Portal isOpen={isOpen}>
			<div className="fixed inset-0 z-50 flex items-center justify-center">
				{/* Overlay */}
				<div
					className="absolute inset-0 bg-black/50"
					onClick={close}
					aria-hidden="true"
				/>
				{/* Modal Content */}
				<div className="relative z-10 bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
					{children}
				</div>
			</div>
		</Portal>
	);
}
