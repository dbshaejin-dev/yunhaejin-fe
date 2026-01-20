import { queryKeys } from "@shared/api/queryKeys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type GeolocationError, getLocation } from "../utils/getLocation";

interface UseGetCurrentLocationParams {
	/** 쿼리를 실행할지 여부 (기본값: true) */
	enabled?: boolean;
}

interface UseGetCurrentLocationReturn {
	latitude: number | undefined;
	longitude: number | undefined;
	isLoading: boolean;
	error: GeolocationError | undefined;
	/** 위치 정보를 다시 가져옵니다 (권한 재요청 포함) */
	refetch: () => void;
}

/**
 * 현재 위치를 가져오는 훅
 * React Query를 사용하여 위치 정보를 캐싱하고 관리합니다.
 * 브라우저에서 위치 권한 동의를 요청합니다.
 *
 * @param enabled - 쿼리를 실행할지 여부 (기본값: true)
 */
export const useGetCurrentLocation = (
	params?: UseGetCurrentLocationParams,
): UseGetCurrentLocationReturn => {
	const { enabled = true } = params ?? {};
	const queryClient = useQueryClient();

	const { data, isLoading, error, refetch } = useQuery({
		queryKey: queryKeys.CURRENT_LOCATION(),
		queryFn: async () => {
			const position = await getLocation();
			return {
				latitude: position.coords.latitude,
				longitude: position.coords.longitude,
			};
		},
		enabled,
		staleTime: Infinity, // 위치 정보는 자주 변경되지 않으므로 무한 캐시
		retry: false, // 수동으로 재시도하므로 자동 재시도 비활성화
	});

	const handleRefetch = async () => {
		// 쿼리 캐시를 리셋하고 다시 실행
		await queryClient.resetQueries({ queryKey: queryKeys.CURRENT_LOCATION() });
		await refetch();
	};

	return {
		latitude: data?.latitude,
		longitude: data?.longitude,
		isLoading,
		error: error as unknown as GeolocationError,

		refetch: handleRefetch,
	};
};
