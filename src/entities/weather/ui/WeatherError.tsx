import type { WeatherError } from "../model/type";

interface WeatherErrorProps {
	error: WeatherError;
}

/**
 * 날씨 API 에러를 표시하는 컴포넌트
 */
export function WeatherErrorComponent({ error }: WeatherErrorProps) {
	const getErrorIcon = () => {
		switch (error.code) {
			case "UNAUTHORIZED":
				return "🔑";
			case "NOT_FOUND":
				return "📍";
			case "RATE_LIMIT_EXCEEDED":
				return "⏱️";
			case "BAD_REQUEST":
				return "⚠️";
			case "SUBSCRIPTION_LIMIT":
				return "💳";
			case "SERVER_ERROR":
				return "🔧";
			default:
				return "❌";
		}
	};

	const getErrorColor = () => {
		switch (error.code) {
			case "UNAUTHORIZED":
				return "bg-red-50 border-red-200 text-red-800";
			case "NOT_FOUND":
				return "bg-yellow-50 border-yellow-200 text-yellow-800";
			case "RATE_LIMIT_EXCEEDED":
				return "bg-orange-50 border-orange-200 text-orange-800";
			case "BAD_REQUEST":
				return "bg-yellow-50 border-yellow-200 text-yellow-800";
			case "SUBSCRIPTION_LIMIT":
				return "bg-purple-50 border-purple-200 text-purple-800";
			case "SERVER_ERROR":
				return "bg-gray-50 border-gray-200 text-gray-800";
			default:
				return "bg-red-50 border-red-200 text-red-800";
		}
	};

	return (
		<div
			className={`p-4 rounded-lg border ${getErrorColor()} w-full max-w-full`}
		>
			<div className="flex items-start gap-3">
				<div className="text-2xl">{getErrorIcon()}</div>
				<div className="flex-1">
					<div className="font-medium mb-1">{error.message}</div>
					{error.code === "RATE_LIMIT_EXCEEDED" && (
						<div className="text-sm opacity-80 mt-1">
							잠시 후 다시 시도해주세요.
						</div>
					)}
					{error.code === "NOT_FOUND" && (
						<div className="text-sm opacity-80 mt-1">
							다른 위치를 선택해주세요.
						</div>
					)}
					{error.code === "UNAUTHORIZED" && (
						<div className="text-sm opacity-80 mt-1">
							API 키가 활성화되었는지, 올바른 키를 사용하고 있는지 확인해주세요.
						</div>
					)}
					{error.code === "SUBSCRIPTION_LIMIT" && (
						<div className="text-sm opacity-80 mt-1">
							구독을 업그레이드하거나 다른 기간의 데이터를 요청해주세요.
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
