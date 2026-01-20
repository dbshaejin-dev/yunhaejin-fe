import type { GeolocationError } from "@entities/weather/lib/utils/getLocation";

interface LocationErrorProps {
	isLoading?: boolean;
	error?: GeolocationError;
	/** 선택된 위치가 있는지 여부 (선택된 위치가 있으면 에러를 표시하지 않음) */
	hasSelectedLocation?: boolean;
}

/**
 * 현재 위치 정보를 가져오는 중 발생한 에러를 표시하는 컴포넌트
 */
export function LocationError({
	isLoading,
	error,
	hasSelectedLocation = false,
}: LocationErrorProps) {
	// 선택된 위치가 있으면 에러를 표시하지 않음
	if (hasSelectedLocation) {
		return null;
	}

	const isPermissionDenied = error?.code === "PERMISSION_DENIED";

	// 로딩 중
	if (isLoading) {
		return (
			<div className="mt-4 p-3 bg-gray-50 rounded">
				<div className="text-sm text-gray-600">위치 정보를 가져오는 중...</div>
			</div>
		);
	}

	// 위치 권한 거부 에러
	if (isPermissionDenied) {
		return (
			<div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
				<div className="text-sm font-medium mb-1 text-yellow-800">
					위치 권한 필요
				</div>
				<div className="text-xs text-yellow-700">{error.message}</div>
			</div>
		);
	}

	// 기타 에러 (타임아웃, 위치 사용 불가 등)
	if (error && !isPermissionDenied) {
		return (
			<div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
				<div className="text-sm font-medium mb-1 text-red-800">
					위치 정보 오류
				</div>
				<div className="text-xs text-red-700">{error.message}</div>
			</div>
		);
	}

	return null;
}
