import type { LocationInfo } from "@shared/model";
import { Modal } from "@shared/ui";
import { MinusIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import { useFavorite } from "../lib/hooks/useFavorite";
import { FavoriteAliasModal } from "./FavoriteAliasModal";

interface FavoriteButtonProps {
	locationInfo: LocationInfo;
}

export function FavoriteButton({ locationInfo }: FavoriteButtonProps) {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const { checkIsFavorite, removeFavoriteByLocation } = useFavorite();
	const isAlreadyFavorite = checkIsFavorite(locationInfo);

	return (
		<>
			{isAlreadyFavorite ? (
				<button
					type="button"
					className="absolute top-2 left-2 bg-gray-100 rounded-full p-2 shadow-md hover:bg-gray-200 transition-colors"
					onClick={() => removeFavoriteByLocation(locationInfo)}
					aria-label="즐겨찾기 삭제"
				>
					<MinusIcon className="w-4 h-4" />
				</button>
			) : (
				<button
					type="button"
					className="absolute top-2 left-2 bg-gray-100 rounded-full p-2 shadow-md hover:bg-gray-200 transition-colors"
					onClick={() => setIsModalOpen(true)}
					aria-label="즐겨찾기 추가"
				>
					<PlusIcon className="w-4 h-4" />
				</button>
			)}

			<Modal isOpen={isModalOpen} close={() => setIsModalOpen(false)}>
				<FavoriteAliasModal
					locationInfo={locationInfo}
					close={() => setIsModalOpen(false)}
				/>
			</Modal>
		</>
	);
}
