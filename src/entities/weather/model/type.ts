// OpenWeatherMap API 타입 정의

export interface WeatherRequest {
	lat: number;
	lon: number;
}

export type WeatherErrorCode =
	| "UNAUTHORIZED" // 401: API 키 문제
	| "NOT_FOUND" // 404: 위치를 찾을 수 없음
	| "RATE_LIMIT_EXCEEDED" // 429: API 한도 초과
	| "BAD_REQUEST" // 400: 잘못된 요청
	| "SUBSCRIPTION_LIMIT" // 400000: 구독 범위를 벗어난 데이터 요청
	| "SERVER_ERROR" // 500, 502, 503, 504: 서버 에러
	| "UNKNOWN"; // 기타 에러

export interface WeatherError extends Error {
	code: WeatherErrorCode;
	statusCode: number;
	message: string;
	originalMessage?: string;
}

export interface WeatherResponse {
	coord: {
		lon: number;
		lat: number;
	};
	weather: Array<{
		id: number;
		main: string;
		description: string;
		icon: string;
	}>;
	base: string;
	main: {
		temp: number;
		feels_like: number;
		temp_min: number;
		temp_max: number;
		pressure: number;
		humidity: number;
		sea_level: number;
		grnd_level: number;
	};
	visibility: number;
	wind: {
		speed: number;
		deg: number;
	};
	clouds: {
		all: number;
	};
	dt: number;
	sys: {
		type: number;
		id: number;
		country: string;
		sunrise: number;
		sunset: number;
	};
	timezone: number;
	id: number;
	name: string;
	cod: number;
}

export interface WeatherForecastItem {
	dt: number;
	main: {
		temp: number;
		feels_like: number;
		temp_min: number;
		temp_max: number;
		pressure: number;
		sea_level: number;
		grnd_level: number;
		humidity: number;
		temp_kf: number;
	};
	weather: Array<{
		id: number;
		main: string;
		description: string;
		icon: string;
	}>;
	clouds: {
		all: number;
	};
	wind: {
		speed: number;
		deg: number;
		gust: number;
	};
	visibility: number;
	pop: number;
	sys: {
		pod: "d" | "n";
	};
	dt_txt: string;
}

export interface WeatherForecastResponse {
	cod: string;
	message: number;
	cnt: number;
	list: WeatherForecastItem[];
}
