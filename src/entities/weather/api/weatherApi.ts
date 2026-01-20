import {
	createWeatherError,
	type WeatherForecastResponse,
	type WeatherRequest,
	type WeatherResponse,
} from "@entities/weather";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const CURRENT_BASE_URL = import.meta.env.VITE_CURRENT_OPENWEATHER_API_BASE_URL;
const FORECAST_BASE_URL = import.meta.env
	.VITE_THREE_HOUR_OPENWEATHER_API_BASE_URL;
const UNITS = "metric";

export const weatherApi = {
	getWeather: async ({
		lat,
		lon,
	}: WeatherRequest): Promise<WeatherResponse> => {
		if (!API_KEY) {
			throw new Error("OpenWeatherMap API key가 없습니다.");
		}

		const url = new URL(CURRENT_BASE_URL);
		url.searchParams.append("lat", lat.toString());
		url.searchParams.append("lon", lon.toString());
		url.searchParams.append("appid", API_KEY);
		url.searchParams.append("units", UNITS);

		const response = await fetch(url.toString());
		const data = await response.json();

		// 응답 body의 cod 필드 확인 (성공: "200" 또는 200)
		// 400000 에러는 구독 범위를 벗어난 데이터 요청
		if (data.cod && data.cod !== "200" && data.cod !== 200) {
			const errorCode = Number(data.cod);
			throw createWeatherError(errorCode || response.status, data);
		}

		// HTTP 상태 코드 확인
		if (!response.ok) {
			throw createWeatherError(response.status, data);
		}

		return data;
	},

	getWeatherForecast: async ({
		lat,
		lon,
	}: WeatherRequest): Promise<WeatherForecastResponse> => {
		if (!API_KEY) {
			throw new Error("OpenWeatherMap API key가 없습니다.");
		}

		const url = new URL(FORECAST_BASE_URL);
		url.searchParams.append("lat", lat.toString());
		url.searchParams.append("lon", lon.toString());
		url.searchParams.append("appid", API_KEY);
		url.searchParams.append("units", UNITS);

		const response = await fetch(url.toString());
		const data = await response.json();

		// 응답 body의 cod 필드 확인 (성공: "200" 또는 200)
		// 400000 에러는 구독 범위를 벗어난 데이터 요청
		if (data.cod && data.cod !== "200" && data.cod !== 200) {
			const errorCode = Number(data.cod);
			throw createWeatherError(errorCode || response.status, data);
		}

		// HTTP 상태 코드 확인
		if (!response.ok) {
			throw createWeatherError(response.status, data);
		}

		return data;
	},
};
