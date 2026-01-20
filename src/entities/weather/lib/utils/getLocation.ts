export type GeolocationErrorCode =
	| "PERMISSION_DENIED"
	| "POSITION_UNAVAILABLE"
	| "TIMEOUT"
	| "NOT_SUPPORTED"
	| "UNKNOWN";

export interface GeolocationError extends Error {
	code: GeolocationErrorCode;
	message: string;
}

/**
 * 위치 권한 상태를 확인합니다.
 *
 * @returns 위치 권한 상태
 * - "granted": 권한을 허용한 경우
 * - "prompt": 권한 요청을 한번도 하지 않은 경우
 * - "denied": 권한을 거부한 경우
 *
 * @remarks
 * - permissions API를 지원하지 않는 브라우저에서는 "prompt"를 반환합니다.
 * - permissions API가 geolocation을 지원하지 않는 경우에도 "prompt"를 반환합니다.
 */
export const checkGeolocationPermission =
	async (): Promise<PermissionState> => {
		if (!navigator.permissions) {
			// permissions API를 지원하지 않는 브라우저
			return "prompt";
		}

		try {
			const result = await navigator.permissions.query({ name: "geolocation" });
			return result.state; // "granted" | "prompt" | "denied"
		} catch {
			// permissions API가 geolocation을 지원하지 않는 경우
			return "prompt";
		}
	};

/**
 * 위치 정보를 가져옵니다.
 * 브라우저에서 위치 권한 동의를 요청합니다.
 */
export const getLocation = (
	options?: PositionOptions,
): Promise<GeolocationPosition> => {
	if (!navigator.geolocation) {
		const error: GeolocationError = {
			name: "GeolocationError",
			message: "이 브라우저는 위치 서비스를 지원하지 않습니다.",
			code: "NOT_SUPPORTED",
		};
		return Promise.reject(error);
	}

	const defaultOptions: PositionOptions = {
		enableHighAccuracy: false,
		timeout: 10000,
		maximumAge: 60000,
	};

	return new Promise((resolve, reject) => {
		navigator.geolocation.getCurrentPosition(
			resolve,
			(error: GeolocationPositionError) => {
				const errorMap: Record<
					number,
					{ code: GeolocationErrorCode; message: string }
				> = {
					[error.PERMISSION_DENIED]: {
						code: "PERMISSION_DENIED",
						message:
							"위치 권한이 거부되었습니다. 브라우저 설정에서 위치 권한을 허용해주세요.",
					},
					[error.POSITION_UNAVAILABLE]: {
						code: "POSITION_UNAVAILABLE",
						message: "위치 정보를 사용할 수 없습니다.",
					},
					[error.TIMEOUT]: {
						code: "TIMEOUT",
						message: "위치 정보 요청 시간이 초과되었습니다.",
					},
				};

				const errorInfo = errorMap[error.code] || {
					code: "UNKNOWN" as GeolocationErrorCode,
					message: "위치 정보를 가져오는 중 오류가 발생했습니다.",
				};

				reject({
					name: "GeolocationError",
					message: errorInfo.message,
					code: errorInfo.code,
				} as GeolocationError);
			},
			{ ...defaultOptions, ...options },
		);
	});
};
