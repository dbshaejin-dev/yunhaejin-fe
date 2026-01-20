import { HourWetherUnit, type WeatherForecastItem } from "@entities/weather";

export interface HourWeatherListProps {
	hourlyForecast?: WeatherForecastItem[];
}

export function HourWeatherList({ hourlyForecast }: HourWeatherListProps) {
	return (
		<div className="flex gap-4 overflow-x-auto">
			{hourlyForecast?.map((hourlyForecastItem) => (
				<HourWetherUnit
					key={hourlyForecastItem.dt}
					hourlyForecastItem={hourlyForecastItem}
				/>
			))}
		</div>
	);
}
