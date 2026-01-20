import { type Favorite } from "@features/favorite";
import { useFavoriteWeather } from "../lib/hooks/useFavoriteWeather";
import { MinusIcon } from "lucide-react";

interface FavoriteCardProps {
	favorite: Favorite;
	onDelete: (id: string) => void;
}

export function FavoriteCard({ favorite, onDelete }: FavoriteCardProps) {
	const { weather, isLoading, isError } = useFavoriteWeather(favorite);

	const handleDelete = () => {
		// e.stopPropagation();
		onDelete(favorite.id);
	};

	return (
		<div className="relative flex flex-col bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 border border-gray-100">
			{/* 헤더: 별칭과 삭제 버튼 */}
			<div className="flex items-start justify-between mb-3">
				<div className="flex-1 min-w-0">
					<h3 className="text-lg font-semibold text-gray-900 truncate">
						{favorite.alias}
					</h3>
					<p className="text-sm text-gray-600 truncate">
						{favorite.displayName}
					</p>
				</div>
				<button
					type="button"
					onClick={handleDelete}
					className="ml-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors shrink-0"
					aria-label="즐겨찾기 삭제"
				>
					<MinusIcon className="w-4 h-4" />
				</button>
			</div>

			{/* 날씨 정보 */}
			<div className="mt-4">
				{isLoading ? (
					<div className="flex items-center justify-center py-8">
						<div className="text-sm text-gray-500">날씨 정보 로딩 중...</div>
					</div>
				) : isError ? (
					<div className="flex items-center justify-center py-8">
						<div className="text-sm text-red-500">
							날씨 정보를 불러올 수 없습니다
						</div>
					</div>
				) : weather ? (
					<div className="flex gap-x-4 justify-between items-center">
						<div className="text-4xl font-semibold text-black">
							{weather.main.temp !== undefined
								? `${Math.round(weather.main.temp)}°`
								: "--°"}
						</div>
						<div>
							<div className="text-sm text-gray-600">
								체감 온도:{" "}
								{weather.main.feels_like !== undefined
									? `${Math.round(weather.main.feels_like)}°`
									: "--°"}
							</div>
							<div className="text-sm text-gray-600">
								최고:
								{weather.main.temp_max !== undefined
									? `${Math.round(weather.main.temp_max)}°`
									: "--°"}{" "}
								최저:
								{weather.main.temp_min !== undefined
									? `${Math.round(weather.main.temp_min)}°`
									: "--°"}
							</div>
						</div>
					</div>
				) : null}
			</div>
		</div>
	);
}
