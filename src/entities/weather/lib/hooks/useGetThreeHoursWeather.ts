import { weatherApi } from "@entities/weather";
import { queryKeys } from "@shared/api/queryKeys";
import { useQuery } from "@tanstack/react-query";

interface UseGetThreeHoursWeatherParams {
	lat?: number;
	lon?: number;
}

/**
 * 3시간 단위 날씨 데이터를 가져오는 훅
 * lat, lon이 유효할 때만 쿼리가 실행됩니다.
 * 당일 데이터만 필터링하여 반환합니다.
 */
export const useGetThreeHoursWeather = ({
	lat,
	lon,
}: UseGetThreeHoursWeatherParams = {}) => {
	return useQuery({
		queryKey: queryKeys.THREE_HOURS_WEATHER(lat ?? 0, lon ?? 0),
		queryFn: async () => {
			if (!lat || !lon) {
				throw new Error("Latitude and longitude are required");
			}
			const data = await weatherApi.getWeatherForecast({ lat, lon });

			// 당일 날짜 추출 (YYYY-MM-DD 형식)
			const today = new Date();
			const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

			// 당일 데이터만 필터링
			const filteredList = data.list.filter((item) => {
				const itemDate = item.dt_txt.split(" ")[0]; // "YYYY-MM-DD HH:mm:ss"에서 날짜 부분만 추출
				return itemDate === todayString;
			});

			return {
				...data,
				list: filteredList,
			};
		},
		enabled: !!lat && !!lon,
	});
};
