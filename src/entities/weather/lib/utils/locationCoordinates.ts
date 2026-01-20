import type {
	LocationCoordinates,
	LocationSearchResult,
} from "../../../../shared/model/location";

/**
 * 임시 좌표 매핑 (주요 도시만)
 * 추후 지오코딩 API로 교체 예정
 */
const TEMP_COORDINATES_MAP: Record<string, LocationCoordinates> = {
	서울특별시: { lat: 37.5665, lon: 126.978 },
	부산광역시: { lat: 35.1796, lon: 129.0756 },
	대구광역시: { lat: 35.8714, lon: 128.6014 },
	인천광역시: { lat: 37.4563, lon: 126.7052 },
	광주광역시: { lat: 35.1595, lon: 126.8526 },
	대전광역시: { lat: 36.3504, lon: 127.3845 },
	울산광역시: { lat: 35.5384, lon: 129.3114 },
	세종특별자치시: { lat: 36.48, lon: 127.289 },
	경기도: { lat: 37.4138, lon: 127.5183 },
	강원도: { lat: 37.8228, lon: 128.1555 },
	충청북도: { lat: 36.8, lon: 127.7 },
	충청남도: { lat: 36.5184, lon: 126.8 },
	전라북도: { lat: 35.7175, lon: 127.153 },
	전라남도: { lat: 34.8679, lon: 126.991 },
	경상북도: { lat: 36.4919, lon: 128.8889 },
	경상남도: { lat: 35.4606, lon: 128.2132 },
	제주특별자치도: { lat: 33.4996, lon: 126.5312 },
};

/**
 * 위치의 좌표를 가져오는 함수
 * 추후 지오코딩 API로 교체할 때 이 함수만 수정하면 됩니다.
 */
export const getLocationCoordinates = async (
	location: LocationSearchResult,
): Promise<LocationCoordinates> => {
	// 시/도 레벨에서 매칭 시도
	if (location.province) {
		const coords = TEMP_COORDINATES_MAP[location.province];
		if (coords) {
			return coords;
		}
	}

	// 전체 경로에서 매칭 시도 (예: "서울특별시-종로구")
	const coords = TEMP_COORDINATES_MAP[location.fullPath];
	if (coords) {
		return coords;
	}

	// 기본값: 서울 좌표 (추후 에러 처리로 변경 가능)
	return TEMP_COORDINATES_MAP.서울특별시 || { lat: 37.5665, lon: 126.978 };
};
