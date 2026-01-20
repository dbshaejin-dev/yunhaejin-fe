export interface CurrentWeatherInfoProps {
	temp?: number;
	feels_like?: number;
	temp_max?: number;
	temp_min?: number;
}

export function CurrentWeatherInfo({
	temp,
	feels_like,
	temp_max,
	temp_min,
}: CurrentWeatherInfoProps) {
	return (
		<div className="flex flex-col gap-1 items-center">
			<div className="text-6xl font-semibold text-black">
				{temp !== undefined ? `${Math.round(temp)}°` : "--°"}
			</div>

			<div className="text-lg text-gray-600">
				체감 온도:{" "}
				{feels_like !== undefined ? `${Math.round(feels_like)}°` : "--°"}
			</div>

			<div className="text-base text-gray-600">
				최고:{temp_max !== undefined ? `${Math.round(temp_max)}°` : "--°"} 최저:
				{temp_min !== undefined ? `${Math.round(temp_min)}°` : "--°"}
			</div>
		</div>
	);
}
