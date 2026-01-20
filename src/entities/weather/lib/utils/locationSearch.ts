import { koreaDistricts } from "@shared/asset";
import type { LocationSearchResult } from "../../../../shared/model/location";

// 여기 전체적으로 다시 봐야함.
/**
 * 검색어와 지역명이 매칭되는지 확인
 */
const matchesQuery = (district: string, query: string): boolean => {
	const normalized = district.toLowerCase();

	// 정확한 매칭 또는 부분 매칭
	if (normalized.includes(query)) {
		return true;
	}

	// 하이픈으로 구분된 각 부분에서 검색
	const parts = district.split("-");
	return parts.some((part) => part.toLowerCase().includes(query));
};

/**
 * "서울특별시-종로구-청운동" 형식의 문자열을 파싱
 */
const parseDistrict = (district: string): LocationSearchResult | null => {
	const parts = district.split("-");

	if (parts.length === 0) {
		return null;
	}

	const [province, districtName, dong] = parts;

	return {
		fullPath: district,
		displayName: dong || districtName || province || district,
		province: parts.length > 0 ? province : undefined,
		district: parts.length > 1 ? districtName : undefined,
		dong: parts.length > 2 ? dong : undefined,
	};
};

/**
 * 검색 결과 캐시
 * 같은 검색어에 대한 결과를 캐싱하여 성능 향상
 */
const searchCache = new Map<string, LocationSearchResult[]>();

/**
 * JSON 파일 기반 위치 검색 함수
 * 추후 API로 교체할 때 이 함수만 수정하면 됩니다.
 *
 * @param query - 검색어
 * @param limit - 최대 결과 수 (기본값: 30, 최대 권장: 100)
 * @returns 검색 결과 배열
 */
export const searchLocations = async (
	query: string,
	limit = 30,
): Promise<LocationSearchResult[]> => {
	if (!query.trim()) {
		return [];
	}

	const normalizedQuery = query.trim().toLowerCase();
	const cacheKey = `${normalizedQuery}:${limit}`;

	// 캐시 확인
	const cachedResult = searchCache.get(cacheKey);
	if (cachedResult) {
		return cachedResult;
	}

	const districts = koreaDistricts as string[];
	const results: LocationSearchResult[] = [];

	// Early return: limit에 도달하면 즉시 중단
	for (const district of districts) {
		if (results.length >= limit) {
			break;
		}

		if (matchesQuery(district, normalizedQuery)) {
			const parsed = parseDistrict(district);
			if (parsed) {
				results.push(parsed);
			}
		}
	}

	// 캐시에 저장 (최대 100개까지만 캐싱하여 메모리 사용량 제한)
	if (searchCache.size >= 100) {
		// 가장 오래된 항목 제거 (FIFO)
		const firstKey = searchCache.keys().next().value;
		if (firstKey) {
			searchCache.delete(firstKey);
		}
	}
	searchCache.set(cacheKey, results);

	return results;
};
