import { type Favorite, MAX_FAVORITES } from "@features/favorite";
import type { LocationInfo } from "@shared/model";

/**
 * 고유 ID를 생성합니다.
 */
export const generateFavoriteId = (): string => {
	return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * LocationInfo로부터 Favorite 객체를 생성합니다.
 */
export const createFavorite = (
	locationInfo: LocationInfo,
	alias: string,
): Favorite => {
	return {
		...locationInfo,
		id: generateFavoriteId(),
		alias,
	};
};

/**
 * 두 위치가 같은 위치인지 확인합니다.
 * fullPath로 비교합니다.
 *
 * 구조적 타이핑을 활용하여 LocationInfo를 상속하는 모든 타입을 받을 수 있습니다.
 * Favorite extends LocationInfo이므로 자동으로 호환됩니다.
 */
export const isSameLocation = (a: LocationInfo, b: LocationInfo): boolean => {
	return a.fullPath === b.fullPath;
};

/**
 * 최대 개수 제한을 적용합니다.
 * 새로운 항목을 추가한 후, 최대 개수를 초과하면 가장 오래된 항목부터 제거합니다.
 *
 * @param currentFavorites 현재 즐겨찾기 목록
 * @param newFavorite 추가할 새로운 즐겨찾기
 * @param maxLimit 최대 개수 제한 (기본값: MAX_FAVORITES)
 * @returns 제한이 적용된 새로운 즐겨찾기 목록
 */
export const applyMaxLimit = (
	currentFavorites: Favorite[],
	newFavorite: Favorite,
	maxLimit: number = MAX_FAVORITES,
): Favorite[] => {
	const withNewFavorite = [...currentFavorites, newFavorite];

	// 최대 개수를 초과하지 않으면 그대로 반환
	if (withNewFavorite.length <= maxLimit) {
		return withNewFavorite;
	}

	// 가장 오래된 항목부터 제거 (FIFO: First In First Out)
	// 또는 최신 항목을 유지하려면: withNewFavorite.slice(-maxLimit)
	return withNewFavorite.slice(-maxLimit);
};
