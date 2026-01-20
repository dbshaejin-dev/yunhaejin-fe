import type { LocationSearchResult } from "@shared/model";

interface RelatedLocationSectionProps {
	results: LocationSearchResult[];
	isPending: boolean;
	error: Error | null;
	onLocationSelect: (location: LocationSearchResult) => void;
}

const MAX_HEIGHT = "calc(100vh - 62px - 32px - 8px)";
/**
 * 연관 검색어 섹션 컴포넌트
 * 검색 결과를 표시하고, 결과가 없을 때는 안내 메시지를 표시합니다.
 */
export function RelatedLocationSection({
	results,
	isPending,
	error,
	onLocationSelect,
}: RelatedLocationSectionProps) {
	const hasResults = results.length > 0;
	const isEmpty = !isPending && !error && !hasResults;

	return (
		<div className="mt-4">
			{isPending && <div className="p-3 text-sm text-gray-500">검색 중...</div>}
			{error && <div className="p-3 text-sm text-red-500">{error.message}</div>}
			{isEmpty && (
				<div className="p-3 text-sm text-gray-500 text-center">
					검색 결과가 없습니다.
				</div>
			)}

			{hasResults && (
				<ul
					className="mt-2 flex flex-col gap-y-[8px] overflow-y-auto"
					style={{ maxHeight: MAX_HEIGHT }}
				>
					{results.map((result) => (
						<li
							key={result.fullPath}
							className="border rounded bg-white shadow-lg"
						>
							<button
								type="button"
								onClick={() => onLocationSelect(result)}
								className="w-full text-left px-3 py-2 hover:bg-blue-50 transition-colors"
							>
								<div className="font-medium">{result.displayName}</div>
								<div className="text-xs text-gray-500">{result.fullPath}</div>
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
