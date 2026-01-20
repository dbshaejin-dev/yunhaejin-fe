/**
 * 위치 검색 결과 타입
 */
export interface LocationSearchResult {
	/** 전체 주소 경로 (예: "서울특별시-종로구-청운동") */
	fullPath: string;
	/** 표시할 이름 (예: "청운동") */
	displayName: string;
	/** 시/도 레벨 이름 (예: "서울특별시") */
	province?: string;
	/** 시/군/구 레벨 이름 (예: "종로구") */
	district?: string;
	/** 동/읍/면 레벨 이름 (예: "청운동") */
	dong?: string;
}

/**
 * 위치 선택 시 사용되는 좌표 정보
 * 추후 API 연동 시 좌표 정보를 포함할 수 있도록 확장 가능
 */
export interface LocationCoordinates {
	lat: number;
	lon: number;
}

/**
 * 위치 검색 결과와 좌표를 포함한 완전한 위치 정보
 */
export interface LocationInfo extends LocationSearchResult {
	coordinates?: LocationCoordinates;
}
