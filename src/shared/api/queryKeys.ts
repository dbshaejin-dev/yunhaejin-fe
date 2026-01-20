export const queryKeys = {
	WEATHER: (lat: number, lon: number) => ["weather", lat, lon],
	THREE_HOURS_WEATHER: (lat: number, lon: number) => [
		"threeHoursWeather",
		lat,
		lon,
	],
	CURRENT_LOCATION: () => ["currentLocation"],
} as const;
