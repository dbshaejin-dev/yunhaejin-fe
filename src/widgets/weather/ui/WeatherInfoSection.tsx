import {
	useGetWeather,
	WeatherCard,
	type WeatherError,
	WeatherErrorComponent,
	WeatherLoadingCard,
} from "@entities/weather";
import { useGetThreeHoursWeather } from "@entities/weather/lib/hooks/useGetThreeHoursWeather";
import { FavoriteButton } from "@features/favorite/ui/FavoriteButton";
import type { LocationInfo } from "@shared/model";
import { useMemo } from "react";

interface WeatherInfoSectionProps {
	lat?: number;
	lon?: number;
	locationInfo?: LocationInfo;
}

export function WeatherInfoSection({
	lat,
	lon,
	locationInfo,
}: WeatherInfoSectionProps) {
	const {
		data: weather,
		isLoading: isWeatherLoading,
		error: weatherError,
		isError: isWeatherError,
	} = useGetWeather({
		lat,
		lon,
	});

	const {
		data: threeHoursWeather,
		isLoading: isThreeHoursWeatherLoading,
		error: threeHoursWeatherError,
		isError: isThreeHoursWeatherError,
	} = useGetThreeHoursWeather({
		lat,
		lon,
	});

	// locationInfo가 없으면 weather.name을 기반으로 임시 LocationInfo 생성
	// useMemo는 early return 전에 호출해야 함
	const currentLocationInfo = useMemo<LocationInfo | undefined>(() => {
		if (locationInfo) {
			return locationInfo;
		}

		// locationInfo가 없고 weather 데이터가 있으면 임시로 생성
		if (weather && lat && lon) {
			return {
				fullPath: weather.name,
				displayName: weather.name,
				coordinates: {
					lat,
					lon,
				},
			};
		}

		return undefined;
	}, [locationInfo, weather, lat, lon]);

	// 로딩 중 (둘 중 하나라도 로딩 중이면)
	if (
		isWeatherLoading ||
		!weather ||
		isThreeHoursWeatherLoading ||
		!threeHoursWeather
	) {
		return <WeatherLoadingCard />;
	}

	// weather API 에러 처리
	if (isWeatherError) {
		const error = weatherError as WeatherError;
		return (
			<div className="w-full max-w-full">
				<WeatherErrorComponent error={error} />
			</div>
		);
	}

	// threeHoursWeather API 에러 처리
	if (isThreeHoursWeatherError) {
		const error = threeHoursWeatherError as WeatherError;
		return (
			<div className="w-full max-w-full">
				<WeatherErrorComponent error={error} />
			</div>
		);
	}

	return (
		<div className="w-full max-w-full relative">
			{currentLocationInfo && (
				<FavoriteButton locationInfo={currentLocationInfo} />
			)}
			<WeatherCard
				temp={weather.main.temp}
				feels_like={weather.main.feels_like}
				temp_max={weather.main.temp_max}
				temp_min={weather.main.temp_min}
				hourlyForecast={threeHoursWeather.list}
			/>
		</div>
	);
}
