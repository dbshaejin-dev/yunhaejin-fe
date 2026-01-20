import { FavoriteCardList } from "@features/favorite";
import type { LocationInfo } from "@shared/model";

interface CustomLocationProps {
	selectedLocationInfo?: LocationInfo;
	currentLat?: number;
	currentLon?: number;
	locationSearch: string;
	onReset: () => void;
}

/**
 * 사용자 위치 정보 섹션 컴포넌트
 * 선택된 위치와 현재 위치 정보를 표시합니다.
 */
export function CustomLocation({
	selectedLocationInfo,
	currentLat,
	currentLon,
	locationSearch,
	onReset,
}: CustomLocationProps) {
	const hasSelectedLocation = selectedLocationInfo !== undefined;
	const hasCurrentLocation =
		currentLat !== undefined && currentLon !== undefined;
	const coordinates = selectedLocationInfo?.coordinates;

	return (
		<div className="mt-4 flex flex-col gap-4 space-y-4">
			{/* 선택된 위치 정보 */}
			{hasSelectedLocation && (
				<div className="p-3 bg-blue-50 rounded">
					<div className="text-sm font-medium mb-1">선택된 위치</div>
					<div className="text-xs text-gray-600">
						{selectedLocationInfo.displayName ||
							locationSearch ||
							"위치 검색으로 선택"}
					</div>
					{coordinates && (
						<div className="text-xs text-gray-500 mt-1">
							{coordinates.lat.toFixed(4)}, {coordinates.lon.toFixed(4)}
						</div>
					)}
					<button
						type="button"
						onClick={onReset}
						className="mt-2 text-xs text-blue-600 hover:text-blue-800"
					>
						현재 위치로 초기화
					</button>
				</div>
			)}

			{/* 현재 위치 정보 */}
			{hasCurrentLocation && !hasSelectedLocation && (
				<div className="p-3 bg-gray-50 rounded">
					<div className="text-sm font-medium mb-1">현재 위치</div>
					<div className="text-xs text-gray-500">
						{currentLat?.toFixed(4)}, {currentLon?.toFixed(4)}
					</div>
				</div>
			)}
			<FavoriteCardList />
		</div>
	);
}
