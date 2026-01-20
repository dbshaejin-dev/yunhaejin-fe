import { createFavorite, useFavoriteStore } from "@features/favorite";
import type { LocationInfo } from "@shared/model";

/**
 * 즐겨찾기 관련 기능을 제공하는 커스텀 훅
 */
export const useFavorite = () => {
	const favorites = useFavoriteStore((state) => state.favorites);
	const addFavorite = useFavoriteStore((state) => state.addFavorite);
	const removeFavorite = useFavoriteStore((state) => state.removeFavorite);
	const findFavoriteByLocation = useFavoriteStore(
		(state) => state.findFavoriteByLocation,
	);
	const getFavoriteById = useFavoriteStore((state) => state.getFavoriteById);

	/**
	 * 위치 정보와 별칭으로 즐겨찾기를 추가합니다.
	 */
	const addFavoriteWithAlias = (locationInfo: LocationInfo, alias: string) => {
		const favorite = createFavorite(locationInfo, alias);
		addFavorite(favorite);
	};

	/**
	 * 특정 위치가 즐겨찾기에 있는지 확인합니다.
	 */
	const checkIsFavorite = (locationInfo: LocationInfo): boolean => {
		return findFavoriteByLocation(locationInfo) !== undefined;
	};

	/**
	 * 특정 위치의 즐겨찾기를 제거합니다.
	 */
	const removeFavoriteByLocation = (locationInfo: LocationInfo) => {
		const favorite = findFavoriteByLocation(locationInfo);
		if (favorite) {
			removeFavorite(favorite.id);
		}
	};

	return {
		favorites,
		addFavoriteWithAlias,
		removeFavorite,
		removeFavoriteByLocation,
		checkIsFavorite,
		getFavoriteById,
	};
};
