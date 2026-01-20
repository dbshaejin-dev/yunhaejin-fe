import { useEffect } from "react";

export const useScrollLock = (isLocked: boolean) => {
	useEffect(() => {
		if (isLocked) {
			// 현재 스크롤 위치 저장
			const scrollY = window.scrollY;
			document.body.style.position = "fixed";
			document.body.style.top = `-${scrollY}px`;
			document.body.style.width = "100%";

			return () => {
				// 스크롤 위치 복원
				document.body.style.position = "";
				document.body.style.top = "";
				document.body.style.width = "";
				window.scrollTo(0, scrollY);
			};
		}
	}, [isLocked]);
};
