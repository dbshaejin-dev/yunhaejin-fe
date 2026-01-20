import { useGetWeather } from "@entities/weather";
import type { Favorite } from "@features/favorite";

/**
 * 즐겨찾기의 날씨 정보를 가져오는 훅
 * 로직과 UI를 분리하기 위해 데이터 페칭 로직만 담당합니다.
 */
export const useFavoriteWeather = (favorite: Favorite) => {
	const {
		data: weather,
		isLoading,
		isError,
	} = useGetWeather({
		lat: favorite.coordinates?.lat,
		lon: favorite.coordinates?.lon,
	});

	return {
		weather,
		isLoading,
		isError,
	};
};
