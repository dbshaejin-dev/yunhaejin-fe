import {
	type GeolocationError,
	useGetCurrentLocation,
} from "@entities/weather";
import type { LocationCoordinates } from "@shared/model";
import { useMemo } from "react";

interface UseActiveLocationParams {
	/** 사용자가 선택한 좌표 (있으면 우선 사용) */
	selectedCoordinates?: LocationCoordinates;
}

interface UseActiveLocationReturn {
	lat?: number;
	lon?: number;
	currentLat?: number;
	currentLon?: number;
	isLoading: boolean;
	error?: GeolocationError;
	/** 위치 정보를 다시 가져옵니다 (권한 재요청 포함) */
	refetchLocation?: () => void;
}

/**
 * 활성화된 위치 좌표를 반환하는 훅
 *
 * - selectedCoordinates가 있으면 그것을 우선 사용
 * - 없으면 현재 위치(useGetCurrentLocation)를 사용
 *
 * @example
 * ```tsx
 * const [selectedCoordinates, setSelectedCoordinates] = useState<LocationCoordinates>();
 * const { lat, lon, isLoading } = useActiveLocation({ selectedCoordinates });
 * const { data: weather } = useGetWeather({ lat, lon });
 * ```
 */
export const useActiveLocation = ({
	selectedCoordinates,
}: UseActiveLocationParams): UseActiveLocationReturn => {
	// 현재 위치 가져오기
	// - currentLat, currentLon은 표시용으로 항상 필요
	// - React Query 캐시 덕분에 실제로는 한 번만 실행됨
	const {
		latitude: currentLat,
		longitude: currentLon,
		isLoading,
		error,
		refetch: refetchLocation,
	} = useGetCurrentLocation();

	// 선택된 좌표가 있으면 그것을 사용, 없으면 현재 위치 사용
	const activeLocation = useMemo(() => {
		if (selectedCoordinates) {
			return {
				lat: selectedCoordinates.lat,
				lon: selectedCoordinates.lon,
			};
		}
		return {
			lat: currentLat,
			lon: currentLon,
		};
	}, [selectedCoordinates, currentLat, currentLon]);

	return {
		lat: activeLocation.lat,
		lon: activeLocation.lon,
		currentLat,
		currentLon,
		// selectedCoordinates가 있으면 현재 위치 로딩 상태는 무의미
		isLoading: selectedCoordinates ? false : isLoading,
		error: selectedCoordinates ? undefined : error,
		refetchLocation,
	};
};
