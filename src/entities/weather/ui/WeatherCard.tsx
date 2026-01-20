import {
	CurrentWeatherInfo,
	HourWeatherList,
	type WeatherForecastItem,
} from "@entities/weather";

export interface WeatherCardProps {
	temp?: number;
	feels_like?: number;
	temp_max?: number;
	temp_min?: number;
	hourlyForecast?: WeatherForecastItem[];
}

export function WeatherCard({
	temp,
	feels_like,
	temp_max,
	temp_min,
	hourlyForecast,
}: WeatherCardProps) {
	return (
		<div className="flex flex-col gap-6 bg-white p-4 rounded-lg shadow-md w-full max-w-full">
			<CurrentWeatherInfo
				temp={temp}
				feels_like={feels_like}
				temp_max={temp_max}
				temp_min={temp_min}
			/>
			<HourWeatherList hourlyForecast={hourlyForecast} />
		</div>
	);
}
