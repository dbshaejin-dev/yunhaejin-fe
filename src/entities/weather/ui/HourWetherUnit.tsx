import { formatTimeToKorean } from "@shared/lib";
import type { WeatherForecastItem } from "../model/type";

export interface HourWetherUnitProps {
	hourlyForecastItem: WeatherForecastItem;
}

export function HourWetherUnit({ hourlyForecastItem }: HourWetherUnitProps) {
	return (
		<div
			key={hourlyForecastItem.dt}
			className="shrink-0 flex flex-col items-center gap-2 min-w-[60px]"
		>
			{/* 시간 */}
			<div className="text-sm text-gray-600 whitespace-nowrap">
				{formatTimeToKorean(hourlyForecastItem.dt_txt)}
			</div>
			{/* 아이콘 */}

			<img
				src={`https://openweathermap.org/img/wn/${hourlyForecastItem.weather[0].icon}.png`}
				alt={hourlyForecastItem.weather[0].description}
			/>
			{/* 온도 */}
			<div className="text-sm text-black font-medium">
				{hourlyForecastItem.main.temp !== undefined
					? `${Math.round(hourlyForecastItem.main.temp)}°`
					: "--°"}
			</div>
		</div>
	);
}
