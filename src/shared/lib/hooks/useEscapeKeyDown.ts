import { useEffect } from "react";

/**
 * Escape 키를 눌렀을 때 콜백을 실행하는 훅
 */
export const useEscapeKeyDown = (handler: (event: KeyboardEvent) => void) => {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				handler(event);
			}
		};

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [handler]);
};
