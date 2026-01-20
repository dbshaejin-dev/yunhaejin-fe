import type { WeatherError } from "@entities/weather/model/type";

/**
 * HTTP 상태 코드와 응답 데이터를 기반으로 WeatherError를 생성합니다.
 * @see https://openweathermap.org/faq#error401
 */
export const createWeatherError = (
	statusCode: number,
	responseData?: { cod?: string | number; message?: string },
): WeatherError => {
	let code: WeatherError["code"];
	let message: string;

	// 400000 에러 처리 (구독 범위를 벗어난 데이터 요청)
	if (statusCode === 400000) {
		code = "SUBSCRIPTION_LIMIT";
		message =
			"요청한 데이터는 현재 구독 범위를 벗어났습니다. 구독을 업그레이드하거나 다른 기간의 데이터를 요청해주세요.";
		return {
			name: "WeatherError",
			code,
			statusCode,
			message,
			originalMessage: responseData?.message,
		};
	}

	// HTTP 상태 코드 기반 에러 분류
	switch (statusCode) {
		case 401:
			code = "UNAUTHORIZED";
			// 공식 문서: API 키 미지정, 미활성화, 잘못된 키, 구독 문제
			message =
				"API 키 인증에 실패했습니다. API 키가 활성화되었는지, 올바른 키를 사용하고 있는지, 또는 구독이 필요한 데이터를 요청하지 않았는지 확인해주세요.";
			break;
		case 404:
			code = "NOT_FOUND";
			// 공식 문서: 잘못된 도시 이름/ZIP/ID 또는 잘못된 요청 형식
			message =
				responseData?.message === "city not found"
					? "해당 지역의 날씨 정보를 찾을 수 없습니다. 위치 정보를 확인해주세요."
					: "요청한 위치를 찾을 수 없거나 요청 형식이 잘못되었습니다.";
			break;
		case 429:
			code = "RATE_LIMIT_EXCEEDED";
			// 공식 문서: Free plan에서 분당 60회 이상 호출
			message =
				"API 호출 한도가 초과되었습니다. (Free plan: 분당 60회 제한) 잠시 후 다시 시도하거나 구독을 업그레이드해주세요.";
			break;
		case 400:
			code = "BAD_REQUEST";
			message = "잘못된 요청입니다. 위치 정보를 확인해주세요.";
			break;
		case 500:
		case 502:
		case 503:
		case 504:
			code = "SERVER_ERROR";
			// 공식 문서: OpenWeather에 문의 필요
			message =
				"서버에 일시적인 문제가 발생했습니다. 문제가 지속되면 OpenWeather 지원팀에 문의해주세요.";
			break;
		default:
			code = "UNKNOWN";
			message =
				responseData?.message || "날씨 정보를 가져오는 중 오류가 발생했습니다.";
	}

	const error: WeatherError = {
		name: "WeatherError",
		code,
		statusCode,
		message,
		originalMessage: responseData?.message,
	};

	return error;
};
