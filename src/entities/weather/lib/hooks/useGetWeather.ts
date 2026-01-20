import { weatherApi } from "@entities/weather";
import { queryKeys } from "@shared/api";
import { useQuery } from "@tanstack/react-query";

interface UseGetWeatherParams {
	lat?: number;
	lon?: number;
}

/**
 * 날씨 데이터를 가져오는 훅
 * lat, lon이 유효할 때만 쿼리가 실행됩니다.
 */
export const useGetWeather = ({ lat, lon }: UseGetWeatherParams = {}) => {
	return useQuery({
		queryKey: queryKeys.WEATHER(lat ?? 0, lon ?? 0),
		queryFn: () => {
			if (!lat || !lon) {
				throw new Error("Latitude and longitude are required");
			}
			return weatherApi.getWeather({ lat, lon });
		},
		enabled: !!lat && !!lon,
	});
};
