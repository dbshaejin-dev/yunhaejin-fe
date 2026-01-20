import { type LocationSearchResult, searchLocations } from "@entities/weather";
import { useState, useTransition } from "react";

interface UseLocationSearchOptions {
	/** 최대 검색 결과 수 */
	maxResults?: number;
	/** 검색어 최소 길이 (이 길이 이상일 때만 검색) */
	minQueryLength?: number;
}

interface UseLocationSearchReturn {
	/** 검색어 */
	query: string;
	/** 검색어 변경 핸들러 */
	setQuery: (query: string) => void;
	/** 검색 결과 */
	results: LocationSearchResult[];
	/** 검색 중 여부 (useTransition의 isPending) */
	isPending: boolean;
	/** 검색 에러 */
	error: Error | null;
	/** 검색 결과 초기화 */
	clearResults: () => void;
}

/**
 * 위치 검색 훅
 * 검색어 입력에 따라 자동으로 위치를 검색합니다.
 * useTransition을 사용하여 검색 결과 업데이트를 비긴급 업데이트로 처리합니다.
 */
export const useLocationSearch = (
	options: UseLocationSearchOptions = {},
): UseLocationSearchReturn => {
	const { maxResults = 30, minQueryLength = 1 } = options;

	const [query, setQuery] = useState("");
	const [results, setResults] = useState<LocationSearchResult[]>([]);
	const [error, setError] = useState<Error | null>(null);
	const [isPending, startTransition] = useTransition();

	// 검색어 변경 핸들러
	const handleQueryChange = (newQuery: string) => {
		// 검색어는 즉시 업데이트 (긴급 업데이트)
		setQuery(newQuery);

		// 최소 길이 체크
		if (newQuery.length < minQueryLength) {
			startTransition(() => {
				setResults([]);
			});
			return;
		}

		// 검색 실행 (비동기)
		// 검색 결과는 startTransition으로 감싸서 비긴급 업데이트로 처리
		// 이렇게 하면 입력은 즉시 반영되고, 검색 결과는 백그라운드에서 업데이트됩니다
		setError(null);

		searchLocations(newQuery, maxResults)
			.then((searchResults) => {
				// 검색 결과 업데이트를 비긴급 업데이트로 처리
				startTransition(() => {
					setResults(searchResults);
				});
			})
			.catch((err) => {
				setError(
					err instanceof Error
						? err
						: new Error("검색 중 오류가 발생했습니다."),
				);
				startTransition(() => {
					setResults([]);
				});
			});
	};

	// 결과 초기화
	const clearResults = () => {
		setQuery("");
		startTransition(() => {
			setResults([]);
		});
		setError(null);
	};

	return {
		query,
		setQuery: handleQueryChange,
		results,
		isPending,
		error,
		clearResults,
	};
};
