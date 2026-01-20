import { getLocationCoordinates, useLocationSearch } from "@entities/weather";
import type { GeolocationError } from "@entities/weather/lib/utils/getLocation";
import {
	CustomLocation,
	LocationError,
	RelatedLocationSection,
} from "@features/weather";
import type { LocationInfo, LocationSearchResult } from "@shared/model";
import { Input } from "@shared/ui/Input";

interface LocationSearchSectionProps {
	selectedLocationInfo?: LocationInfo;
	setSelectedLocationInfo: (locationInfo?: LocationInfo) => void;
	currentLat?: number;
	currentLon?: number;
	isLoading?: boolean;
	error?: GeolocationError;
}

export function LocationSearchSection({
	selectedLocationInfo,
	setSelectedLocationInfo,
	currentLat,
	currentLon,
	isLoading,
	error,
}: LocationSearchSectionProps) {
	// 위치 검색 훅
	const {
		query: locationSearch,
		setQuery: setLocationSearch,
		results: locationSearchResults,
		isPending: isLocationSearchPending,
		error: locationSearchError,
		clearResults: clearLocationSearch,
	} = useLocationSearch({
		maxResults: 30, // 더 많은 결과를 보기 위해 기본값 증가
		minQueryLength: 1,
	});

	// 위치 초기화 핸들러
	const handleResetLocation = () => {
		setSelectedLocationInfo(undefined);
		clearLocationSearch();
	};

	// 위치 선택 핸들러
	const handleLocationSelect = async (location: LocationSearchResult) => {
		try {
			const coordinates = await getLocationCoordinates(location);

			// LocationInfo 생성 (LocationSearchResult + coordinates)
			const locationInfo: LocationInfo = {
				...location,
				coordinates,
			};
			setSelectedLocationInfo(locationInfo);

			setLocationSearch(location.displayName);
		} catch (error) {
			console.error("위치 좌표를 가져오는 중 오류 발생:", error);
		}
	};

	// 검색 모드 여부 (검색어가 있으면 검색 모드)
	const isSearchMode = locationSearch.trim().length > 0;

	return (
		<div className="w-full flex flex-col gap-y-[8px]">
			<Input
				value={locationSearch}
				onChange={(value) => setLocationSearch(value)}
				placeholder="예: 서울, 부산, 제주..."
				label="위치를 입력하세요"
				disabled={false}
				resetButton={true}
			/>
			{/* 검색 모드: 연관 검색어 섹션 표시 */}
			{isSearchMode ? (
				<RelatedLocationSection
					results={locationSearchResults}
					isPending={isLocationSearchPending}
					error={locationSearchError}
					onLocationSelect={handleLocationSelect}
				/>
			) : (
				<>
					<LocationError
						isLoading={isLoading}
						error={error}
						hasSelectedLocation={selectedLocationInfo !== undefined}
					/>
					<CustomLocation
						selectedLocationInfo={selectedLocationInfo}
						currentLat={currentLat}
						currentLon={currentLon}
						locationSearch={locationSearch}
						onReset={handleResetLocation}
					/>
				</>
			)}
		</div>
	);
}
