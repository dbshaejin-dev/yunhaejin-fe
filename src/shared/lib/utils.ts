/**
 * 배열을 지정된 구분자로 연결한 문자열로 변환합니다.
 * 빈 배열이거나 undefined인 경우 undefined를 반환합니다.
 *
 * @param array - 연결할 배열
 * @param delimiter - 구분자 (기본값: ",")
 * @returns 구분자로 연결된 문자열 또는 undefined
 */
export const joinArray = <T extends string>(
	array: T[] | undefined,
	delimiter: string = ",",
): string | undefined => {
	if (!array || array.length === 0) {
		return undefined;
	}
	return array.join(delimiter);
};

/**
 * 날짜 시간 문자열을 한국어 시간 형식으로 변환합니다.
 * "2026-01-19 21:00:00" 형식의 문자열을 "오후 9시" 형식으로 변환합니다.
 *
 * @param dateTimeString - "YYYY-MM-DD HH:mm:ss" 형식의 날짜 시간 문자열
 * @returns "오전 n시" 또는 "오후 n시" 형식의 문자열
 */
export const formatTimeToKorean = (dateTimeString: string): string => {
	const date = new Date(dateTimeString);
	const hours = date.getHours();
	const isAM = hours < 12;
	const displayHour = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
	const period = isAM ? "오전" : "오후";

	return `${period} ${displayHour}시`;
};
