import { useFavorite } from "../lib/hooks/useFavorite";
import { FavoriteCard } from "./FavoriteCard";

export function FavoriteCardList() {
	const { favorites, removeFavorite } = useFavorite();

	const handleDelete = (id: string) => {
		removeFavorite(id);
	};

	if (favorites.length === 0) {
		return (
			<div className="flex flex-col items-center justify-center py-12 px-4">
				<div className="text-gray-400 text-center">
					<p className="text-sm font-medium text-gray-500 mb-2">
						즐겨찾기가 없습니다
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-4">
			{favorites.map((favorite) => (
				<FavoriteCard
					key={favorite.id}
					favorite={favorite}
					onDelete={handleDelete}
				/>
			))}
		</div>
	);
}
